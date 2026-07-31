import { Project } from './project.entity';
import { Task } from './task.entity';
import { GalleryItem } from './gallery-item.entity';
import { CreditLedger } from './credit-ledger.entity';
export declare class User {
    id: string;
    email: string;
    password: string;
    name: string;
    credits: number;
    createdAt: Date;
    updatedAt: Date;
    projects: Project[];
    tasks: Task[];
    galleryItems: GalleryItem[];
    creditLedger: CreditLedger[];
}
