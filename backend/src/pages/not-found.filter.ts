import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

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
