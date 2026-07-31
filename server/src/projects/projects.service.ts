import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepo: Repository<Project>,
  ) {}

  async create(userId: string, name: string, graphJson: Record<string, any> = { nodes: [], edges: [] }): Promise<Project> {
    const project = this.projectRepo.create({ name, graphJson, userId });
    return this.projectRepo.save(project);
  }

  async findAll(userId: string): Promise<Project[]> {
    return this.projectRepo.find({ where: { userId }, order: { updatedAt: 'DESC' } });
  }

  async findOne(id: string, userId: string): Promise<Project> {
    const project = await this.projectRepo.findOne({ where: { id, userId } });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(id: string, userId: string, updates: { name?: string; graphJson?: Record<string, any> }): Promise<Project> {
    const project = await this.findOne(id, userId);
    if (updates.name) project.name = updates.name;
    if (updates.graphJson) project.graphJson = updates.graphJson;
    return this.projectRepo.save(project);
  }

  async remove(id: string, userId: string): Promise<void> {
    const project = await this.findOne(id, userId);
    await this.projectRepo.remove(project);
  }
}
