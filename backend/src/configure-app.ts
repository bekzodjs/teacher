import { join } from 'node:path';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import compression from 'compression';
import type { NextFunction, Request, Response } from 'express';
import { smallImages } from './images/small-images.js';
import {
  NotFoundFilter,
  toDevSite,
  unknownPage,
} from './pages/not-found.filter.js';
import { PAGE_ROUTES } from './pages/pages.controller.js';
import { imageCacheDir, siteDir, uploadsDir } from './paths.js';

/** main.ts va testlar bir xil sozlamadan foydalanadi. */
export function configureApp(app: NestExpressApplication) {
  app.setGlobalPrefix('api', { exclude: PAGE_ROUTES });
  app.useGlobalFilters(new NotFoundFilter());
  app.useBodyParser('json', { limit: '1mb' });
  app.disable('x-powered-by');
  app.use((_request: Request, response: Response, next: NextFunction) => {
    response.set({
      'X-Content-Type-Options': 'nosniff',
      // Begona sayt admin panelni o'z ichiga joylab, tugmalarini bostira olmasin.
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    next();
  });
  if (process.env.SAYT_DEV_URL) app.use(toDevSite(process.env.SAYT_DEV_URL));
  app.use(compression());
  const uploads = uploadsDir(app.get(ConfigService));
  const cache = imageCacheDir(app.get(ConfigService));
  app.use('/uploads', smallImages(uploads, cache));
  app.use('/images', smallImages(join(siteDir, 'images'), cache));
  // Har bir yuklangan fayl yangi nom oladi, shuning uchun brauzer uni uzoq saqlayversin.
  app.useStaticAssets(uploads, {
    prefix: '/uploads/',
    immutable: true,
    maxAge: '1y',
  });
  // index.html ni PagesController beradi, bu yerdan faqat rasm, CSS va JS olinadi.
  app.useStaticAssets(siteDir, {
    index: false,
    setHeaders: (response, path) =>
      response.setHeader(
        'Cache-Control',
        /[\\/](assets|fonts)[\\/]/.test(path)
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=86400',
      ),
  });
  app.use(unknownPage);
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
