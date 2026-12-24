import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import App from '../App'
import { makeContent } from '../test/content'

beforeEach(() => {
  window.history.replaceState(null, '', '/')
  vi.spyOn(window, 'scrollTo').mockReturnValue()
  Element.prototype.scrollIntoView = vi.fn()
})

it('kartadan ochiladi va hamma ma’lumotni ko‘rsatadi', async () => {
  render(<App content={makeContent()} lang="uz" />)
  await userEvent.click(screen.getByRole('link', { name: 'Klaster' }))
  expect(window.location.pathname).toBe('/metod/klaster')
  expect(document.title).toBe('Klaster, Ali Valiyev')
  const page = within(screen.getByRole('main'))
  expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Klaster')
  for (const text of ['Klaster haqida', 'Markaz', 'Mavzu nomi yoziladi', 'Matematikada', 'Uchburchak klasteri', 'Yaxlit bilim'])
    expect(page.getByText(text)).toBeInTheDocument()
  expect(page.getByText('Munozara')).toBeInTheDocument()
})

it('"Orqaga" metodlar bo‘limiga qaytaradi', async () => {
  render(<App content={makeContent()} lang="en" page="metod/klaster" />)
  await userEvent.click(screen.getByRole('link', { name: 'Back' }))
  expect(window.location.pathname + window.location.hash).toBe('/en#metodlar')
})

it('matni yo‘q metod bosilmaydi, bo‘lim bo‘sh bo‘lsa chiqmaydi', () => {
  const content = makeContent()
  const { container, unmount } = render(<App content={content} lang="uz" />)
  expect(screen.getByText('Munozara').querySelector('a')).toBeNull()
  expect(container.querySelector('.method-own .ic')).not.toBeNull()
  unmount()
  content.methods.items = []
  render(<App content={content} lang="uz" />)
  expect(document.getElementById('metodlar')).toBeNull()
  expect(screen.queryByRole('link', { name: 'Metodlar' })).not.toBeInTheDocument()
})

it('faqat nomi va matni yozilgan metod ham buzilmay chiqadi', () => {
  const content = makeContent()
  content.methods.items = [{ ...content.methods.items[1], details: content.about.text }]
  const { container } = render(<App content={content} lang="uz" page="metod/munozara" />)
  expect(screen.getByText('Haqimda matn')).toBeInTheDocument()
  for (const part of ['.steps', '.demo', '.examples', '.more-subjects']) expect(container.querySelector(part)).toBeNull()
})
