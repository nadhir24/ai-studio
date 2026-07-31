"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PipelineService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PipelineService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("@nestjs/config");
const kie_service_1 = require("../kie/kie.service");
const ws_gateway_1 = require("../ws/ws.gateway");
const task_entity_1 = require("../entities/task.entity");
const user_entity_1 = require("../entities/user.entity");
const project_entity_1 = require("../entities/project.entity");
let PipelineService = PipelineService_1 = class PipelineService {
    constructor(taskRepo, userRepo, dataSource, kieService, wsGateway, config) {
        this.taskRepo = taskRepo;
        this.userRepo = userRepo;
        this.dataSource = dataSource;
        this.kieService = kieService;
        this.wsGateway = wsGateway;
        this.config = config;
        this.logger = new common_1.Logger(PipelineService_1.name);
    }
    getCallbackUrl() {
        return `${this.config.get('APP_BASE_URL')}/api/webhooks/kie`;
    }
    async executeNode(dto, userId) {
        const project = await this.dataSource.getRepository(project_entity_1.Project).findOne({
            where: { id: dto.projectId, userId },
        });
        if (!project)
            throw new common_1.ForbiddenException('Project not found');
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.ForbiddenException('User not found');
        const task = this.taskRepo.create({
            nodeId: dto.nodeId,
            projectId: dto.projectId,
            nodeType: dto.nodeType,
            inputData: dto.inputData,
            userId,
            status: task_entity_1.TaskStatus.QUEUED,
        });
        await this.taskRepo.save(task);
        let kieResponse;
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
                    task.status = task_entity_1.TaskStatus.DONE;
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
                    throw new common_1.BadRequestException(`Unknown node type: ${dto.nodeType}`);
            }
            task.kieTaskId = kieResponse.taskId;
            task.status = task_entity_1.TaskStatus.PROCESSING;
            await this.taskRepo.save(task);
            this.wsGateway.notifyTaskUpdate(userId, dto.projectId, {
                nodeId: dto.nodeId,
                status: 'PROCESSING',
                kieTaskId: kieResponse.taskId,
            });
            return { taskId: task.id };
        }
        catch (err) {
            task.status = task_entity_1.TaskStatus.FAILED;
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
    async handleWebhook(payload) {
        const { taskId, status, result, error } = payload;
        const task = await this.taskRepo.findOne({ where: { kieTaskId: taskId } });
        if (!task) {
            this.logger.warn(`Webhook: task not found for Kie taskId=${taskId}`);
            return;
        }
        if (status === 'completed' || status === 'done') {
            task.status = task_entity_1.TaskStatus.DONE;
            task.outputData = result;
            task.completedAt = new Date();
        }
        else if (status === 'failed' || error) {
            task.status = task_entity_1.TaskStatus.FAILED;
            task.error = error;
        }
        else {
            task.status = task_entity_1.TaskStatus.PROCESSING;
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
    async getTask(taskId, userId) {
        const task = await this.taskRepo.findOne({ where: { id: taskId, userId } });
        if (!task)
            throw new common_1.ForbiddenException('Task not found');
        return task;
    }
};
exports.PipelineService = PipelineService;
exports.PipelineService = PipelineService = PipelineService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource,
        kie_service_1.KieService,
        ws_gateway_1.WsGateway,
        config_1.ConfigService])
], PipelineService);
//# sourceMappingURL=pipeline.service.js.map