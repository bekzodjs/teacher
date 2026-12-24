import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { ApiError } from '../api'
import { fakeServer } from '../test/server'
import { Backups } from './Backups'

const status = (count: number, lastAt: string | null = null) => ({ body: { folder: 'D:\\nusxa', count, lastAt } })
const button = () => screen.getByRole('button')

it('holatni ko‘rsatadi va yangi nusxa oladi', async () => {
  fakeServer({ 'GET /api/backups': status(0), 'POST /api/backups': status(1, '2026-12-23T09:00:00.000Z') })
  render(<Backups token="sir" onError={vi.fn()} />)
  expect(await screen.findByText('Hali yo‘q')).toBeInTheDocument()
  expect(screen.getByText('D:\\nusxa')).toBeInTheDocument()
  await userEvent.click(button())
  expect(await screen.findByText('Nusxa olindi')).toBeInTheDocument()
  expect(screen.queryByText('Hali yo‘q')).not.toBeInTheDocument()
})

it('nusxa olinayotganda tugma yopiq turadi', async () => {
  let answer = () => {}
  fakeServer({
    'GET /api/backups': status(0),
    'POST /api/backups': () => new Promise((resolve) => (answer = () => resolve(status(1)))),
  })
  render(<Backups token="sir" onError={vi.fn()} />)
  await userEvent.click(button())
  expect(button()).toBeDisabled()
  answer()
  await vi.waitFor(() => expect(button()).toBeEnabled())
})

it('xato bo‘lsa, "olindi" demaydi', async () => {
  fakeServer({ 'GET /api/backups': { status: 500 }, 'POST /api/backups': { status: 429 } })
  const onError = vi.fn()
  render(<Backups token="sir" onError={onError} />)
  await vi.waitFor(() => expect(onError).toHaveBeenCalledWith(new ApiError(500)))
  await userEvent.click(button())
  await vi.waitFor(() => expect(onError).toHaveBeenLastCalledWith(new ApiError(429)))
  expect(screen.queryByText('Nusxa olindi')).not.toBeInTheDocument()
  expect(button()).toBeEnabled()
})
