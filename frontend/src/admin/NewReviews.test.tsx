import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { ApiError, type PendingReview } from '../api'
import { fakeServer } from '../test/server'
import { NewReviews } from './NewReviews'

const review = (id: number): PendingReview => ({
  id,
  name: `O‘quvchi ${id}`,
  start: 'Noldan',
  result: 'Sertifikat',
  text: 'Yaxshi',
  contact: '@men',
  createdAt: '2026-12-24T09:00:00.000Z',
})

function show(reviews: PendingReview[], { siteUrl = '', blocked = false } = {}) {
  const calls = { onChange: vi.fn(), onApproved: vi.fn(), onError: vi.fn() }
  render(<NewReviews token="sir" reviews={reviews} siteUrl={siteUrl} blocked={blocked} {...calls} />)
  return calls
}
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))

it('o‘quvchiga yuboriladigan havolani ko‘rsatadi va nusxalaydi', async () => {
  const user = userEvent.setup()
  show([], { siteUrl: 'https://ali.uz/' })
  expect(screen.getByRole('textbox')).toHaveValue('https://ali.uz/fikr')
  expect(screen.getByText('Hozir yangi fikr yo‘q.')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Nusxalash' }))
  expect(await screen.findByRole('button', { name: 'Nusxalandi' })).toBeInTheDocument()
  expect(await navigator.clipboard.readText()).toBe('https://ali.uz/fikr')
})

it('sayt manzili yozilmagan bo‘lsa, hozir ochilganini oladi', () => {
  show([])
  expect(screen.getByRole('textbox')).toHaveValue(`${window.location.origin}/fikr`)
})

it('tasdiqlangan fikr ro‘yxatdan chiqadi, bo‘limning yangi holati uzatiladi', async () => {
  const section = { items: [{ name: 'O‘quvchi 1' }] }
  fakeServer({ 'POST /api/reviews/1/approve': { body: section } })
  const { onApproved, onChange } = show([review(1)])
  await click('Saytga chiqarish')
  expect(onApproved).toHaveBeenCalledWith(section)
  expect(onChange.mock.lastCall?.[0]([review(1), review(2)])).toEqual([review(2)])
})

it('bo‘limda saqlanmagan o‘zgarish bo‘lsa, tasdiqlatmaydi', () => {
  show([review(1)], { blocked: true })
  expect(screen.getByRole('button', { name: 'Saytga chiqarish' })).toBeDisabled()
  expect(screen.getByRole('alert')).toHaveTextContent('Avval uni saqlang')
})

it('o‘chirishdan oldin so‘raydi, xatoni yuqoriga uzatadi', async () => {
  const server = fakeServer({ 'DELETE /api/reviews/1': { status: 500 } })
  const { onChange, onError } = show([review(1)])
  await click('O‘chirish')
  await click('Yo‘q')
  expect(server.requests()).toEqual([])
  await click('O‘chirish')
  await click('Ha, butunlay o‘chirish')
  expect(onError).toHaveBeenCalledWith(expect.any(ApiError))
  expect(onChange).not.toHaveBeenCalled()
})
