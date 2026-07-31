import { User } from './user.entity';
export declare class GalleryItem {
    id: string;
    userId: string;
    user: User;
    projectId: string;
    nodeId: string;
    type: string;
    url: string;
    thumbnailUrl: string;
    metadata: Record<string, any>;
    createdAt: Date;
}
