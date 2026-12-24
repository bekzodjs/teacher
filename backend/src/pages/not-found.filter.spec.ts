import { type ArgumentsHost, NotFoundException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { NotFoundFilter, toDevSite } from './not-found.filter.js';
import { SiteNotBuilt } from './site-renderer.js';

function open(originalUrl: string, error = new NotFoundException('Topilmadi')) {
  const response = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    type: vi.fn().mockReturnThis(),
    send: vi.fn().mockReturnThis(),
  };
  const host = {
    switchToHttp: () => ({
      getRequest: () => ({ originalUrl }),
      getResponse: () => response,
    }),
  } as unknown as ArgumentsHost;
  new NotFoundFilter().catch(error, host);
  return response;
}

describe('NotFoundFilter', () => {
  it('API manzilida JSON qaytaradi', () => {
    const response = open('/api/yoq');
    expect(response.status).toHaveBeenCalledWith(404);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'Topilmadi', statusCode: 404 }),
    );
    expect(response.send).not.toHaveBeenCalled();
  });

  it.each(['/yoq', '/apilar', '/ru/yoq'])(
    '%s manzilida odam o‘qiydigan sahifa qaytaradi',
    (url) => {
      const response = open(url);
      expect(response.status).toHaveBeenCalledWith(404);
      expect(response.type).toHaveBeenCalledWith('html');
      const [page] = response.send.mock.lastCall as [string];
      expect(page).toContain('Bunday sahifa yo‘q');
      expect(page).toContain('content="noindex"');
      expect(response.json).not.toHaveBeenCalled();
    },
  );

  it('sayt yig‘ilmagan bo‘lsa, 404 emas, 5173-portga havola chiqadi', () => {
    const response = open('/', new SiteNotBuilt());
    expect(response.status).toHaveBeenCalledWith(503);
    const [page] = response.send.mock.lastCall as [string];
    expect(page).toContain('href="http://localhost:5173"');
    expect(page).not.toContain('Bunday sahifa yo‘q');
  });
});

describe('toDevSite', () => {
  const visit = (originalUrl: string) => {
    const redirect = vi.fn();
    const next = vi.fn();
    const request = { path: originalUrl.split('?')[0], originalUrl } as Request;
    toDevSite('http://localhost:5173')(
      request,
      { redirect } as unknown as Response,
      next,
    );
    return { redirect, next };
  };

  it.each(['/', '/admin', '/ru/fan/css?a=1'])(
    '%s Vite manziliga o‘tadi',
    (url) => {
      const { redirect, next } = visit(url);
      expect(redirect).toHaveBeenCalledWith(`http://localhost:5173${url}`);
      expect(next).not.toHaveBeenCalled();
    },
  );

  it.each(['/api/content', '/uploads/a.jpg'])('%s backendda qoladi', (url) => {
    const { redirect, next } = visit(url);
    expect(next).toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });
});
