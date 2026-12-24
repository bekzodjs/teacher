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
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual, } from 'node:crypto';
import { promisify } from 'node:util';
import { ConflictException, Injectable, Logger, UnauthorizedException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, MoreThan, Repository } from 'typeorm';
import { AdminSession } from './admin-session.entity.js';
import { Admin } from './admin.entity.js';
import { cleanLogin, MIN_PASSWORD } from './credentials.dto.js';
const scrypt = promisify(scryptCallback);
const ADMIN_ID = 1;
const SESSION_TIME = 7 * 24 * 60 * 60 * 1000;
const hashToken = (token) => createHash('sha256').update(token).digest('hex');
async function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    return `${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`;
}
async function isPassword(password, saved) {
    const [salt, hash] = saved.split(':');
    return timingSafeEqual(await scrypt(password, salt, 64), Buffer.from(hash, 'hex'));
}
const NOBODY = await hashPassword(randomBytes(16).toString('hex'));
let AuthService = class AuthService {
    admins;
    sessions;
    constructor(admins, sessions) {
        this.admins = admins;
        this.sessions = sessions;
    }
    async onApplicationBootstrap() {
        const { ADMIN_LOGIN: login, ADMIN_PASSWORD: password } = process.env;
        if (!login || !password || (await this.isReady()))
            return;
        if (password.length < MIN_PASSWORD || password.length > 200) {
            new Logger('Admin').error(`ADMIN_PASSWORD kamida ${MIN_PASSWORD} ta belgi bo'lsin`);
            return;
        }
        await this.replace(cleanLogin(login), password);
    }
    isReady() {
        return this.admins.existsBy({ id: ADMIN_ID });
    }
    async setUp(login, password) {
        const passwordHash = await hashPassword(password);
        try {
            await this.admins.insert({ id: ADMIN_ID, login, passwordHash });
        }
        catch (error) {
            if (await this.isReady())
                throw new ConflictException("Login va parol allaqachon qo'yilgan");
            throw error;
        }
        return this.openSession();
    }
    async replace(login, password) {
        const passwordHash = await hashPassword(password);
        await this.admins.save({ id: ADMIN_ID, login, passwordHash });
        await this.sessions.clear();
    }
    async logIn(login, password) {
        const admin = await this.admins.findOneBy({ id: ADMIN_ID, login });
        const correct = await isPassword(password, admin?.passwordHash ?? NOBODY);
        if (!admin || !correct)
            throw new UnauthorizedException("Login yoki parol noto'g'ri");
        return this.openSession();
    }
    async logOut(token) {
        await this.sessions.delete({ tokenHash: hashToken(token) });
    }
    isLoggedIn(token) {
        return this.sessions.existsBy({
            tokenHash: hashToken(token),
            expiresAt: MoreThan(new Date()),
        });
    }
    async openSession() {
        const token = randomBytes(32).toString('hex');
        await this.sessions.delete({ expiresAt: LessThan(new Date()) });
        await this.sessions.insert({
            tokenHash: hashToken(token),
            expiresAt: new Date(Date.now() + SESSION_TIME),
        });
        return { token };
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Admin)),
    __param(1, InjectRepository(AdminSession)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map