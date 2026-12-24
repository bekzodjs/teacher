import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import type { FieldErrors } from '../api'
import { fakeServer } from '../test/server'
import { FieldList } from './FieldInput'
import type { Field, Values } from './schema'

/** Bitta maydonni chizadi va har o‘zgarishdagi oxirgi qiymatni eslab qoladi. */
function show(field: Record<string, unknown>, value: unknown, errors: FieldErrors = {}) {
  let latest = value
  function Form() {
    const [values, setValues] = useState<Values>({ x: value, boshqa: 'tegilmasin' })
    return (
      <FieldList
        fields={[{ key: 'x', label: 'Maydon', ...field } as Field]}
        values={values}
        onChange={(next) => {
          expect(next.boshqa).toBe('tegilmasin')
          latest = next.x
          setValues(next)
        }}
        path=""
        errors={errors}
        token="sir"
      />
    )
  }
  const view = render(<Form />)
  return { ...view, latest: () => latest }
}

describe('matn', () => {
  it('yozilgan matnni beradi, izoh va xatoni ko‘rsatadi', async () => {
    const { latest } = show({ type: 'text', max: 40, help: 'Yordam' }, 'A', { x: 'Xato matni' })
    const input = screen.getByRole('textbox')
    await userEvent.type(input, 'li')
    expect(latest()).toBe('Ali')
    expect(input).toHaveAttribute('maxlength', '40')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Yordam')).toBeInTheDocument()
    expect(screen.getByText('Xato matni')).toBeInTheDocument()
  })

  it('belgilar soni faqat chegaraga yaqinlashganda chiqadi', async () => {
    show({ type: 'text', max: 10 }, '12345678')
    expect(screen.queryByText('8/10')).not.toBeInTheDocument()
    await userEvent.type(screen.getByRole('textbox'), '9')
    expect(screen.getByText('9/10')).toBeInTheDocument()
  })
})

it('uch tildagi matn: bitta til o‘zgarsa, qolganlari joyida, xato o‘z tilida', async () => {
  const { latest } = show({ type: 'translated', max: 50, long: true }, { uz: 'Bir', ru: 'Раз', en: '' }, { 'x.ru': 'Uzun' })
  await userEvent.type(screen.getByLabelText('Inglizcha'), 'One')
  expect(latest()).toEqual({ uz: 'Bir', ru: 'Раз', en: 'One' })
  expect(screen.getByLabelText(/Ruscha/)).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByLabelText('O‘zbekcha')).toHaveAttribute('aria-invalid', 'false')
  expect(screen.getByLabelText('O‘zbekcha').tagName).toBe('TEXTAREA')
})

it('son: matn emas, raqam beradi, bo‘sh qolsa null', () => {
  const { latest } = show({ type: 'number', min: 0, max: 9 }, 6)
  const input = screen.getByLabelText('Maydon')
  fireEvent.change(input, { target: { value: '6.5' } })
  expect(latest()).toBe(6.5)
  fireEvent.change(input, { target: { value: '' } })
  expect(latest()).toBeNull()
  expect(input).toHaveValue(null)
})

it('belgi qo‘yish va olib tashlash', async () => {
  const { latest } = show({ type: 'boolean' }, false)
  await userEvent.click(screen.getByLabelText('Maydon'))
  expect(latest()).toBe(true)
  await userEvent.click(screen.getByLabelText('Maydon'))
  expect(latest()).toBe(false)
})

it.each([
  ['icon', ['book', 'code']],
  ['art', ['maths', 'sat']],
  ['method', ['cluster', 'own']],
])('tanlov (%s)', async (preview, options) => {
  const { latest } = show({ type: 'choice', preview, options }, options[0])
  expect(screen.getByRole('radio', { name: options[0] })).toBeChecked()
  await userEvent.click(screen.getByRole('radio', { name: options[1] }))
  expect(latest()).toBe(options[1])
  expect(screen.getByRole('radio', { name: options[0] })).not.toBeChecked()
})

describe('rasm', () => {
  it('olib tashlansa, bo‘sh qoladi', async () => {
    const { latest, container } = show({ type: 'image' }, '/uploads/a.webp')
    expect(container.querySelector('img')).toHaveAttribute('src', '/uploads/a.webp')
    await userEvent.click(screen.getByRole('button', { name: 'Olib tashlash' }))
    expect(latest()).toBe('')
    expect(screen.getByText('Rasm yo‘q')).toBeInTheDocument()
    expect(screen.getByLabelText('Rasm yuklash')).toBeInTheDocument()
  })

  it('majburiy rasmni olib tashlab bo‘lmaydi, almashtirsa bo‘ladi', () => {
    show({ type: 'image', required: true }, '/uploads/a.webp')
    expect(screen.queryByRole('button', { name: 'Olib tashlash' })).not.toBeInTheDocument()
    expect(screen.getByLabelText('Boshqa rasm')).toBeInTheDocument()
  })
})

describe('havola', () => {
  it('PDF yuklansa, uning manzili yoziladi', async () => {
    fakeServer({ 'POST /api/uploads': { body: { url: '/uploads/cv.pdf' } } })
    const { latest } = show({ type: 'link', pdf: true }, '')
    await userEvent.upload(
      screen.getByLabelText('PDF yuklash'),
      new File(['%PDF'], 'cv.pdf', { type: 'application/pdf' }),
    )
    await vi.waitFor(() => expect(latest()).toBe('/uploads/cv.pdf'))
    expect(screen.getByLabelText('Maydon')).toHaveValue('/uploads/cv.pdf')
  })

  it('oddiy havolada yuklash tugmasi yo‘q', () => {
    show({ type: 'link' }, '')
    expect(screen.queryByLabelText('PDF yuklash')).not.toBeInTheDocument()
  })
})

it('guruh: ichidagi maydonning xatosi to‘liq manzil bilan topiladi', async () => {
  const fields = [
    { key: 'a', label: 'Birinchi', type: 'text', max: 9 },
    { key: 'b', label: 'Ikkinchi', type: 'text', max: 9 },
  ]
  const { latest } = show({ type: 'group', fields, help: 'Guruh izohi' }, { a: '1', b: '2' }, { 'x.b': 'Xato' })
  expect(screen.getByLabelText(/Ikkinchi/)).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByLabelText('Birinchi')).toHaveAttribute('aria-invalid', 'false')
  await userEvent.type(screen.getByLabelText('Birinchi'), '0')
  expect(latest()).toEqual({ a: '10', b: '2' })
})
