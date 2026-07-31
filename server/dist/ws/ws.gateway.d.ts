import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
interface TaskUpdatePayload {
    projectId?: string;
    nodeId: string;
    status: string;
    outputData?: any;
    error?: string;
    kieTaskId?: string;
}
export declare class WsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private readonly logger;
    private userSockets;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoin(client: Socket, data: {
        userId: string;
        projectId: string;
    }): {
        event: string;
        data: {
            room: string;
        };
    };
    handleLeave(client: Socket, data: {
        projectId: string;
    }): {
        event: string;
        data: {
            projectId: string;
        };
    };
    notifyTaskUpdate(userId: string, projectId: string, payload: TaskUpdatePayload): void;
    notifyRunComplete(userId: string, projectId: string, runId: string): void;
}
export {};
