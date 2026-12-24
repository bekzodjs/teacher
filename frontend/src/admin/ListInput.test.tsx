import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import type { FieldErrors } from '../api'
import { ListInput } from './ListInput'
import type { FieldOf } from './schema'

const field: FieldOf<'list'> = {
  key: 'items',
  label: 'Fanlar',
  type: 'list',
  itemName: 'fan',
  max: 4,
  help: 'Ro‘yxat izohi',
  fields: [{ key: 'nom', label: 'Nomi', type: 'text', max: 40 }],
}

function show(names: string[], errors: FieldErrors = {}) {
  let latest: unknown = names.map((nom) => ({ nom }))
  function Form() {
    const [value, setValue] = useState(latest)
    return (
      <ListInput
        field={field}
        value={value}
        onChange={(next) => {
          latest = next
          setValue(next)
        }}
        path="items"
        errors={errors}
        token="sir"
      />
    )
  }
  render(<Form />)
  return () => (latest as { nom: string }[]).map(({ nom }) => nom)
}
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))

describe('ro‘yxat', () => {
  it('elementlar yopiq turadi, bosilsa ochiladi va yopiladi', async () => {
    show(['Matematika', 'Fizika'])
    expect(screen.getByText('2 ta')).toBeInTheDocument()
    expect(screen.queryByLabelText('Nomi')).not.toBeInTheDocument()
    await click('Fizika')
    expect(screen.getByLabelText('Nomi')).toHaveValue('Fizika')
    await click('Fizika')
    expect(screen.queryByLabelText('Nomi')).not.toBeInTheDocument()
  })

  it('faqat ochilgan element o‘zgaradi', async () => {
    const names = show(['Matematika', 'Fizika'])
    await click('Fizika')
    await userEvent.type(screen.getByLabelText('Nomi'), '!')
    expect(names()).toEqual(['Matematika', 'Fizika!'])
  })

  it('yangisi oxiriga qo‘shiladi va darrov ochiq turadi', async () => {
    const names = show(['Matematika'])
    await click('Yangi fan qo‘shish')
    expect(names()).toEqual(['Matematika', ''])
    expect(screen.getByRole('button', { name: 'Yangi fan' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByLabelText('Nomi')).toHaveValue('')
  })

  it('chegaraga yetsa, qo‘shish tugmasi yo‘qoladi', () => {
    show(['a', 'b', 'c', 'd'])
    expect(screen.queryByRole('button', { name: 'Yangi fan qo‘shish' })).not.toBeInTheDocument()
  })
})

describe('tartib', () => {
  it('tepaga va pastga suradi, chetdagilarda tugma o‘chiq', async () => {
    const names = show(['a', 'b', 'c'])
    expect(screen.getByRole('button', { name: 'Yuqoriga: a' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Pastga: c' })).toBeDisabled()
    await click('Pastga: a')
    expect(names()).toEqual(['b', 'a', 'c'])
    await click('Yuqoriga: c')
    expect(names()).toEqual(['b', 'c', 'a'])
  })

  it('ochiq element surilsa ham, qo‘shnisi surilsa ham o‘zi ochiq qoladi', async () => {
    show(['a', 'b', 'c'])
    await click('b')
    await click('Pastga: b')
    expect(screen.getByLabelText('Nomi')).toHaveValue('b')
    await click('Pastga: c')
    expect(screen.getByLabelText('Nomi')).toHaveValue('b')
  })
})

describe('o‘chirish', () => {
  it('avval so‘raydi, "Yo‘q" desa qoladi', async () => {
    const names = show(['a', 'b'])
    await click('O‘chirish: a')
    expect(screen.getByText('Shu fan o‘chirilsinmi?')).toBeInTheDocument()
    await click('Yo‘q')
    expect(names()).toEqual(['a', 'b'])
    expect(screen.queryByText('Shu fan o‘chirilsinmi?')).not.toBeInTheDocument()
  })

  it('tasdiqlansa, aynan o‘sha element o‘chadi', async () => {
    const names = show(['a', 'b', 'c'])
    await click('O‘chirish: b')
    await click('Ha, o‘chirish')
    expect(names()).toEqual(['a', 'c'])
  })

  it('savol turganda tartib o‘zgarsa, savol yopiladi: boshqasi o‘chib ketmaydi', async () => {
    show(['a', 'b'])
    await click('O‘chirish: a')
    await click('Pastga: a')
    expect(screen.queryByRole('button', { name: 'Ha, o‘chirish' })).not.toBeInTheDocument()
  })
})

it('xatosi bor element o‘zi ochiladi, 1-elementning xatosi 10-elementnikiga aralashmaydi', () => {
  show(['a', 'b'], { 'items.1.nom': 'Bu maydonni to‘ldiring', 'items.10.nom': 'Boshqa', items: 'Ko‘p' })
  const [first, second] = screen.getAllByRole('listitem')
  expect(first).not.toHaveClass('wrong')
  expect(second).toHaveClass('wrong')
  expect(within(second).getByText('Bu maydonni to‘ldiring')).toBeInTheDocument()
  expect(screen.getByText('Ko‘p')).toBeInTheDocument()
})
