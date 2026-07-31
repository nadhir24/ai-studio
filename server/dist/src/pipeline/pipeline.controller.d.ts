import { PipelineService } from './pipeline.service';
import { ExecuteNodeDto } from './pipeline.dto';
export declare class PipelineController {
    private pipelineService;
    constructor(pipelineService: PipelineService);
    executeNode(dto: ExecuteNodeDto, req: any): Promise<{
        taskId: string;
    }>;
    getTask(taskId: string, req: any): Promise<import("../entities/task.entity").Task>;
}
