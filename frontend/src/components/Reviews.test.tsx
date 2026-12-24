import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import App from '../App'
import type { Review } from '../content'
import { empty, makeContent, text } from '../test/content'
import { fakeServer } from '../test/server'

const review = (name: string, changes: Partial<Review> = {}): Review => ({
  name,
  about: text('Talaba'),
  start: text('Noldan'),
  result: text('Sertifikat'),
  text: text(`${name} fikri`),
  image: '',
  ...changes,
})

function openHome(items: Review[]) {
  const content = makeContent()
  content.reviews.items = items
  return render(<App content={content} lang="uz" />).container
}
const menuLink = () => screen.queryByRole('link', { name: 'Fikrlar' })

it('fikr yo‘q bo‘lsa, bo‘lim ham, menyudagi bandi ham chiqmaydi', () => {
  const page = openHome([])
  expect(page.querySelector('#fikrlar')).toBeNull()
  expect(menuLink()).toBeNull()
})

it('ism, boshlanish, natija va matnni ko‘rsatadi', () => {
  const page = openHome([review('Aziza')])
  expect(menuLink()).toHaveAttribute('href', '#fikrlar')
  const section = within(page.querySelector<HTMLElement>('#fikrlar')!)
  for (const words of ['Aziza', 'Talaba', 'Noldan', 'Sertifikat', 'Aziza fikri', 'A'])
    expect(section.getByText(words)).toBeInTheDocument()
})

it('boshlanish va natija yozilmasa, chizma chiqmaydi, rasm bo‘lsa, harf o‘rnida turadi', () => {
  const page = openHome([review('Aziza', { start: empty, result: empty, image: '/uploads/a.webp' })])
  expect(page.querySelector('#fikrlar .climb')).toBeNull()
  expect(page.querySelector('#fikrlar .initial')).toBeNull()
  expect(page.querySelector('#fikrlar img')).toHaveAttribute('src', '/uploads/a.webp')
})

it('yettitadan keyingi fikrlar tugma bilan ochiladi', async () => {
  const page = openHome(Array.from({ length: 9 }, (_, index) => review(`Ism ${index}`)))
  expect(page.querySelectorAll('#fikrlar li')).toHaveLength(7)
  await userEvent.click(screen.getByRole('button', { name: /Hamma fikrlarni ko‘rish/ }))
  expect(page.querySelectorAll('#fikrlar li')).toHaveLength(9)
  expect(screen.queryByRole('button', { name: /Hamma fikrlarni/ })).toBeNull()
})

const openForm = () => render(<App content={makeContent()} lang="uz" page="fikr" />)
async function fill() {
  await userEvent.type(screen.getByLabelText('Ism'), 'Aziza')
  await userEvent.type(screen.getByLabelText('Boshida qanday edingiz?'), 'Noldan')
  await userEvent.type(screen.getByLabelText('Fikringiz'), 'Zo‘r')
  await userEvent.click(screen.getByRole('checkbox'))
  await userEvent.click(screen.getByRole('button', { name: 'Fikrni yuborish' }))
}

it('fikr yozish sahifasi: yuboradi va rahmat aytadi', async () => {
  vi.spyOn(window, 'scrollTo').mockReturnValue()
  const server = fakeServer({ 'POST /api/reviews': { body: { ok: true } } })
  openForm()
  expect(document.title).toBe('Fikringizni yozing, Ali Valiyev')
  await fill()
  expect(await screen.findByRole('status')).toHaveTextContent('Rahmat')
  expect(JSON.parse(String(server.sent('POST /api/reviews')?.body))).toEqual({
    name: 'Aziza',
    start: 'Noldan',
    result: '',
    text: 'Zo‘r',
    contact: '',
    agreed: true,
    website: '',
  })
})

it.each([
  [500, 'Fikr yuborilmadi'],
  [429, 'juda ko‘p fikr'],
])('fikr yozish sahifasi: %d xatosida yozilgani joyida qoladi', async (code, message) => {
  fakeServer({ 'POST /api/reviews': { status: code } })
  openForm()
  await fill()
  expect(await screen.findByRole('alert')).toHaveTextContent(message)
  expect(screen.getByLabelText('Fikringiz')).toHaveValue('Zo‘r')
})
