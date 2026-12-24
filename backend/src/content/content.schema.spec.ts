import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SECTIONS, type Field } from './content.schema.js';
import { DEFAULT_CONTENT } from './default-content.js';
import { cleanFields, type Errors } from './validate-content.js';

/** Bitta darajada takrorlangan maydon nomlari. */
function repeatedKeys(fields: Field[]): string[] {
  const keys = fields.map(({ key }) => key);
  return [
    ...keys.filter((key, index) => keys.indexOf(key) !== index),
    ...fields.flatMap((field) =>
      'fields' in field ? repeatedKeys(field.fields) : [],
    ),
  ];
}

describe('sxema va boshlang‘ich ma’lumot', () => {
  it('bo‘limlar ro‘yxati bir xil', () => {
    expect(Object.keys(DEFAULT_CONTENT).sort()).toEqual(
      SECTIONS.map(({ key }) => key).sort(),
    );
  });

  it.each(SECTIONS)(
    '$key: boshlang‘ich ma’lumot tekshiruvdan o‘zgarmay o‘tadi',
    ({ key, fields }) => {
      const errors: Errors = {};
      const cleaned = cleanFields(fields, DEFAULT_CONTENT[key], errors);
      expect(errors).toEqual({});
      expect(cleaned).toEqual(DEFAULT_CONTENT[key]);
    },
  );

  it.each(SECTIONS)('$key: maydon nomi takrorlanmaydi', ({ fields }) => {
    expect(repeatedKeys(fields)).toEqual([]);
  });
});

it('boshlang‘ich ma’lumotdagi har bir rasm saytning rasmlar papkasida bor', () => {
  const images = JSON.stringify(DEFAULT_CONTENT).match(/\/images\/[^"]+/g)!;
  expect(images.length).toBeGreaterThan(10);
  const missing = images.filter(
    (path) =>
      !existsSync(join(import.meta.dirname, '../../../frontend/public', path)),
  );
  expect(missing).toEqual([]);
});
