import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { KieService } from './kie.service';

@ApiTags('kie')
@Controller('kie')
export class KieController {
  constructor(private kieService: KieService) {}

  @Get('status/:taskId')
  @ApiOperation({ summary: 'Check Kie task status' })
  getStatus(@Param('taskId') taskId: string) {
    return this.kieService.getTaskStatus(taskId);
  }
}
