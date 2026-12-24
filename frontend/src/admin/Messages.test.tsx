import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { ApiError, type Message } from '../api'
import { fakeServer } from '../test/server'
import { Messages } from './Messages'

const message = (id: number, changes: Partial<Message> = {}): Message => ({
  id,
  name: `Mehmon ${id}`,
  organization: '110-maktab',
  contact: '@mehmon',
  subject: 'Ishga taklif',
  text: 'Salom',
  isRead: false,
  createdAt: '2026-12-23T09:00:00.000Z',
  ...changes,
})

function show(messages: Message[]) {
  const onChange = vi.fn()
  const onError = vi.fn()
  render(<Messages token="sir" messages={messages} onChange={onChange} onError={onError} />)
  return { onChange, onError }
}
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))

it('xabar yo‘q bo‘lsa, shuni aytadi', () => {
  show([])
  expect(screen.getByText(/Hali xabar yo‘q/)).toBeInTheDocument()
})

it('tashkilot yozilmagan bo‘lsa, ortiqcha vergul chiqmaydi', () => {
  show([message(1), message(2, { organization: '' })])
  expect(screen.getByText('110-maktab, @mehmon')).toBeInTheDocument()
  expect(screen.getByText('@mehmon')).toBeInTheDocument()
})

it('o‘qildi deb belgilaydi, boshqa xabarlarga tegmaydi', async () => {
  const read = message(2, { isRead: true })
  fakeServer({ 'PATCH /api/messages/1': { body: message(1, { isRead: true }) } })
  const { onChange } = show([message(1), read])
  await click('O‘qildi deb belgilash')
  expect(onChange.mock.lastCall?.[0]([message(1), read])).toEqual([message(1, { isRead: true }), read])
})

it('o‘qilganini yana o‘qilmagan qilsa bo‘ladi', async () => {
  const server = fakeServer({ 'PATCH /api/messages/1': { body: message(1) } })
  show([message(1, { isRead: true })])
  await click('O‘qilmagan deb belgilash')
  expect(server.sent('PATCH /api/messages/1')!.body).toBe('{"isRead":false}')
})

it('tasdiqlamasdan o‘chirmaydi', async () => {
  const server = fakeServer({ 'DELETE /api/messages/1': { status: 204 } })
  const { onChange } = show([message(1)])
  await click('O‘chirish')
  await click('Yo‘q')
  expect(server.requests()).toEqual([])
  await click('O‘chirish')
  await click('Ha, butunlay o‘chirish')
  expect(onChange.mock.lastCall?.[0]([message(1)])).toEqual([])
})

it('server xato qaytarsa, ro‘yxat o‘zgarmaydi', async () => {
  fakeServer({ 'DELETE /api/messages/1': { status: 500 }, 'PATCH /api/messages/1': { status: 401 } })
  const { onChange, onError } = show([message(1)])
  await click('O‘qildi deb belgilash')
  expect(onError).toHaveBeenLastCalledWith(new ApiError(401))
  await click('O‘chirish')
  await click('Ha, butunlay o‘chirish')
  expect(onError).toHaveBeenLastCalledWith(new ApiError(500))
  expect(onChange).not.toHaveBeenCalled()
})
