import { User } from './user.entity';
import { Project } from './project.entity';
export declare enum TaskStatus {
    PENDING = "PENDING",
    QUEUED = "QUEUED",
    PROCESSING = "PROCESSING",
    DONE = "DONE",
    FAILED = "FAILED",
    CANCELLED = "CANCELLED"
}
export declare class Task {
    id: string;
    nodeId: string;
    projectId: string;
    project: Project;
    kieTaskId: string;
    status: TaskStatus;
    nodeType: string;
    inputData: Record<string, any>;
    outputData: Record<string, any>;
    error: string;
    cost: number;
    attempts: number;
    createdAt: Date;
    updatedAt: Date;
    completedAt: Date;
    userId: string;
    user: User;
}
