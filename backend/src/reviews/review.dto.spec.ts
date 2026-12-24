import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SECTIONS, type Field } from '../content/content.schema.js';
import { CreateReviewDto } from './review.dto.js';

const good = { name: 'Aziza', text: 'Foydali darslar', agreed: true };

async function wrongFields(data: object) {
  const errors = await validate(plainToInstance(CreateReviewDto, data));
  return errors.map(({ property }) => property);
}

/** Saytdagi maydonga sig'maydigan fikrni admin tasdiqlay olmas edi. */
function maxInSchema(key: string) {
  const { fields } = SECTIONS.find((section) => section.key === 'reviews')!;
  const items = fields.find((field) => field.key === 'items') as Field & {
    fields: Field[];
  };
  return (items.fields.find((field) => field.key === key) as { max: number })
    .max;
}

describe('CreateReviewDto', () => {
  it('faqat ism, fikr va rozilik shart', async () => {
    expect(await wrongFields(good)).toEqual([]);
    expect(await wrongFields({})).toEqual(['name', 'text', 'agreed']);
  });

  it.each([false, 'true', 1, undefined])(
    'rozilik %j bo‘lsa, o‘tmaydi',
    async (agreed) => {
      expect(await wrongFields({ ...good, agreed })).toEqual(['agreed']);
    },
  );

  it.each(['name', 'text'])('%s bo‘sh bo‘lsa, o‘tmaydi', async (field) => {
    expect(await wrongFields({ ...good, [field]: '  ' })).toEqual([field]);
  });

  it.each(['name', 'start', 'result', 'text'])(
    '%s saytdagi maydondan uzun bo‘la olmaydi',
    async (field) => {
      const max = maxInSchema(field);
      const withLength = (length: number) =>
        wrongFields({ ...good, [field]: 'a'.repeat(length) });
      expect(await withLength(max)).toEqual([]);
      expect(await withLength(max + 1)).toEqual([field]);
    },
  );
});
