import { type ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthController } from '../auth/auth.controller.js';
import type { AuthService } from '../auth/auth.service.js';
import { BackupController } from '../backup/backup.controller.js';
import { ContentController } from '../content/content.controller.js';
import { ReviewsController } from '../reviews/reviews.controller.js';
import { AdminGuard } from './admin.guard.js';
import { MessagesController } from './messages.controller.js';

const isLoggedIn = vi.fn((token: string) => Promise.resolve(token === 'sir'));
const guard = new AdminGuard({ isLoggedIn } as unknown as AuthService);

const contextWith = (authorization?: string) =>
  ({
    switchToHttp: () => ({
      getRequest: () => ({
        header: (name: string) =>
          name === 'authorization' ? authorization : undefined,
      }),
    }),
  }) as unknown as ExecutionContext;

describe('AdminGuard', () => {
  it('kirgan odamni o‘tkazadi', async () => {
    expect(await guard.canActivate(contextWith('Bearer sir'))).toBe(true);
  });

  it.each([
    'Bearer boshqa',
    'Bearer',
    'Bearer ',
    'sir',
    'Basic sir',
    '',
    undefined,
  ])('%j sarlavhasini rad etadi', async (header) => {
    await expect(guard.canActivate(contextWith(header))).rejects.toThrow(
      UnauthorizedException,
    );
  });
});

describe('qaysi manzillar kirishni talab qiladi', () => {
  /** Kirmasdan ochiladigan metodlar. Yangi metod qo'shib, himoyani unutsangiz, test yiqiladi. */
  function openMethods(controller: { name: string; prototype: object }) {
    const guards = (target: object) =>
      (Reflect.getMetadata('__guards__', target) as unknown[]) ?? [];
    if (guards(controller).includes(AdminGuard)) return [];
    const methods = Object.getOwnPropertyDescriptors(controller.prototype);
    return Object.entries(methods)
      .filter(([name]) => name !== 'constructor')
      .filter(([, { value }]) => Reflect.hasMetadata('path', value as object))
      .filter(([, { value }]) => !guards(value as object).includes(AdminGuard))
      .map(([name]) => name);
  }

  it('mehmon faqat ma’lumotni o‘qiydi va xabar yozadi', () => {
    expect(openMethods(ContentController)).toEqual(['findAll']);
    expect(openMethods(MessagesController)).toEqual(['create']);
    expect(openMethods(ReviewsController)).toEqual(['create']);
    expect(openMethods(BackupController)).toEqual([]);
    expect(openMethods(AuthController)).toEqual(['status', 'setUp', 'logIn']);
  });
});
