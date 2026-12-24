import { ForbiddenException } from '@nestjs/common';
import type { Request } from 'express';
import { AuthController, isLocal } from './auth.controller.js';
import type { AuthService } from './auth.service.js';

const from = (remoteAddress?: string, headers = {}) =>
  ({
    socket: { remoteAddress },
    headers,
    header: () => 'Bearer sir',
  }) as unknown as Request;

describe('isLocal', () => {
  it.each(['127.0.0.1', '::1', '::ffff:127.0.0.1'])('%s: ha', (address) => {
    expect(isLocal(from(address))).toBe(true);
  });

  it.each(['203.0.113.5', '192.168.1.7', undefined])('%s: yo‘q', (address) => {
    expect(isLocal(from(address))).toBe(false);
  });

  it.each(['x-forwarded-for', 'x-real-ip', 'forwarded', 'via'])(
    'proksi %s qo‘shgan bo‘lsa: yo‘q',
    (name) => {
      expect(isLocal(from('127.0.0.1', { [name]: '203.0.113.5' }))).toBe(false);
    },
  );
});

describe('AuthController', () => {
  const auth = {
    isReady: vi.fn().mockResolvedValue(false),
    setUp: vi.fn().mockResolvedValue({ token: 'a' }),
    logIn: vi.fn().mockResolvedValue({ token: 'b' }),
    logOut: vi.fn().mockResolvedValue(undefined),
  };
  const controller = new AuthController(auth as unknown as AuthService);
  const body = { login: 'bekzod', password: 'uzun-parol' };

  it('sahifaga qaysi formani ko‘rsatishni aytadi', async () => {
    expect(await controller.status(from('127.0.0.1'))).toEqual({
      ready: false,
      canSetUp: true,
    });
  });

  it('begona kompyuterdan parol qo‘ydirmaydi', async () => {
    expect(() => controller.setUp(from('203.0.113.5'), body)).toThrow(
      ForbiddenException,
    );
    expect(auth.setUp).not.toHaveBeenCalled();
    expect(await controller.setUp(from('::1'), body)).toEqual({ token: 'a' });
  });

  it('kirish va chiqishni xizmatga uzatadi', async () => {
    expect(await controller.logIn(body)).toEqual({ token: 'b' });
    expect(auth.logIn).toHaveBeenCalledWith('bekzod', 'uzun-parol');
    await controller.logOut(from('::1'));
    expect(auth.logOut).toHaveBeenCalledWith('sir');
  });
});
