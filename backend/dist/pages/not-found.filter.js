var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Catch, NotFoundException, } from '@nestjs/common';
import { PAGE_ROUTES } from './pages.controller.js';
import { SiteNotBuilt } from './site-renderer.js';
const page = (title, body) => `<!doctype html>
<html lang="uz">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:20px;padding:24px;box-sizing:border-box;text-align:center;background:#fdf6ec;color:#0d1a36;font:18px/1.5 system-ui,sans-serif}
h1{margin:0;font-size:32px}p{margin:0;max-width:34em}
a{background:#0a1c40;color:#fff;border-radius:99px;padding:13px 28px;font-weight:700;text-decoration:none}
</style>
${body}
</html>`;
const NOT_FOUND = page('Sahifa topilmadi', `<h1>Bunday sahifa yo‘q</h1>
<p>Страница не найдена. Page not found.</p>
<a href="/">Bosh sahifa</a>`);
const NOT_BUILT = page('Sayt hali yig‘ilmagan', `<h1>Bu manzilda faqat backend ishlayapti</h1>
<p>Sayt hali yig‘ilmagan. Terminalda <b>npm run dev</b> yozing va saytni 5173-portda oching. Tayyor saytni shu yerda ko‘rish uchun <b>Saytni ochish.bat</b> ni bosing.</p>
<a href="http://localhost:5173">localhost:5173 ni ochish</a>`);
const ROUTES = PAGE_ROUTES.map((route) => new RegExp(`^${route.replace(':name', '[^/]+')}/?$`));
export const toDevSite = (devUrl) => ({ path, originalUrl }, response, next) => {
    if (/^\/(api|uploads)\//.test(path))
        next();
    else
        response.redirect(`${devUrl}${originalUrl}`);
};
export function unknownPage({ path }, response, next) {
    const known = path.startsWith('/api/') || ROUTES.some((it) => it.test(path));
    if (known && isDecodable(path))
        next();
    else
        response.status(404).type('html').send(NOT_FOUND);
}
function isDecodable(path) {
    try {
        return Boolean(decodeURIComponent(path));
    }
    catch {
        return false;
    }
}
let NotFoundFilter = class NotFoundFilter {
    catch(error, host) {
        const http = host.switchToHttp();
        const response = http.getResponse();
        if (error instanceof SiteNotBuilt) {
            response.status(503).type('html').send(NOT_BUILT);
            return;
        }
        response.status(404);
        const { originalUrl } = http.getRequest();
        if (originalUrl.startsWith('/api/'))
            response.json(error.getResponse());
        else
            response.type('html').send(NOT_FOUND);
    }
};
NotFoundFilter = __decorate([
    Catch(NotFoundException)
], NotFoundFilter);
export { NotFoundFilter };
//# sourceMappingURL=not-found.filter.js.map