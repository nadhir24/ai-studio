import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
export interface KieTextToImageParams {
    model: string;
    prompt: string;
    negativePrompt?: string;
    aspectRatio?: string;
    seed?: number;
    callbackUrl?: string;
}
export interface KieImageToImageParams {
    model: string;
    prompt: string;
    imageUrl: string;
    strength?: number;
    callbackUrl?: string;
}
export interface KieUpscaleParams {
    imageUrl: string;
    scale?: number;
    callbackUrl?: string;
}
export interface KieTextToVideoParams {
    model: string;
    prompt: string;
    duration?: number;
    aspectRatio?: string;
    callbackUrl?: string;
}
export interface KieResponse {
    taskId: string;
    status: string;
}
export declare class KieService {
    private http;
    private config;
    private readonly logger;
    private readonly baseUrl;
    private readonly apiKey;
    constructor(http: HttpService, config: ConfigService);
    private headers;
    textToImage(params: KieTextToImageParams): Promise<KieResponse>;
    imageToImage(params: KieImageToImageParams): Promise<KieResponse>;
    upscale(params: KieUpscaleParams): Promise<KieResponse>;
    textToVideo(params: KieTextToVideoParams): Promise<KieResponse>;
    imageToVideo(imageUrl: string, callbackUrl?: string): Promise<KieResponse>;
    removeBackground(imageUrl: string, callbackUrl?: string): Promise<KieResponse>;
    getTaskStatus(taskId: string): Promise<any>;
}
