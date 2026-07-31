import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { PipelineModule } from '../pipeline/pipeline.module';

@Module({
  imports: [PipelineModule],
  controllers: [WebhookController],
})
export class WebhookModule {}
