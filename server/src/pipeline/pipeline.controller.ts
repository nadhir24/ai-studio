import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PipelineService } from './pipeline.service';
import { ExecuteNodeDto } from './pipeline.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('pipeline')
@Controller('pipeline')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PipelineController {
  constructor(private pipelineService: PipelineService) {}

  @Post('execute-node')
  @ApiOperation({ summary: 'Execute a single node' })
  executeNode(@Body() dto: ExecuteNodeDto, @Request() req) {
    return this.pipelineService.executeNode(dto, req.user.id);
  }

  @Get('task/:taskId')
  @ApiOperation({ summary: 'Get task status' })
  getTask(@Param('taskId') taskId: string, @Request() req) {
    return this.pipelineService.getTask(taskId, req.user.id);
  }
}
