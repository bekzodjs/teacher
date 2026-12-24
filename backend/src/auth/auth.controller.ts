import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import type { Request } from 'express';
import { AdminGuard, tokenOf } from '../messages/admin.guard.js';
import { AuthService } from './auth.service.js';
import { LoginDto, SetUpDto } from './credentials.dto.js';

/** So'rov server turgan kompyuterning o'zidan keldimi? Proksi orqali kelgani hisobga o'tmaydi. */
export function isLocal(request: Request) {
  const forwarded = ['forwarded', 'x-forwarded-for', 'x-real-ip', 'via'];
  return (
    ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
      request.socket.remoteAddress ?? '',
    ) && !forwarded.some((name) => request.headers[name])
  );
}

@Controller('auth')
@UseGuards(ThrottlerGuard)
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Get()
  async status(@Req() request: Request) {
    return { ready: await this.auth.isReady(), canSetUp: isLocal(request) };
  }

  /** Internetdagi begona odam birinchi bo'lib parol qo'yib olmasligi uchun faqat shu kompyuterdan. */
  @Post('setup')
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  setUp(@Req() request: Request, @Body() body: SetUpDto) {
    if (!isLocal(request))
      throw new ForbiddenException('Faqat server kompyuterida');
    return this.auth.setUp(body.login, body.password);
  }

  @Post('login')
  @HttpCode(200)
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  logIn(@Body() body: LoginDto) {
    return this.auth.logIn(body.login, body.password);
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AdminGuard)
  logOut(@Req() request: Request) {
    return this.auth.logOut(tokenOf(request));
  }
}
