import { PipelineService } from '../pipeline/pipeline.service';
export declare class WebhookController {
    private pipelineService;
    constructor(pipelineService: PipelineService);
    kieWebhook(body: any, apiKey: string): Promise<{
        received: boolean;
    }>;
}
