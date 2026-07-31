export declare class ExecuteNodeDto {
    projectId: string;
    nodeId: string;
    nodeType: string;
    inputData: Record<string, any>;
    runId?: string;
}
export declare class NodeExecutionResult {
    taskId: string;
    status: string;
}
