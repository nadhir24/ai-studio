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
Object.defineProperty(exports, "__esModule", { value: true });
exports.KieController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const kie_service_1 = require("./kie.service");
let KieController = class KieController {
    constructor(kieService) {
        this.kieService = kieService;
    }
    getStatus(taskId) {
        return this.kieService.getTaskStatus(taskId);
    }
};
exports.KieController = KieController;
__decorate([
    (0, common_1.Get)('status/:taskId'),
    (0, swagger_1.ApiOperation)({ summary: 'Check Kie task status' }),
    __param(0, (0, common_1.Param)('taskId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], KieController.prototype, "getStatus", null);
exports.KieController = KieController = __decorate([
    (0, swagger_1.ApiTags)('kie'),
    (0, common_1.Controller)('kie'),
    __metadata("design:paramtypes", [kie_service_1.KieService])
], KieController);
//# sourceMappingURL=kie.controller.js.map