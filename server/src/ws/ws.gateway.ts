import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

interface TaskUpdatePayload {
  projectId?: string;
  nodeId: string;
  status: string;
  outputData?: any;
  error?: string;
  kieTaskId?: string;
}

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/ws',
})
export class WsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(WsGateway.name);
  private userSockets: Map<string, string[]> = new Map();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    // Clean up user socket mapping
    for (const [userId, sockets] of this.userSockets.entries()) {
      const idx = sockets.indexOf(client.id);
      if (idx !== -1) {
        sockets.splice(idx, 1);
        if (sockets.length === 0) this.userSockets.delete(userId);
        break;
      }
    }
  }

  @SubscribeMessage('join')
  handleJoin(@ConnectedSocket() client: Socket, @MessageBody() data: { userId: string; projectId: string }) {
    const { userId, projectId } = data;
    const room = `project:${projectId}:user:${userId}`;
    client.join(room);

    // Track socket
    const sockets = this.userSockets.get(userId) || [];
    if (!sockets.includes(client.id)) sockets.push(client.id);
    this.userSockets.set(userId, sockets);

    this.logger.log(`User ${userId} joined room ${room}`);
    return { event: 'joined', data: { room } };
  }

  @SubscribeMessage('leave')
  handleLeave(@ConnectedSocket() client: Socket, @MessageBody() data: { projectId: string }) {
    client.leave(`project:${data.projectId}`);
    return { event: 'left', data: { projectId: data.projectId } };
  }

  notifyTaskUpdate(userId: string, projectId: string, payload: TaskUpdatePayload) {
    const room = `project:${projectId}:user:${userId}`;
    this.server.to(room).emit('task:update', {
      ...payload,
      projectId,
      timestamp: new Date().toISOString(),
    });
    this.logger.log(`Emitted task:update for node ${payload.nodeId} to room ${room}`);
  }

  notifyRunComplete(userId: string, projectId: string, runId: string) {
    const room = `project:${projectId}:user:${userId}`;
    this.server.to(room).emit('run:complete', { projectId, runId });
  }
}
