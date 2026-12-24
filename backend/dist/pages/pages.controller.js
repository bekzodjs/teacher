var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Header, Param, Req } from '@nestjs/common';
import { ContentService } from '../content/content.service.js';
import { SiteRenderer } from './site-renderer.js';
const LANG_PATHS = { uz: '/', ru: '/ru', en: '/en' };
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
    '/admin',
    '/robots.txt',
    '/sitemap.xml',
];
let PagesController = class PagesController {
    content;
    renderer;
    constructor(content, renderer) {
        this.content = content;
        this.renderer = renderer;
    }
    uzbek(request) {
        return this.page('uz', request);
    }
    russian(request) {
        return this.page('ru', request);
    }
    english(request) {
        return this.page('en', request);
    }
    uzbekSubject(name, request) {
        return this.page('uz', request, `fan/${name}`);
    }
    uzbekMethod(name, request) {
        return this.page('uz', request, `metod/${name}`);
    }
    russianSubject(name, request) {
        return this.page('ru', request, `fan/${name}`);
    }
    russianMethod(name, request) {
        return this.page('ru', request, `metod/${name}`);
    }
    englishSubject(name, request) {
        return this.page('en', request, `fan/${name}`);
    }
    englishMethod(name, request) {
        return this.page('en', request, `metod/${name}`);
    }
    admin() {
        return this.renderer.shell();
    }
    async robots(request) {
        const origin = this.origin(await this.content.findAll(), request);
        return [
            'User-agent: *',
            'Disallow: /api/',
            '',
            `Sitemap: ${origin}/sitemap.xml`,
            '',
        ].join('\n');
    }
    async sitemap(request) {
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
                .map(({ lang, url }) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`)
                .join('');
            return places.map(({ url }) => `<url><loc>${url}</loc><lastmod>${lastChange}</lastmod>${alternates}</url>`);
        });
        return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
    }
    async page(lang, request, page) {
        const content = await this.content.findAll();
        const origin = this.origin(content, request);
        return this.renderer.render({ content, lang, origin, page });
    }
    origin(content, request) {
        const { siteUrl } = content.seo;
        const address = [siteUrl, `${request.protocol}://${request.get('host')}`]
            .find((item) => /^https?:/.test(item) && URL.canParse(item));
        return new URL(address ?? 'http://localhost').origin;
    }
};
__decorate([
    Get(),
    Header('Cache-Control', 'no-cache'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "uzbek", null);
__decorate([
    Get('ru'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "russian", null);
__decorate([
    Get('en'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "english", null);
__decorate([
    Get('fan/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "uzbekSubject", null);
__decorate([
    Get('metod/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "uzbekMethod", null);
__decorate([
    Get('ru/fan/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "russianSubject", null);
__decorate([
    Get('ru/metod/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "russianMethod", null);
__decorate([
    Get('en/fan/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "englishSubject", null);
__decorate([
    Get('en/metod/:name'),
    Header('Cache-Control', 'no-cache'),
    __param(0, Param('name')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "englishMethod", null);
__decorate([
    Get('admin'),
    Header('Cache-Control', 'no-cache'),
    Header('X-Robots-Tag', 'noindex'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PagesController.prototype, "admin", null);
__decorate([
    Get('robots.txt'),
    Header('Content-Type', 'text/plain; charset=utf-8'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PagesController.prototype, "robots", null);
__decorate([
    Get('sitemap.xml'),
    Header('Content-Type', 'application/xml; charset=utf-8'),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PagesController.prototype, "sitemap", null);
PagesController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [ContentService,
        SiteRenderer])
], PagesController);
export { PagesController };
//# sourceMappingURL=pages.controller.js.map