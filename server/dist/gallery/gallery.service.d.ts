import { Repository } from 'typeorm';
import { GalleryItem } from '../entities/gallery-item.entity';
export declare class GalleryService {
    private galleryRepo;
    constructor(galleryRepo: Repository<GalleryItem>);
    create(userId: string, data: {
        projectId?: string;
        nodeId?: string;
        type: string;
        url: string;
        thumbnailUrl?: string;
        metadata?: Record<string, any>;
    }): Promise<GalleryItem>;
    findAll(userId: string): Promise<GalleryItem[]>;
    findOne(id: string, userId: string): Promise<GalleryItem>;
    remove(id: string, userId: string): Promise<void>;
}
