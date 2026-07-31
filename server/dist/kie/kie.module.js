"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KieModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const kie_controller_1 = require("./kie.controller");
const kie_service_1 = require("./kie.service");
let KieModule = class KieModule {
};
exports.KieModule = KieModule;
exports.KieModule = KieModule = __decorate([
    (0, common_1.Module)({
        imports: [
            axios_1.HttpModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [],
                useFactory: () => ({
                    baseURL: process.env.KIE_API_BASE_URL || 'https://api.kie.ai',
                    headers: {
                        'Authorization': `Bearer ${process.env.KIE_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                }),
            }),
        ],
        controllers: [kie_controller_1.KieController],
        providers: [kie_service_1.KieService],
        exports: [kie_service_1.KieService],
    })
], KieModule);
//# sourceMappingURL=kie.module.js.map