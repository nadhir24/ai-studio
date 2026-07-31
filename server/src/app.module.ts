import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { KieModule } from './kie/kie.module';
import { PipelineModule } from './pipeline/pipeline.module';
import { WebhookModule } from './webhook/webhook.module';
import { ProjectsModule } from './projects/projects.module';
import { GalleryModule } from './gallery/gallery.module';
import { CreditsModule } from './credits/credits.module';
import { User } from './entities/user.entity';
import { Project } from './entities/project.entity';
import { Task } from './entities/task.entity';
import { GalleryItem } from './entities/gallery-item.entity';
import { CreditLedger } from './entities/credit-ledger.entity';
import { ModelCost } from './entities/model-cost.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.get('DATABASE_URL'),
        entities: [User, Project, Task, GalleryItem, CreditLedger, ModelCost],
        synchronize: true,
        logging: false,
      }),
    }),
    AuthModule,
    KieModule,
    PipelineModule,
    WebhookModule,
    ProjectsModule,
    GalleryModule,
    CreditsModule,
  ],
})
export class AppModule {}
