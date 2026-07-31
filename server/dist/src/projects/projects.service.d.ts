import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity';
export declare class ProjectsService {
    private projectRepo;
    constructor(projectRepo: Repository<Project>);
    create(userId: string, name: string, graphJson?: Record<string, any>): Promise<Project>;
    findAll(userId: string): Promise<Project[]>;
    findOne(id: string, userId: string): Promise<Project>;
    update(id: string, userId: string, updates: {
        name?: string;
        graphJson?: Record<string, any>;
    }): Promise<Project>;
    remove(id: string, userId: string): Promise<void>;
}
