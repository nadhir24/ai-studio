import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PipelineController } from './pipeline.controller';
import { PipelineService } from './pipeline.service';
import { KieModule } from '../kie/kie.module';
import { WsGateway } from '../ws/ws.gateway';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Project } from '../entities/project.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task, User, Project]),
    KieModule,
  ],
  controllers: [PipelineController],
  providers: [PipelineService, WsGateway],
  exports: [PipelineService],
})
export class PipelineModule {}
