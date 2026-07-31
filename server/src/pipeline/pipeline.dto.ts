import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';

export class ExecuteNodeDto {
  @IsString()
  projectId: string;

  @IsString()
  nodeId: string;

  @IsString()
  nodeType: string;

  inputData: Record<string, any>;

  @IsOptional()
  @IsString()
  runId?: string;
}

export class NodeExecutionResult {
  taskId: string;
  status: string;
}
