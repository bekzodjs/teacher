import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { NotFoundFilter } from './pages/not-found.filter.js';
import { PAGE_ROUTES } from './pages/pages.controller.js';
import { siteDir, uploadsDir } from './paths.js';

/** main.ts va testlar bir xil sozlamadan foydalanadi. */
export function configureApp(app: NestExpressApplication) {
  app.setGlobalPrefix('api', { exclude: PAGE_ROUTES });
  app.useGlobalFilters(new NotFoundFilter());
  app.useBodyParser('json', { limit: '1mb' });
  // Har bir yuklangan fayl yangi nom oladi, shuning uchun brauzer uni uzoq saqlayversin.
  app.useStaticAssets(uploadsDir(app.get(ConfigService)), {
    prefix: '/uploads/',
    fallthrough: false,
    immutable: true,
    maxAge: '1y',
    setHeaders: (response) =>
      response.setHeader('X-Content-Type-Options', 'nosniff'),
  });
  // index.html ni PagesController beradi, bu yerdan faqat rasm, CSS va JS olinadi.
  app.useStaticAssets(siteDir, {
    index: false,
    setHeaders: (response, path) =>
      response.setHeader(
        'Cache-Control',
        /[\\/]assets[\\/]/.test(path)
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=86400',
      ),
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  // Sayt nginx kabi proksi ortida tursa, TRUST_PROXY=1 qiling: shunda
  // so'rovlar chegarasi har bir mehmonning o'z IP manzili bo'yicha hisoblanadi.
  if (process.env.TRUST_PROXY)
    app.set('trust proxy', Number(process.env.TRUST_PROXY));
}
