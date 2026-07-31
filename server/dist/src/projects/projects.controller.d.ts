import { ProjectsService } from './projects.service';
export declare class ProjectsController {
    private projectsService;
    constructor(projectsService: ProjectsService);
    create(body: {
        name: string;
        graphJson?: Record<string, any>;
    }, req: any): Promise<import("../entities/project.entity").Project>;
    findAll(req: any): Promise<import("../entities/project.entity").Project[]>;
    findOne(id: string, req: any): Promise<import("../entities/project.entity").Project>;
    update(id: string, body: {
        name?: string;
        graphJson?: Record<string, any>;
    }, req: any): Promise<import("../entities/project.entity").Project>;
    remove(id: string, req: any): Promise<void>;
}
