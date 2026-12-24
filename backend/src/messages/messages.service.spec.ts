import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import type { Message } from './message.entity.js';
import { MessagesService } from './messages.service.js';
import type { TelegramService } from './telegram.service.js';

const data = {
  name: 'Aziza',
  contact: '@aziza',
  subject: 'Ishga taklif',
  text: 'Salom!',
};

describe('MessagesService', () => {
  const messages = {
    create: vi.fn((value: object) => value),
    save: vi.fn((value: object) => Promise.resolve({ id: 1, ...value })),
    find: vi.fn(),
    findOneBy: vi.fn(),
    delete: vi.fn(),
  };
  const telegram = { notify: vi.fn() };
  const service = new MessagesService(
    messages as unknown as Repository<Message>,
    telegram as unknown as TelegramService,
  );
  beforeEach(() => vi.clearAllMocks());

  it('xabarni saqlaydi va Telegramga uzatadi', async () => {
    await service.create({ ...data, website: '' });
    expect(messages.save).toHaveBeenCalledWith(data);
    expect(telegram.notify).toHaveBeenCalledWith({ id: 1, ...data });
  });

  it('mehmon Telegram javobini kutmaydi', async () => {
    telegram.notify.mockReturnValueOnce(new Promise(() => {}));
    await expect(service.create(data)).resolves.toBeUndefined();
  });

  it('yashirin maydonni to‘ldirgan botning xabari saqlanmaydi', async () => {
    await service.create({ ...data, website: 'https://spam.example' });
    expect(messages.save).not.toHaveBeenCalled();
    expect(telegram.notify).not.toHaveBeenCalled();
  });

  it('yangi xabarlarni birinchi beradi', async () => {
    messages.find.mockResolvedValueOnce([{ id: 2 }, { id: 1 }]);
    expect(await service.findAll()).toEqual([{ id: 2 }, { id: 1 }]);
    expect(messages.find).toHaveBeenCalledWith({ order: { id: 'DESC' } });
  });

  it('o‘qilgan deb belgilaydi', async () => {
    messages.findOneBy.mockResolvedValueOnce({ id: 3, isRead: false });
    expect(await service.setRead(3, true)).toEqual({ id: 3, isRead: true });
  });

  it('yo‘q xabar uchun 404', async () => {
    messages.findOneBy.mockResolvedValueOnce(null);
    await expect(service.setRead(9, true)).rejects.toThrow(NotFoundException);
    expect(messages.save).not.toHaveBeenCalled();

    messages.delete.mockResolvedValueOnce({ affected: 0 });
    await expect(service.remove(9)).rejects.toThrow(NotFoundException);
  });

  it('xabarni o‘chiradi', async () => {
    messages.delete.mockResolvedValueOnce({ affected: 1 });
    await expect(service.remove(3)).resolves.toBeUndefined();
    expect(messages.delete).toHaveBeenCalledWith(3);
  });
});
