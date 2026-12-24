import { MessagesController } from './messages.controller.js';
import type { MessagesService } from './messages.service.js';

describe('MessagesController', () => {
  const messages = {
    create: vi.fn().mockResolvedValue(undefined),
    findAll: vi.fn().mockResolvedValue([]),
    setRead: vi.fn().mockResolvedValue({ id: 4, isRead: true }),
    remove: vi.fn().mockResolvedValue(undefined),
  };
  const controller = new MessagesController(
    messages as unknown as MessagesService,
  );

  it('mehmonga faqat ok qaytadi, saqlangan yozuv emas', async () => {
    const body = { name: 'A', contact: 'B', subject: 'C', text: 'D' };
    expect(await controller.create(body)).toEqual({ ok: true });
    expect(messages.create).toHaveBeenCalledWith(body);
  });

  it('qolgan so‘rovlarni xizmatga uzatadi', async () => {
    expect(await controller.findAll()).toEqual([]);
    expect(await controller.update(4, { isRead: true })).toEqual({
      id: 4,
      isRead: true,
    });
    expect(messages.setRead).toHaveBeenCalledWith(4, true);
    await controller.remove(4);
    expect(messages.remove).toHaveBeenCalledWith(4);
  });
});
