import { KieService } from './kie.service';
export declare class KieController {
    private kieService;
    constructor(kieService: KieService);
    getStatus(taskId: string): Promise<any>;
}
