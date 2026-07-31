import { GalleryService } from './gallery.service';
export declare class GalleryController {
    private galleryService;
    constructor(galleryService: GalleryService);
    create(body: any, req: any): Promise<import("../entities/gallery-item.entity").GalleryItem>;
    findAll(req: any): Promise<import("../entities/gallery-item.entity").GalleryItem[]>;
    remove(id: string, req: any): Promise<void>;
}
