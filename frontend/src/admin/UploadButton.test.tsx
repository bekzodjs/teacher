import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { fakeServer } from '../test/server'
import { prepareImage } from './prepare-image'
import { UploadButton } from './UploadButton'

vi.mock('./prepare-image')

const POST = 'POST /api/uploads'
const picture = new File(['katta'], 'a.png', { type: 'image/png' })
const pdf = new File(['%PDF'], 'cv.pdf', { type: 'application/pdf' })

beforeEach(() => {
  vi.mocked(prepareImage).mockResolvedValue(new Blob(['kichik'], { type: 'image/webp' }))
})

function show(kind: 'image' | 'pdf') {
  const onUploaded = vi.fn()
  render(<UploadButton kind={kind} label="Yuklash" token="sir" onUploaded={onUploaded} />)
  return onUploaded
}

it('rasmni avval kichraytiradi, keyin yuboradi', async () => {
  const server = fakeServer({ [POST]: { body: { url: '/uploads/a.webp' } } })
  const onUploaded = show('image')
  await userEvent.upload(screen.getByLabelText('Yuklash'), picture)
  await vi.waitFor(() => expect(onUploaded).toHaveBeenCalledWith('/uploads/a.webp'))
  expect(prepareImage).toHaveBeenCalledWith(picture)
  expect(((server.sent(POST)!.body as FormData).get('file') as File).type).toBe('image/webp')
})

it('PDF ni o‘zgartirmasdan yuboradi', async () => {
  const server = fakeServer({ [POST]: { body: { url: '/uploads/a.pdf' } } })
  const onUploaded = show('pdf')
  await userEvent.upload(screen.getByLabelText('Yuklash'), pdf)
  await vi.waitFor(() => expect(onUploaded).toHaveBeenCalledWith('/uploads/a.pdf'))
  expect(prepareImage).not.toHaveBeenCalled()
  expect(((server.sent(POST)!.body as FormData).get('file') as File).name).toBe('cv.pdf')
})

it('yuklanayotganda ikkinchi fayl tanlab bo‘lmaydi', async () => {
  let answer = () => {}
  fakeServer({ [POST]: () => new Promise((resolve) => (answer = () => resolve({ body: { url: '/a' } }))) })
  show('pdf')
  await userEvent.upload(screen.getByLabelText('Yuklash'), pdf)
  expect(screen.getByLabelText('Yuklanyapti…')).toBeDisabled()
  answer()
  expect(await screen.findByLabelText('Yuklash')).toBeEnabled()
})

it.each([
  ['pdf', 413, 'Fayl 10 MB dan katta'],
  ['pdf', 400, 'PDF fayl tanlang'],
  ['image', 400, 'JPG, PNG yoki WebP tanlang'],
  ['pdf', 401, 'Kirish vaqti tugagan'],
  ['pdf', 500, 'Birozdan keyin qayta'],
] as const)('%s, server %d qaytarsa: "%s"', async (kind, status, text) => {
  fakeServer({ [POST]: { status } })
  const onUploaded = show(kind)
  await userEvent.upload(screen.getByLabelText('Yuklash'), kind === 'pdf' ? pdf : picture)
  expect(await screen.findByRole('alert')).toHaveTextContent(text)
  expect(onUploaded).not.toHaveBeenCalled()
})

it('rasm ochilmasa va internet uzilsa, xabarlar har xil', async () => {
  vi.mocked(prepareImage).mockRejectedValue(new Error('buzuq'))
  const { unmount } = render(<UploadButton kind="image" label="Rasm" token="sir" onUploaded={vi.fn()} />)
  await userEvent.upload(screen.getByLabelText('Rasm'), picture)
  expect(await screen.findByRole('alert')).toHaveTextContent('Bu rasmni ochib bo‘lmadi')
  unmount()
  vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')))
  show('pdf')
  await userEvent.upload(screen.getByLabelText('Yuklash'), pdf)
  expect(await screen.findByRole('alert')).toHaveTextContent('Internetni tekshirib')
})

it('yuklanayotganda sahifa o‘zgarsa, natija oxirgi holatga yoziladi', async () => {
  let answer = () => {}
  fakeServer({ [POST]: () => new Promise((resolve) => (answer = () => resolve({ body: { url: '/a' } }))) })
  const [before, after] = [vi.fn(), vi.fn()]
  const { rerender } = render(<UploadButton kind="pdf" label="Yuklash" token="sir" onUploaded={before} />)
  await userEvent.upload(screen.getByLabelText('Yuklash'), pdf)
  rerender(<UploadButton kind="pdf" label="Yuklash" token="sir" onUploaded={after} />)
  answer()
  await vi.waitFor(() => expect(after).toHaveBeenCalledWith('/a'))
  expect(before).not.toHaveBeenCalled()
})
