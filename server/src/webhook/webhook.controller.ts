import { Controller, Post, Body, Headers, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PipelineService } from '../pipeline/pipeline.service';

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhookController {
  constructor(private pipelineService: PipelineService) {}

  @Post('kie')
  @ApiOperation({ summary: 'Kie API callback webhook' })
  async kieWebhook(@Body() body: any, @Headers('x-api-key') apiKey: string) {
    // Basic verification - in production use HMAC or a shared secret
    if (apiKey && apiKey !== process.env.WEBHOOK_SECRET) {
      throw new UnauthorizedException('Invalid webhook key');
    }

    // Kie sends: { taskId, status, result, error }
    await this.pipelineService.handleWebhook(body);
    return { received: true };
  }
}
