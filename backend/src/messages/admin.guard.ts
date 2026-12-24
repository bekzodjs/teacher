import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from '../auth/auth.service.js';

/** `Authorization: Bearer <token>` dagi token, bo'lmasa bo'sh matn. */
export const tokenOf = (request: Request) =>
  /^Bearer (\S+)$/.exec(request.header('authorization') ?? '')?.[1] ?? '';

/** Faqat login va parol bilan kirgan odamni o'tkazadi. */
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const token = tokenOf(context.switchToHttp().getRequest<Request>());
    if (token && (await this.auth.isLoggedIn(token))) return true;
    throw new UnauthorizedException('Qaytadan kiring');
  }
}
