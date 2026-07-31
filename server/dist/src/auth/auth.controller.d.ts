import { AuthService } from './auth.service';
import { SignupDto, LoginDto } from './auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signup(dto: SignupDto): Promise<import("./auth.dto").AuthResponseDto>;
    login(dto: LoginDto): Promise<import("./auth.dto").AuthResponseDto>;
    getMe(req: any): any;
}
