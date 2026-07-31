import { Injectable, Logger, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { KieService } from '../kie/kie.service';
import { WsGateway } from '../ws/ws.gateway';
import { Task, TaskStatus } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Project } from '../entities/project.entity';
import { ExecuteNodeDto } from './pipeline.dto';

@Injectable()
export class PipelineService {
  private readonly logger = new Logger(PipelineService.name);

  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private dataSource: DataSource,
    private kieService: KieService,
    private wsGateway: WsGateway,
    private config: ConfigService,
  ) {}

  private getCallbackUrl(): string {
    return `${this.config.get('APP_BASE_URL')}/api/webhooks/kie`;
  }

  async executeNode(dto: ExecuteNodeDto, userId: string): Promise<{ taskId: string }> {
    // Verify project belongs to user
    const project = await this.dataSource.getRepository(Project).findOne({
      where: { id: dto.projectId, userId },
    });
    if (!project) throw new ForbiddenException('Project not found');

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new ForbiddenException('User not found');

    // Create task record
    const task = this.taskRepo.create({
      nodeId: dto.nodeId,
      projectId: dto.projectId,
      nodeType: dto.nodeType,
      inputData: dto.inputData,
      userId,
      status: TaskStatus.QUEUED,
    });
    await this.taskRepo.save(task);

    // Dispatch based on node type
    let kieResponse: any;
    const callbackUrl = this.getCallbackUrl();

    try {
      switch (dto.nodeType) {
        case 'text-to-image': {
          kieResponse = await this.kieService.textToImage({
            model: dto.inputData.model,
            prompt: dto.inputData.prompt,
            negativePrompt: dto.inputData.negativePrompt,
            aspectRatio: dto.inputData.aspectRatio,
            seed: dto.inputData.seed,
            callbackUrl,
          });
          break;
        }
        case 'image-to-image': {
          kieResponse = await this.kieService.imageToImage({
            model: dto.inputData.model,
            prompt: dto.inputData.prompt,
            imageUrl: dto.inputData.imageUrl,
            strength: dto.inputData.strength,
            callbackUrl,
          });
          break;
        }
        case 'upscale': {
          kieResponse = await this.kieService.upscale({
            imageUrl: dto.inputData.imageUrl,
            scale: dto.inputData.scale,
            callbackUrl,
          });
          break;
        }
        case 'text-to-video': {
          kieResponse = await this.kieService.textToVideo({
            model: dto.inputData.model,
            prompt: dto.inputData.prompt,
            duration: dto.inputData.duration,
            aspectRatio: dto.inputData.aspectRatio,
            callbackUrl,
          });
          break;
        }
        case 'image-to-video': {
          kieResponse = await this.kieService.imageToVideo(dto.inputData.imageUrl, callbackUrl);
          break;
        }
        case 'background-remove': {
          kieResponse = await this.kieService.removeBackground(dto.inputData.imageUrl, callbackUrl);
          break;
        }
        case 'prompt': {
          // No API call needed - pass-through
          task.status = TaskStatus.DONE;
          task.outputData = { text: dto.inputData.text };
          task.completedAt = new Date();
          await this.taskRepo.save(task);
          this.wsGateway.notifyTaskUpdate(userId, dto.projectId, {
            nodeId: dto.nodeId,
            status: 'DONE',
            outputData: task.outputData,
          });
          return { taskId: task.id };
        }
        default:
          throw new BadRequestException(`Unknown node type: ${dto.nodeType}`);
      }

      // Update task with Kie task ID
      task.kieTaskId = kieResponse.taskId;
      task.status = TaskStatus.PROCESSING;
      await this.taskRepo.save(task);

      this.wsGateway.notifyTaskUpdate(userId, dto.projectId, {
        nodeId: dto.nodeId,
        status: 'PROCESSING',
        kieTaskId: kieResponse.taskId,
      });

      return { taskId: task.id };
    } catch (err: any) {
      task.status = TaskStatus.FAILED;
      task.error = err.message;
      task.attempts += 1;
      await this.taskRepo.save(task);

      this.wsGateway.notifyTaskUpdate(userId, dto.projectId, {
        nodeId: dto.nodeId,
        status: 'FAILED',
        error: err.message,
      });

      throw err;
    }
  }

  async handleWebhook(payload: any): Promise<void> {
    const { taskId, status, result, error } = payload;

    const task = await this.taskRepo.findOne({ where: { kieTaskId: taskId } });
    if (!task) {
      this.logger.warn(`Webhook: task not found for Kie taskId=${taskId}`);
      return;
    }

    if (status === 'completed' || status === 'done') {
      task.status = TaskStatus.DONE;
      task.outputData = result;
      task.completedAt = new Date();
    } else if (status === 'failed' || error) {
      task.status = TaskStatus.FAILED;
      task.error = error;
    } else {
      task.status = TaskStatus.PROCESSING;
    }

    await this.taskRepo.save(task);
    this.wsGateway.notifyTaskUpdate(task.userId, task.projectId, {
      nodeId: task.nodeId,
      status: task.status,
      outputData: task.outputData,
      error: task.error,
      kieTaskId: taskId,
    });
  }

  async getTask(taskId: string, userId: string): Promise<Task> {
    const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
    if (!task) throw new ForbiddenException('Task not found');
    return task;
  }
}
