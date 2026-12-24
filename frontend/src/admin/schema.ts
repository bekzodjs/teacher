import { LANGS } from '../i18n'

/** backend/src/content/content.schema.ts dan keladi. */
type Base = { key: string; label: string; help?: string; required?: boolean }
export type Field = Base &
  (
    | { type: 'text' | 'translated'; max: number; long?: boolean }
    | { type: 'number'; min: number; max: number }
    | { type: 'boolean' }
    | { type: 'choice'; preview: 'icon' | 'art' | 'method'; options: string[] }
    | { type: 'image' }
    | { type: 'link'; pdf?: boolean }
    | { type: 'group'; fields: Field[] }
    | { type: 'list'; itemName: string; max: number; fields: Field[] }
  )
export type FieldOf<Type extends Field['type']> = Extract<Field, { type: Type }>
export type Section = { key: string; label: string; fields: Field[] }
export type Values = Record<string, unknown>

export function emptyValues(fields: Field[]): Values {
  return Object.fromEntries(fields.map((field) => [field.key, emptyValue(field)]))
}

function emptyValue(field: Field): unknown {
  switch (field.type) {
    case 'translated':
      return Object.fromEntries(LANGS.map((lang) => [lang, '']))
    case 'number':
      return null
    case 'boolean':
      return false
    case 'choice':
      return field.options[0]
    case 'group':
      return emptyValues(field.fields)
    case 'list':
      return []
    default:
      return ''
  }
}

/** Yopiq turgan elementning nomi: undagi birinchi to‘ldirilgan matn. */
export function itemTitle(fields: Field[], item: Values): string {
  for (const { key, type } of fields) {
    const value = item[key]
    const text = type === 'translated' ? (value as { uz: string }).uz : type === 'text' ? value : ''
    if (typeof text === 'string' && text) return text
  }
  return ''
}
