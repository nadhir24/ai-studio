"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var WsGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
let WsGateway = WsGateway_1 = class WsGateway {
    constructor() {
        this.logger = new common_1.Logger(WsGateway_1.name);
        this.userSockets = new Map();
    }
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
        for (const [userId, sockets] of this.userSockets.entries()) {
            const idx = sockets.indexOf(client.id);
            if (idx !== -1) {
                sockets.splice(idx, 1);
                if (sockets.length === 0)
                    this.userSockets.delete(userId);
                break;
            }
        }
    }
    handleJoin(client, data) {
        const { userId, projectId } = data;
        const room = `project:${projectId}:user:${userId}`;
        client.join(room);
        const sockets = this.userSockets.get(userId) || [];
        if (!sockets.includes(client.id))
            sockets.push(client.id);
        this.userSockets.set(userId, sockets);
        this.logger.log(`User ${userId} joined room ${room}`);
        return { event: 'joined', data: { room } };
    }
    handleLeave(client, data) {
        client.leave(`project:${data.projectId}`);
        return { event: 'left', data: { projectId: data.projectId } };
    }
    notifyTaskUpdate(userId, projectId, payload) {
        const room = `project:${projectId}:user:${userId}`;
        this.server.to(room).emit('task:update', {
            ...payload,
            projectId,
            timestamp: new Date().toISOString(),
        });
        this.logger.log(`Emitted task:update for node ${payload.nodeId} to room ${room}`);
    }
    notifyRunComplete(userId, projectId, runId) {
        const room = `project:${projectId}:user:${userId}`;
        this.server.to(room).emit('run:complete', { projectId, runId });
    }
};
exports.WsGateway = WsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], WsGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], WsGateway.prototype, "handleJoin", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], WsGateway.prototype, "handleLeave", null);
exports.WsGateway = WsGateway = WsGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
        namespace: '/ws',
    })
], WsGateway);
//# sourceMappingURL=ws.gateway.js.map