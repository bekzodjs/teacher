import { LANGS } from './content.schema.js';
const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const isLocalFile = (value) => /^\/(images\/([\w-]+\/)?|uploads\/)[\w.-]+$/.test(value);
function isWebAddress(value) {
    try {
        return ['http:', 'https:'].includes(new URL(value).protocol);
    }
    catch {
        return false;
    }
}
export function cleanFields(fields, input, errors, path = '') {
    const values = isObject(input) ? input : {};
    return Object.fromEntries(fields.map((field) => [
        field.key,
        cleanValue(field, values[field.key], errors, path + field.key),
    ]));
}
function cleanValue(field, value, errors, path) {
    switch (field.type) {
        case 'text':
            return cleanText(value, field.max, !!field.required, errors, path);
        case 'translated': {
            const texts = isObject(value) ? value : {};
            return Object.fromEntries(LANGS.map((lang) => [
                lang,
                cleanText(texts[lang], field.max, !!field.required && lang === 'uz', errors, `${path}.${lang}`),
            ]));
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
            const items = Array.isArray(value) ? value : [];
            if (items.length > field.max)
                errors[path] = `Ko‘pi bilan ${field.max} ta qo‘shish mumkin`;
            return items
                .slice(0, field.max)
                .map((item, index) => cleanFields(field.fields, item, errors, `${path}.${index}.`));
        }
    }
}
function cleanText(value, max, required, errors, path) {
    const text = typeof value === 'string' ? value.trim() : '';
    if (required && !text)
        errors[path] = 'Bu maydonni to‘ldiring';
    else if (text.length > max)
        errors[path] = `Ko‘pi bilan ${max} ta belgi, hozir ${text.length} ta`;
    return text;
}
//# sourceMappingURL=validate-content.js.map