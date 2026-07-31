import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GalleryItem } from '../entities/gallery-item.entity';

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(GalleryItem)
    private galleryRepo: Repository<GalleryItem>,
  ) {}

  async create(userId: string, data: { projectId?: string; nodeId?: string; type: string; url: string; thumbnailUrl?: string; metadata?: Record<string, any> }): Promise<GalleryItem> {
    const item = this.galleryRepo.create({ ...data, userId });
    return this.galleryRepo.save(item);
  }

  async findAll(userId: string): Promise<GalleryItem[]> {
    return this.galleryRepo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string, userId: string): Promise<GalleryItem> {
    const item = await this.galleryRepo.findOne({ where: { id, userId } });
    if (!item) throw new NotFoundException('Gallery item not found');
    return item;
  }

  async remove(id: string, userId: string): Promise<void> {
    const item = await this.findOne(id, userId);
    await this.galleryRepo.remove(item);
  }
}
