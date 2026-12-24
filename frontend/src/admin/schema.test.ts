import { describe, expect, it } from 'vitest'
import { emptyValues, itemTitle, type Field } from './schema'

const base = { label: '' }
const fields: Field[] = [
  { ...base, key: 'ball', type: 'number', min: 0, max: 9 },
  { ...base, key: 'nom', type: 'translated', max: 9 },
  { ...base, key: 'izoh', type: 'text', max: 9 },
]

it('emptyValues har tur uchun bo‘sh qiymat beradi', () => {
  expect(
    emptyValues([
      ...fields,
      { ...base, key: 'ha', type: 'boolean' },
      { ...base, key: 'belgi', type: 'choice', preview: 'icon', options: ['book', 'code'] },
      { ...base, key: 'rasm', type: 'image' },
      { ...base, key: 'havola', type: 'link' },
      { ...base, key: 'royxat', type: 'list', itemName: '', max: 2, fields },
      { ...base, key: 'guruh', type: 'group', fields: [{ ...base, key: 'ichki', type: 'text', max: 5 }] },
    ]),
  ).toEqual({
    ball: null,
    nom: { uz: '', ru: '', en: '' },
    izoh: '',
    ha: false,
    belgi: 'book',
    rasm: '',
    havola: '',
    royxat: [],
    guruh: { ichki: '' },
  })
})

describe('itemTitle', () => {
  it.each([
    [{ ball: 5, nom: { uz: 'Fizika' }, izoh: 'x' }, 'Fizika'],
    [{ ball: 5, nom: { uz: '', ru: 'Физика' }, izoh: 'x' }, 'x'],
    [{ ball: 5, nom: { uz: '' }, izoh: '' }, ''],
  ])('%j', (item, title) => {
    expect(itemTitle(fields, item)).toBe(title)
  })
})
