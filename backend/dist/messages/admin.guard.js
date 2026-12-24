var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, } from '@nestjs/common';
import { AuthService } from '../auth/auth.service.js';
export const tokenOf = (request) => /^Bearer (\S+)$/.exec(request.header('authorization') ?? '')?.[1] ?? '';
let AdminGuard = class AdminGuard {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    async canActivate(context) {
        const token = tokenOf(context.switchToHttp().getRequest());
        if (token && (await this.auth.isLoggedIn(token)))
            return true;
        throw new UnauthorizedException('Qaytadan kiring');
    }
};
AdminGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AuthService])
], AdminGuard);
export { AdminGuard };
//# sourceMappingURL=admin.guard.js.map