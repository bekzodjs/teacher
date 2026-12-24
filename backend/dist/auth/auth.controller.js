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
import { Body, Controller, ForbiddenException, Get, HttpCode, Post, Req, UseGuards, } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard, tokenOf } from '../messages/admin.guard.js';
import { AuthService } from './auth.service.js';
import { LoginDto, SetUpDto } from './credentials.dto.js';
export function isLocal(request) {
    const forwarded = ['forwarded', 'x-forwarded-for', 'x-real-ip', 'via'];
    return (['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress ?? '') && !forwarded.some((name) => request.headers[name]));
}
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    async status(request) {
        return { ready: await this.auth.isReady(), canSetUp: isLocal(request) };
    }
    setUp(request, body) {
        if (!isLocal(request))
            throw new ForbiddenException('Faqat server kompyuterida');
        return this.auth.setUp(body.login, body.password);
    }
    logIn(body) {
        return this.auth.logIn(body.login, body.password);
    }
    logOut(request) {
        return this.auth.logOut(tokenOf(request));
    }
};
__decorate([
    Get(),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "status", null);
__decorate([
    Post('setup'),
    Throttle({ default: { ttl: 60_000, limit: 10 } }),
    __param(0, Req()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SetUpDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "setUp", null);
__decorate([
    Post('login'),
    HttpCode(200),
    Throttle({ default: { ttl: 60_000, limit: 10 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "logIn", null);
__decorate([
    Post('logout'),
    HttpCode(204),
    UseGuards(AdminGuard),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "logOut", null);
AuthController = __decorate([
    Controller('auth'),
    UseGuards(ThrottlerGuard),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map