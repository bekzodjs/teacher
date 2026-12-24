import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api'
import { fakeServer } from '../test/server'
import type { Section, Values } from './schema'
import { SectionEditor } from './SectionEditor'

const section: Section = {
  key: 'hero',
  label: 'Bosh qism',
  fields: [
    { key: 'nom', label: 'Nomi', type: 'text', max: 40 },
    { key: 'izoh', label: 'Izoh', type: 'text', max: 40 },
  ],
}
const PUT = 'PUT /api/content/hero'
const VERSIONS = 'GET /api/content/hero/versions'

function show() {
  const onError = vi.fn()
  function Form() {
    const [saved, setSaved] = useState<Values>({ nom: 'Eski', izoh: '' })
    const [draft, setDraft] = useState<Values>()
    return (
      <SectionEditor
        section={section}
        token="sir"
        saved={saved}
        draft={draft}
        onDraft={setDraft}
        onSaved={(values) => {
          setSaved(values)
          setDraft(undefined)
        }}
        onError={onError}
      />
    )
  }
  render(<Form />)
  return onError
}
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))
const status = () => screen.getByRole('status')
const name = () => screen.getByLabelText(/Nomi/)

describe('saqlash', () => {
  it('o‘zgarish bo‘lmasa, saqlash tugmasi yopiq', () => {
    show()
    expect(status()).toHaveTextContent('O‘zgarish yo‘q')
    expect(screen.getByRole('button', { name: 'Saqlash' })).toBeDisabled()
  })

  it('o‘zgarishni yuboradi va server tozalagan qiymatni ko‘rsatadi', async () => {
    const server = fakeServer({ [PUT]: { body: { nom: 'Eski yangi', izoh: '' } } })
    show()
    await userEvent.type(name(), ' yangi ')
    expect(status()).toHaveTextContent('Saqlanmagan o‘zgarish bor')
    await click('Saqlash')
    expect(await screen.findByText('Saqlandi, saytda ko‘rinadi')).toBeInTheDocument()
    expect(JSON.parse(server.sent(PUT)!.body as string)).toEqual({ nom: 'Eski yangi ', izoh: '' })
    expect(name()).toHaveValue('Eski yangi')
  })

  it('bekor qilinsa, saqlangan qiymat qaytadi', async () => {
    show()
    await userEvent.type(name(), '!')
    await click('Bekor qilish')
    expect(name()).toHaveValue('Eski')
    expect(status()).toHaveTextContent('O‘zgarish yo‘q')
  })

  it('saqlanayotganda maydonlar yopiq turadi', async () => {
    let answer = () => {}
    fakeServer({ [PUT]: () => new Promise((resolve) => (answer = () => resolve({ body: { nom: 'A', izoh: '' } }))) })
    show()
    await userEvent.type(name(), '!')
    await click('Saqlash')
    expect(name()).toBeDisabled()
    answer()
    await waitFor(() => expect(name()).toBeEnabled())
  })

  it('xato maydonni ko‘rsatadi, yozilgan matn yo‘qolmaydi, tuzatilsa xato ketadi', async () => {
    fakeServer({ [PUT]: { status: 400, body: { errors: { nom: 'Juda uzun' } } } })
    const onError = show()
    await userEvent.type(name(), '!')
    await click('Saqlash')
    expect(await screen.findByText('Juda uzun')).toBeInTheDocument()
    expect(status()).toHaveTextContent('Saqlanmadi: 1 ta maydonni to‘g‘rilang')
    expect(name()).toHaveValue('Eski!')
    await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled())
    expect(onError).not.toHaveBeenCalled()
    await userEvent.type(name(), '{Backspace}')
    expect(screen.queryByText('Juda uzun')).not.toBeInTheDocument()
  })

  it('server ishlamasa, qoralama qoladi va xato yuqoriga uzatiladi', async () => {
    fakeServer({ [PUT]: { status: 500 } })
    const onError = show()
    await userEvent.type(name(), '!')
    await click('Saqlash')
    await waitFor(() => expect(onError).toHaveBeenCalledWith(new ApiError(500)))
    expect(name()).toHaveValue('Eski!')
    expect(screen.getByRole('button', { name: 'Saqlash' })).toBeEnabled()
  })
})

describe('avvalgi holatlar', () => {
  const versions = [
    { id: 2, data: { nom: 'Eski', izoh: 'bor' }, replacedAt: '2026-12-23T09:00:00.000Z' },
    { id: 1, data: { nom: 'Birinchi', izoh: 'bor' }, replacedAt: '2026-12-22T09:00:00.000Z' },
  ]

  it('har saqlashda qaysi maydon o‘zgarganini aytadi', async () => {
    fakeServer({ [VERSIONS]: { body: versions } })
    show()
    await click('Avvalgi holatlar')
    const [latest, first] = await screen.findAllByRole('listitem')
    expect(latest).toHaveTextContent('O‘sha safar o‘zgargan: Izoh')
    expect(first).toHaveTextContent('O‘sha safar o‘zgargan: Nomi')
  })

  it('tasdiqlansa qaytaradi va oynani yopadi', async () => {
    fakeServer({
      [VERSIONS]: { body: versions },
      'POST /api/content/hero/versions/1/restore': { body: versions[1].data },
    })
    show()
    await click('Avvalgi holatlar')
    const [, first] = await screen.findAllByRole('listitem')
    await userEvent.click(within(first).getByRole('button', { name: 'Qaytarish' }))
    await click('Yo‘q')
    expect(name()).toHaveValue('Eski')
    await userEvent.click(within(first).getByRole('button', { name: 'Qaytarish' }))
    await click('Ha, saytga qaytarish')
    await waitFor(() => expect(name()).toHaveValue('Birinchi'))
    expect(status()).toHaveTextContent('Avvalgi holat qaytarildi')
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('saqlanmagan o‘zgarish turganda qaytarib bo‘lmaydi', async () => {
    fakeServer({})
    show()
    await userEvent.type(name(), '!')
    await click('Avvalgi holatlar')
    expect(screen.getByText(/Avval o‘zgarishni saqlang/)).toBeInTheDocument()
  })

  it('tarix bo‘sh bo‘lsa, shuni aytadi', async () => {
    fakeServer({ [VERSIONS]: { body: [] } })
    show()
    await click('Avvalgi holatlar')
    expect(await screen.findByText(/Hali avvalgi holat yo‘q/)).toBeInTheDocument()
  })

  it('yuklash ham, qaytarish ham xato bersa, aytadi', async () => {
    const { answers } = fakeServer({ [VERSIONS]: { status: 429 } })
    const onError = show()
    await click('Avvalgi holatlar')
    await waitFor(() => expect(onError).toHaveBeenCalledWith(new ApiError(429)))
    await click('Avvalgi holatlar')
    answers[VERSIONS] = { body: versions }
    answers['POST /api/content/hero/versions/2/restore'] = { status: 500 }
    await click('Avvalgi holatlar')
    const [latest] = await screen.findAllByRole('listitem')
    await userEvent.click(within(latest).getByRole('button', { name: 'Qaytarish' }))
    await click('Ha, saytga qaytarish')
    await waitFor(() => expect(onError).toHaveBeenLastCalledWith(new ApiError(500)))
    expect(screen.getByRole('button', { name: 'Ha, saytga qaytarish' })).toBeEnabled()
  })
})
