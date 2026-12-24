import { act, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { render } from './entry-server'
import { makeContent } from './test/content'
import { fakeServer } from './test/server'

beforeEach(() => vi.resetModules())
afterEach(() => {
  document.body.innerHTML = ''
})

/** Sahifani brauzer kabi ochadi: avval HTML, keyin main.tsx. */
async function open(path: string, body = '<div id="root"></div>') {
  window.history.replaceState(null, '', path)
  document.body.innerHTML = body
  await act(() => import('./main'))
}

it('serverdan kelgan HTML ni qayta chizmaydi, jonlantiradi', async () => {
  const errors = vi.spyOn(console, 'error').mockReturnValue()
  const server = fakeServer({ 'GET /api/content': { body: makeContent() } })
  const { body } = render({ content: makeContent(), lang: 'ru', origin: 'https://ali.uz' })!
  window.history.replaceState(null, '', '/ru')
  document.body.innerHTML = body
  const heading = document.querySelector('h1')
  await act(() => import('./main'))
  expect(screen.getByRole('heading', { level: 1 })).toBe(heading)
  expect(heading).toHaveTextContent('Bosh sarlavha (ru)')
  // Faqat rejalar orqa fonda olinadi, sahifa ularni kutmaydi.
  expect([...new Set(server.requests())]).toEqual(['GET /api/content'])
  // Server va brauzer har xil chizsa, React shu yerga yozadi.
  expect(errors).not.toHaveBeenCalled()
})

it('tayyor HTML bo‘lmasa, ma’lumotni serverdan olib chizadi', async () => {
  fakeServer({ 'GET /api/content': { body: makeContent() } })
  await open('/en')
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Bosh sarlavha (en)')
})

it.each(['/admin', '/admin/'])('%s manzilida admin panel ochiladi', async (path) => {
  fakeServer({ 'GET /api/auth': { body: { ready: true, canSetUp: false } } })
  await open(path)
  expect(await screen.findByLabelText('Login')).toBeInTheDocument()
})
