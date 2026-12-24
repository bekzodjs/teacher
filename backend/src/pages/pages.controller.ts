import { Controller, Get, Header, Param, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ContentService } from '../content/content.service.js';
import { SiteRenderer } from './site-renderer.js';

/** Har tilning o'z manzili bor, shunda Google uchalasini ham alohida topadi. */
const LANG_PATHS = { uz: '/', ru: '/ru', en: '/en' };

/** "/api" siz ochiladigan manzillar. */
export const PAGE_ROUTES = [
  '/',
  '/ru',
  '/en',
  '/fan/:name',
  '/ru/fan/:name',
  '/en/fan/:name',
  '/metod/:name',
  '/ru/metod/:name',
  '/en/metod/:name',
  '/fikr',
  '/ru/fikr',
  '/en/fikr',
  '/admin',
  '/robots.txt',
  '/sitemap.xml',
];

type Seo = { siteUrl: string };

@Controller()
export class PagesController {
  constructor(
    private readonly content: ContentService,
    private readonly renderer: SiteRenderer,
  ) {}

  @Get()
  @Header('Cache-Control', 'no-cache')
  uzbek(@Req() request: Request) {
    return this.page('uz', request);
  }

  @Get('ru')
  @Header('Cache-Control', 'no-cache')
  russian(@Req() request: Request) {
    return this.page('ru', request);
  }

  @Get('en')
  @Header('Cache-Control', 'no-cache')
  english(@Req() request: Request) {
    return this.page('en', request);
  }

  @Get('fan/:name')
  @Header('Cache-Control', 'no-cache')
  uzbekSubject(@Param('name') name: string, @Req() request: Request) {
    return this.page('uz', request, `fan/${name}`);
  }

  @Get('metod/:name')
  @Header('Cache-Control', 'no-cache')
  uzbekMethod(@Param('name') name: string, @Req() request: Request) {
    return this.page('uz', request, `metod/${name}`);
  }

  @Get('ru/fan/:name')
  @Header('Cache-Control', 'no-cache')
  russianSubject(@Param('name') name: string, @Req() request: Request) {
    return this.page('ru', request, `fan/${name}`);
  }

  @Get('ru/metod/:name')
  @Header('Cache-Control', 'no-cache')
  russianMethod(@Param('name') name: string, @Req() request: Request) {
    return this.page('ru', request, `metod/${name}`);
  }

  @Get('en/fan/:name')
  @Header('Cache-Control', 'no-cache')
  englishSubject(@Param('name') name: string, @Req() request: Request) {
    return this.page('en', request, `fan/${name}`);
  }

  @Get('en/metod/:name')
  @Header('Cache-Control', 'no-cache')
  englishMethod(@Param('name') name: string, @Req() request: Request) {
    return this.page('en', request, `metod/${name}`);
  }

  @Get('fikr')
  @Header('Cache-Control', 'no-cache')
  @Header('X-Robots-Tag', 'noindex')
  uzbekReview(@Req() request: Request) {
    return this.page('uz', request, 'fikr');
  }

  @Get('ru/fikr')
  @Header('Cache-Control', 'no-cache')
  @Header('X-Robots-Tag', 'noindex')
  russianReview(@Req() request: Request) {
    return this.page('ru', request, 'fikr');
  }

  @Get('en/fikr')
  @Header('Cache-Control', 'no-cache')
  @Header('X-Robots-Tag', 'noindex')
  englishReview(@Req() request: Request) {
    return this.page('en', request, 'fikr');
  }

  @Get('admin')
  @Header('Cache-Control', 'no-cache')
  @Header('X-Robots-Tag', 'noindex')
  admin() {
    return this.renderer.shell();
  }

  @Get('robots.txt')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  async robots(@Req() request: Request) {
    const origin = this.origin(await this.content.findAll(), request);
    return [
      'User-agent: *',
      'Disallow: /api/',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n');
  }

  @Get('sitemap.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  async sitemap(@Req() request: Request) {
    const content = await this.content.findAll();
    const origin = this.origin(content, request);
    const lastChange = (await this.content.lastChange()).toISOString();
    const names = await this.renderer.pages(content);
    const pages = ['', ...names.map((name) => `/${encodeURI(name)}`)];
    const urls = pages.flatMap((page) => {
      const places = Object.entries(LANG_PATHS).map(([lang, path]) => ({
        lang,
        url: origin + (page ? path.replace(/\/$/, '') + page : path),
      }));
      const alternates = places
        .map(
          ({ lang, url }) =>
            `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`,
        )
        .join('');
      return places.map(
        ({ url }) =>
          `<url><loc>${url}</loc><lastmod>${lastChange}</lastmod>${alternates}</url>`,
      );
    });
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  }

  private async page(lang: string, request: Request, page?: string) {
    const content = await this.content.findAll();
    const origin = this.origin(content, request);
    return this.renderer.render({ content, lang, origin, page });
  }

  /** Admin panelda yozilgan manzil, u bo'sh bo'lsa, so'rov kelgan manzil. */
  private origin(content: Record<string, unknown>, request: Request): string {
    const { siteUrl } = content.seo as Seo;
    const address = [siteUrl, `${request.protocol}://${request.get('host')}`]
      // Noto'g'ri yozilgan manzil butun saytni ochilmaydigan qilib qo'ymasin.
      .find((item) => /^https?:/.test(item) && URL.canParse(item));
    // URL noto'g'ri belgilarni o'tkazmaydi, shuning uchun natija HTML va XML uchun xavfsiz.
    return new URL(address ?? 'http://localhost').origin;
  }
}
