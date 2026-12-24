import { expect, it } from 'vitest'
import { formatDate } from './format-date'

it('sanani kun.oy.yil, soat:daqiqa qilib yozadi', () => {
  const date = new Date(2026, 11, 3, 9, 5)
  expect(formatDate(date.toISOString())).toBe('03.12.2026, 09:05')
})
