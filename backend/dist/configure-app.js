import { join } from 'node:path';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import compression from 'compression';
import { smallImages } from './images/small-images.js';
import { NotFoundFilter, toDevSite, unknownPage, } from './pages/not-found.filter.js';
import { PAGE_ROUTES } from './pages/pages.controller.js';
import { imageCacheDir, siteDir, uploadsDir } from './paths.js';
export function configureApp(app) {
    app.setGlobalPrefix('api', { exclude: PAGE_ROUTES });
    app.useGlobalFilters(new NotFoundFilter());
    app.useBodyParser('json', { limit: '1mb' });
    app.disable('x-powered-by');
    app.use((_request, response, next) => {
        response.set({
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'SAMEORIGIN',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
        });
        next();
    });
    if (process.env.SAYT_DEV_URL)
        app.use(toDevSite(process.env.SAYT_DEV_URL));
    app.use(compression());
    const uploads = uploadsDir(app.get(ConfigService));
    const cache = imageCacheDir(app.get(ConfigService));
    app.use('/uploads', smallImages(uploads, cache));
    app.use('/images', smallImages(join(siteDir, 'images'), cache));
    app.useStaticAssets(uploads, {
        prefix: '/uploads/',
        immutable: true,
        maxAge: '1y',
    });
    app.useStaticAssets(siteDir, {
        index: false,
        setHeaders: (response, path) => response.setHeader('Cache-Control', /[\\/](assets|fonts)[\\/]/.test(path)
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=86400'),
    });
    app.use(unknownPage);
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    if (process.env.TRUST_PROXY)
        app.set('trust proxy', Number(process.env.TRUST_PROXY));
}
//# sourceMappingURL=configure-app.js.map