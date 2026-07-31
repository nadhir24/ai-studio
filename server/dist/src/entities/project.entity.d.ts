import { User } from './user.entity';
import { Task } from './task.entity';
export declare class Project {
    id: string;
    name: string;
    graphJson: Record<string, any>;
    userId: string;
    user: User;
    createdAt: Date;
    updatedAt: Date;
    tasks: Task[];
}
