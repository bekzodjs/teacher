import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { PAGE_ROUTES } from './pages.controller.js';

const PAGE = `<!doctype html>
<html lang="uz">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sahifa topilmadi</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:20px;padding:24px;box-sizing:border-box;text-align:center;background:#fdf6ec;color:#0d1a36;font:18px/1.5 system-ui,sans-serif}
h1{margin:0;font-size:32px}p{margin:0}
a{background:#0a1c40;color:#fff;border-radius:99px;padding:13px 28px;font-weight:700;text-decoration:none}
</style>
<h1>Bunday sahifa yo‘q</h1>
<p>Страница не найдена. Page not found.</p>
<a href="/">Bosh sahifa</a>
</html>`;

const ROUTES = PAGE_ROUTES.map(
  (route) => new RegExp(`^${route.replace(':name', '[^/]+')}/?$`),
);

/** Sayt, API va fayllardan boshqa manzil so'ralsa, Express'ning inglizcha xatosi o'rniga o'z sahifamiz chiqadi. */
export function unknownPage(
  { path }: Request,
  response: Response,
  next: NextFunction,
) {
  const known = path.startsWith('/api/') || ROUTES.some((it) => it.test(path));
  if (known && isDecodable(path)) next();
  else response.status(404).type('html').send(PAGE);
}

function isDecodable(path: string) {
  try {
    return Boolean(decodeURIComponent(path));
  } catch {
    return false;
  }
}

/** API xatoni JSON qilib, qolgan manzillar esa odam o'qiydigan sahifa qilib qaytaradi. */
@Catch(NotFoundException)
export class NotFoundFilter implements ExceptionFilter {
  catch(error: NotFoundException, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>().status(404);
    const { originalUrl } = http.getRequest<Request>();
    if (originalUrl.startsWith('/api/')) response.json(error.getResponse());
    else response.type('html').send(PAGE);
  }
}
