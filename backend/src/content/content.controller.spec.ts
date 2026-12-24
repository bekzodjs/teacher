import { ContentController } from './content.controller.js';
import { SECTIONS } from './content.schema.js';
import type { ContentService } from './content.service.js';
import type { UploadsService } from './uploads.service.js';

describe('ContentController', () => {
  const content = {
    findAll: vi.fn().mockResolvedValue('hammasi'),
    update: vi.fn().mockResolvedValue('saqlandi'),
    findVersions: vi.fn().mockResolvedValue('tarix'),
    restore: vi.fn().mockResolvedValue('qaytdi'),
  };
  const uploads = {
    save: vi.fn().mockResolvedValue({ url: '/uploads/a.png' }),
  };
  const controller = new ContentController(
    content as unknown as ContentService,
    uploads as unknown as UploadsService,
  );

  it('admin panelga sxemani beradi', () => {
    expect(controller.schema()).toBe(SECTIONS);
  });

  it('so‘rovlarni xizmatga to‘g‘ri uzatadi', async () => {
    expect(await controller.findAll()).toBe('hammasi');
    expect(await controller.update('hero', { a: 1 })).toBe('saqlandi');
    expect(content.update).toHaveBeenCalledWith('hero', { a: 1 });
    expect(await controller.versions('hero')).toBe('tarix');
    expect(content.findVersions).toHaveBeenCalledWith('hero');
    expect(await controller.restore('hero', 7)).toBe('qaytdi');
    expect(content.restore).toHaveBeenCalledWith('hero', 7);
  });

  it('yuklangan faylning o‘zini uzatadi, fayl bo‘lmasa ham yiqilmaydi', async () => {
    const buffer = Buffer.from('fayl');
    await controller.upload({ buffer });
    expect(uploads.save).toHaveBeenLastCalledWith(buffer);
    await controller.upload(undefined);
    expect(uploads.save).toHaveBeenLastCalledWith(undefined);
  });
});
