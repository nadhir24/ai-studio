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
var KieService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KieService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
let KieService = KieService_1 = class KieService {
    constructor(http, config) {
        this.http = http;
        this.config = config;
        this.logger = new common_1.Logger(KieService_1.name);
        this.baseUrl = this.config.get('KIE_API_BASE_URL', 'https://api.kie.ai');
        this.apiKey = this.config.get('KIE_API_KEY', '');
    }
    headers() {
        return {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
        };
    }
    async textToImage(params) {
        const body = {
            model: params.model,
            prompt: params.prompt,
            negative_prompt: params.negativePrompt,
            aspect_ratio: params.aspectRatio,
            seed: params.seed,
            callback_url: params.callbackUrl,
        };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/text-to-image`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('textToImage error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async imageToImage(params) {
        const body = {
            model: params.model,
            prompt: params.prompt,
            image_url: params.imageUrl,
            strength: params.strength,
            callback_url: params.callbackUrl,
        };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/image-to-image`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('imageToImage error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async upscale(params) {
        const body = {
            image_url: params.imageUrl,
            scale: params.scale || 2,
            callback_url: params.callbackUrl,
        };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/upscale`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('upscale error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async textToVideo(params) {
        const body = {
            model: params.model,
            prompt: params.prompt,
            duration: params.duration,
            aspect_ratio: params.aspectRatio,
            callback_url: params.callbackUrl,
        };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/text-to-video`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('textToVideo error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async imageToVideo(imageUrl, callbackUrl) {
        const body = { image_url: imageUrl, callback_url: callbackUrl };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/image-to-video`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('imageToVideo error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async removeBackground(imageUrl, callbackUrl) {
        const body = { image_url: imageUrl, callback_url: callbackUrl };
        try {
            const response = await this.http.post(`${this.baseUrl}/v1/remove-background`, body, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('removeBackground error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
    async getTaskStatus(taskId) {
        try {
            const response = await this.http.get(`${this.baseUrl}/v1/task/${taskId}`, { headers: this.headers() }).toPromise();
            return response?.data;
        }
        catch (err) {
            this.logger.error('getTaskStatus error', err?.response?.data);
            throw new common_1.BadRequestException(err?.response?.data?.message || 'Kie API error');
        }
    }
};
exports.KieService = KieService;
exports.KieService = KieService = KieService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], KieService);
//# sourceMappingURL=kie.service.js.map