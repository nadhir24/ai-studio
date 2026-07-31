import { Injectable, Logger, BadRequestException } from '@nestjs/common';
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

@Injectable()
export class KieService {
  private readonly logger = new Logger(KieService.name);
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(
    private http: HttpService,
    private config: ConfigService,
  ) {
    this.baseUrl = this.config.get('KIE_API_BASE_URL', 'https://api.kie.ai');
    this.apiKey = this.config.get('KIE_API_KEY', '');
  }

  private headers() {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async textToImage(params: KieTextToImageParams): Promise<KieResponse> {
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
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('textToImage error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async imageToImage(params: KieImageToImageParams): Promise<KieResponse> {
    const body = {
      model: params.model,
      prompt: params.prompt,
      image_url: params.imageUrl,
      strength: params.strength,
      callback_url: params.callbackUrl,
    };

    try {
      const response = await this.http.post(`${this.baseUrl}/v1/image-to-image`, body, { headers: this.headers() }).toPromise();
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('imageToImage error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async upscale(params: KieUpscaleParams): Promise<KieResponse> {
    const body = {
      image_url: params.imageUrl,
      scale: params.scale || 2,
      callback_url: params.callbackUrl,
    };

    try {
      const response = await this.http.post(`${this.baseUrl}/v1/upscale`, body, { headers: this.headers() }).toPromise();
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('upscale error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async textToVideo(params: KieTextToVideoParams): Promise<KieResponse> {
    const body = {
      model: params.model,
      prompt: params.prompt,
      duration: params.duration,
      aspect_ratio: params.aspectRatio,
      callback_url: params.callbackUrl,
    };

    try {
      const response = await this.http.post(`${this.baseUrl}/v1/text-to-video`, body, { headers: this.headers() }).toPromise();
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('textToVideo error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async imageToVideo(imageUrl: string, callbackUrl?: string): Promise<KieResponse> {
    const body = { image_url: imageUrl, callback_url: callbackUrl };
    try {
      const response = await this.http.post(`${this.baseUrl}/v1/image-to-video`, body, { headers: this.headers() }).toPromise();
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('imageToVideo error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async removeBackground(imageUrl: string, callbackUrl?: string): Promise<KieResponse> {
    const body = { image_url: imageUrl, callback_url: callbackUrl };
    try {
      const response = await this.http.post(`${this.baseUrl}/v1/remove-background`, body, { headers: this.headers() }).toPromise();
      return response?.data as KieResponse;
    } catch (err: any) {
      this.logger.error('removeBackground error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }

  async getTaskStatus(taskId: string): Promise<any> {
    try {
      const response = await this.http.get(`${this.baseUrl}/v1/task/${taskId}`, { headers: this.headers() }).toPromise();
      return response?.data;
    } catch (err: any) {
      this.logger.error('getTaskStatus error', err?.response?.data);
      throw new BadRequestException(err?.response?.data?.message || 'Kie API error');
    }
  }
}
