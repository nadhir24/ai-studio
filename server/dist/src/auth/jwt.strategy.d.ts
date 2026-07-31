import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private config;
    private authService;
    constructor(config: ConfigService, authService: AuthService);
    validate(payload: {
        sub: string;
        email: string;
    }): Promise<{
        id: string;
        email: string;
        name: string;
        credits: number;
        createdAt: Date;
        updatedAt: Date;
        projects: import("../entities/project.entity").Project[];
        tasks: import("../entities/task.entity").Task[];
        galleryItems: import("../entities/gallery-item.entity").GalleryItem[];
        creditLedger: import("../entities/credit-ledger.entity").CreditLedger[];
    } | null>;
}
export {};
