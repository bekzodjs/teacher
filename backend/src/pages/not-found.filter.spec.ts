import { type ArgumentsHost, NotFoundException } from '@nestjs/common';
import { NotFoundFilter } from './not-found.filter.js';

function open(originalUrl: string) {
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
  new NotFoundFilter().catch(new NotFoundException('Topilmadi'), host);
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
});
