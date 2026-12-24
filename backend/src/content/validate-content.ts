import { LANGS, type Field } from './content.schema.js';

export type Errors = Record<string, string>;
type Values = Record<string, unknown>;

const isObject = (value: unknown): value is Values =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Saytning o'zidagi fayl: /images/portret/yuz.webp yoki /uploads/... */
const isLocalFile = (value: string) =>
  /^\/(images\/([\w-]+\/)?|uploads\/)[\w.-]+$/.test(value);

/** Faqat http va https: "javascript:" kabi xavfli havolalar saytga tushmaydi. */
function isWebAddress(value: string) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

/**
 * Qiymatlarni sxema bo'yicha tekshiradi va faqat sxemadagi maydonlarni qaytaradi.
 * Xatolar "jobs.0.role.uz" kabi manzil bilan `errors` ga yoziladi.
 */
export function cleanFields(
  fields: Field[],
  input: unknown,
  errors: Errors,
  path = '',
): Values {
  const values = isObject(input) ? input : {};
  return Object.fromEntries(
    fields.map((field) => [
      field.key,
      cleanValue(field, values[field.key], errors, path + field.key),
    ]),
  );
}

function cleanValue(
  field: Field,
  value: unknown,
  errors: Errors,
  path: string,
): unknown {
  switch (field.type) {
    case 'text':
      return cleanText(value, field.max, !!field.required, errors, path);
    case 'translated': {
      const texts = isObject(value) ? value : {};
      return Object.fromEntries(
        LANGS.map((lang) => [
          lang,
          cleanText(
            texts[lang],
            field.max,
            !!field.required && lang === 'uz',
            errors,
            `${path}.${lang}`,
          ),
        ]),
      );
    }
    case 'number':
      if (typeof value === 'number' && value >= field.min && value <= field.max)
        return value;
      errors[path] = `${field.min} dan ${field.max} gacha son yozing`;
      return field.min;
    case 'boolean':
      return value === true;
    case 'choice':
      return typeof value === 'string' && field.options.includes(value)
        ? value
        : field.options[0];
    case 'image':
    case 'link': {
      const address = cleanText(value, 1000, !!field.required, errors, path);
      if (address && !isLocalFile(address) && !isWebAddress(address))
        errors[path] = 'Havola https:// bilan boshlanishi kerak';
      return address;
    }
    case 'group':
      return cleanFields(field.fields, value, errors, `${path}.`);
    case 'list': {
      const items: unknown[] = Array.isArray(value) ? value : [];
      if (items.length > field.max)
        errors[path] = `Ko‘pi bilan ${field.max} ta qo‘shish mumkin`;
      return items
        .slice(0, field.max)
        .map((item, index) =>
          cleanFields(field.fields, item, errors, `${path}.${index}.`),
        );
    }
  }
}

function cleanText(
  value: unknown,
  max: number,
  required: boolean,
  errors: Errors,
  path: string,
): string {
  const text = typeof value === 'string' ? value.trim() : '';
  if (required && !text) errors[path] = 'Bu maydonni to‘ldiring';
  else if (text.length > max)
    errors[path] = `Ko‘pi bilan ${max} ta belgi, hozir ${text.length} ta`;
  return text;
}
