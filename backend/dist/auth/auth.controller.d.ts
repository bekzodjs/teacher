import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto, SetUpDto } from './credentials.dto.js';
export declare function isLocal(request: Request): boolean;
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    status(request: Request): Promise<{
        ready: boolean;
        canSetUp: boolean;
    }>;
    setUp(request: Request, body: SetUpDto): Promise<{
        token: string;
    }>;
    logIn(body: LoginDto): Promise<{
        token: string;
    }>;
    logOut(request: Request): Promise<void>;
}
