import { Repository, DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { KieService } from '../kie/kie.service';
import { WsGateway } from '../ws/ws.gateway';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { ExecuteNodeDto } from './pipeline.dto';
export declare class PipelineService {
    private taskRepo;
    private userRepo;
    private dataSource;
    private kieService;
    private wsGateway;
    private config;
    private readonly logger;
    constructor(taskRepo: Repository<Task>, userRepo: Repository<User>, dataSource: DataSource, kieService: KieService, wsGateway: WsGateway, config: ConfigService);
    private getCallbackUrl;
    executeNode(dto: ExecuteNodeDto, userId: string): Promise<{
        taskId: string;
    }>;
    handleWebhook(payload: any): Promise<void>;
    getTask(taskId: string, userId: string): Promise<Task>;
}
