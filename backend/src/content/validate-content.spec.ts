import type { Field } from './content.schema.js';
import { cleanFields, type Errors } from './validate-content.js';

/** Bitta maydonni tekshiradi: tozalangan qiymat va xatolar qaytadi. */
function check(field: Record<string, unknown>, value: unknown) {
  const errors: Errors = {};
  const fields = [{ key: 'x', label: 'X', ...field } as Field];
  return { value: cleanFields(fields, { x: value }, errors).x, errors };
}

describe('cleanFields', () => {
  it('sxemada yo‘q maydonni tashlab yuboradi', () => {
    const fields: Field[] = [{ key: 'a', label: 'A', type: 'text', max: 5 }];
    expect(cleanFields(fields, { a: 'bor', b: 'ortiqcha' }, {})).toEqual({
      a: 'bor',
    });
  });

  it.each([null, undefined, 'matn', 5, ['x']])(
    'obyekt o‘rniga %j kelsa ham yiqilmaydi',
    (input) => {
      const errors: Errors = {};
      const fields: Field[] = [
        { key: 'a', label: 'A', type: 'text', max: 5, required: true },
      ];
      expect(cleanFields(fields, input, errors)).toEqual({ a: '' });
      expect(errors).toEqual({ a: 'Bu maydonni to‘ldiring' });
    },
  );

  describe('matn', () => {
    it('chetidagi bo‘sh joyni kesadi', () => {
      expect(check({ type: 'text', max: 5 }, '  salom ')).toEqual({
        value: 'salom',
        errors: {},
      });
    });

    it('faqat bo‘sh joydan iborat matn majburiy maydonga o‘tmaydi', () => {
      const { errors } = check({ type: 'text', max: 5, required: true }, '   ');
      expect(errors).toEqual({ x: 'Bu maydonni to‘ldiring' });
    });

    it('majburiy bo‘lmagan maydon bo‘sh qolishi mumkin', () => {
      expect(check({ type: 'text', max: 5 }, '').errors).toEqual({});
    });

    it('uzunlik chegarasi aniq: 5 ta o‘tadi, 6 ta o‘tmaydi', () => {
      expect(check({ type: 'text', max: 5 }, '12345').errors).toEqual({});
      expect(check({ type: 'text', max: 5 }, '123456').errors).toEqual({
        x: 'Ko‘pi bilan 5 ta belgi, hozir 6 ta',
      });
    });
  });

  describe('uch tildagi matn', () => {
    const field = { type: 'translated', max: 10, required: true };

    it('faqat o‘zbekchasi majburiy', () => {
      expect(check(field, { uz: 'salom' })).toEqual({
        value: { uz: 'salom', ru: '', en: '' },
        errors: {},
      });
      expect(check(field, { ru: 'привет' }).errors).toEqual({
        'x.uz': 'Bu maydonni to‘ldiring',
      });
    });

    it('har til uzunligi alohida tekshiriladi, begona til tashlanadi', () => {
      const { value, errors } = check(field, {
        uz: 'a',
        ru: 'б'.repeat(11),
        en: 'c',
        de: 'd',
      });
      expect(Object.keys(errors)).toEqual(['x.ru']);
      expect(value).not.toHaveProperty('de');
    });

    it('obyekt kelmasa, uchala til bo‘sh bo‘ladi', () => {
      expect(check({ ...field, required: false }, 'matn').value).toEqual({
        uz: '',
        ru: '',
        en: '',
      });
    });
  });

  describe('son', () => {
    const field = { type: 'number', min: 0, max: 9 };

    it.each([0, 6.5, 9])('%d chegara ichida', (value) => {
      expect(check(field, value)).toEqual({ value, errors: {} });
    });

    it.each([-1, 9.5, '6', null, NaN])('%j rad etiladi', (value) => {
      expect(check(field, value).errors).toEqual({
        x: '0 dan 9 gacha son yozing',
      });
    });
  });

  it('boolean: faqat true rost hisoblanadi', () => {
    expect(check({ type: 'boolean' }, true).value).toBe(true);
    expect(check({ type: 'boolean' }, 'true').value).toBe(false);
    expect(check({ type: 'boolean' }, undefined).value).toBe(false);
  });

  it('tanlov: noma’lum qiymat birinchi variantga almashadi', () => {
    const field = { type: 'choice', options: ['kitob', 'kod'] };
    expect(check(field, 'kod').value).toBe('kod');
    expect(check(field, 'boshqa').value).toBe('kitob');
    expect(check(field, 1).value).toBe('kitob');
  });

  describe.each(['image', 'link'])('%s', (type) => {
    it.each([
      '',
      'https://example.uz/a.png',
      'http://example.uz',
      '/images/a.png',
      '/images/logolar/a.webp',
      '/uploads/3f-1.webp',
    ])('"%s" qabul qilinadi', (value) => {
      expect(check({ type }, value)).toEqual({ value, errors: {} });
    });

    it.each([
      'javascript:alert(1)',
      'data:text/html,salom',
      'example.uz',
      '//example.uz/a.png',
      '/uploads/../../.env',
      '/boshqa/a.png',
      '/images/../a.png',
    ])('"%s" rad etiladi', (value) => {
      expect(check({ type }, value).errors).toEqual({
        x: 'Havola https:// bilan boshlanishi kerak',
      });
    });

    it('majburiy bo‘lsa, bo‘sh qolmaydi', () => {
      expect(check({ type, required: true }, '').errors).toEqual({
        x: 'Bu maydonni to‘ldiring',
      });
    });
  });

  describe('guruh va ro‘yxat', () => {
    const fields = [
      { key: 'nom', label: 'Nom', type: 'text', max: 5, required: true },
    ];

    it('ichma-ich xatoning manzili to‘liq yoziladi', () => {
      const group = {
        type: 'group',
        fields: [{ key: 'list', label: '', type: 'list', max: 3, fields }],
      };
      const { errors } = check(group, { list: [{ nom: 'a' }, { nom: '' }] });
      expect(errors).toEqual({ 'x.list.1.nom': 'Bu maydonni to‘ldiring' });
    });

    it('ortiqcha elementlar kesiladi va xato yoziladi', () => {
      const { value, errors } = check({ type: 'list', max: 2, fields }, [
        { nom: 'a' },
        { nom: 'b' },
        { nom: 'c' },
      ]);
      expect(value).toEqual([{ nom: 'a' }, { nom: 'b' }]);
      expect(errors).toEqual({ x: 'Ko‘pi bilan 2 ta qo‘shish mumkin' });
    });

    it('massiv kelmasa, ro‘yxat bo‘sh bo‘ladi', () => {
      expect(check({ type: 'list', max: 2, fields }, 'matn').value).toEqual([]);
    });
  });
});
