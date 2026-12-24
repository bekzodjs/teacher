import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { AdminSession } from './admin-session.entity.js';
import { Admin } from './admin.entity.js';
export declare class AuthService implements OnApplicationBootstrap {
    private readonly admins;
    private readonly sessions;
    constructor(admins: Repository<Admin>, sessions: Repository<AdminSession>);
    onApplicationBootstrap(): Promise<void>;
    isReady(): Promise<boolean>;
    setUp(login: string, password: string): Promise<{
        token: string;
    }>;
    replace(login: string, password: string): Promise<void>;
    logIn(login: string, password: string): Promise<{
        token: string;
    }>;
    logOut(token: string): Promise<void>;
    isLoggedIn(token: string): Promise<boolean>;
    private openSession;
}
