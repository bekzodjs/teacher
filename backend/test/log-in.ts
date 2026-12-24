import type { NestExpressApplication } from '@nestjs/platform-express';
import { AuthService } from '../src/auth/auth.service.js';

/** Admin yaratib, uning nomidan so'rov yuborish uchun sarlavha qaytaradi. */
export async function logIn(app: NestExpressApplication) {
  const { token } = await app.get(AuthService).setUp('bekzod', 'sinov-parol');
  return { Authorization: `Bearer ${token}` };
}

/** Nusxadan tiklangach ochiq seanslar yopiladi, login va parol esa qoladi. */
export async function logInAgain(app: NestExpressApplication) {
  const { token } = await app.get(AuthService).logIn('bekzod', 'sinov-parol');
  return { Authorization: `Bearer ${token}` };
}
