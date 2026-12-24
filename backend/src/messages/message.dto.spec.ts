import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateMessageDto, UpdateMessageDto } from './message.dto.js';

const good = {
  name: 'Aziza',
  contact: '+998 90 123 45 67',
  subject: 'Ishga taklif',
  text: 'Salom!',
};

async function wrongFields(type: new () => object, data: object) {
  const errors = await validate(plainToInstance(type, data));
  return errors.map(({ property }) => property);
}

describe('CreateMessageDto', () => {
  it('to‘g‘ri xabarni o‘tkazadi, tashkilot va website shart emas', async () => {
    expect(await wrongFields(CreateMessageDto, good)).toEqual([]);
    const full = { ...good, organization: '110-maktab', website: '' };
    expect(await wrongFields(CreateMessageDto, full)).toEqual([]);
  });

  it('matn chetidagi bo‘sh joyni kesadi', () => {
    const dto = plainToInstance(CreateMessageDto, { ...good, name: ' Aziza ' });
    expect(dto.name).toBe('Aziza');
  });

  it.each(['name', 'contact', 'subject', 'text'])(
    '%s bo‘sh, faqat bo‘sh joy yoki boshqa turda bo‘lsa, o‘tmaydi',
    async (field) => {
      for (const value of [undefined, '', '   ', 5, ['x']])
        expect(
          await wrongFields(CreateMessageDto, { ...good, [field]: value }),
        ).toEqual([field]);
    },
  );

  it.each([
    ['name', 100],
    ['organization', 150],
    ['contact', 100],
    ['subject', 100],
    ['text', 3000],
  ])('%s: %d belgigacha', async (field, max) => {
    const withLength = (length: number) =>
      wrongFields(CreateMessageDto, { ...good, [field]: 'a'.repeat(length) });
    expect(await withLength(max)).toEqual([]);
    expect(await withLength(max + 1)).toEqual([field]);
  });
});

describe('UpdateMessageDto', () => {
  it('faqat haqiqiy boolean qabul qiladi', async () => {
    expect(await wrongFields(UpdateMessageDto, { isRead: false })).toEqual([]);
    expect(await wrongFields(UpdateMessageDto, { isRead: 'true' })).toEqual([
      'isRead',
    ]);
    expect(await wrongFields(UpdateMessageDto, {})).toEqual(['isRead']);
  });
});
