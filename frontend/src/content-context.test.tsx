import { render, renderHook, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Content } from './content'
import { ContentProvider, useContent } from './content-context'
import { LanguageProvider } from './i18n'
import { makeContent } from './test/content'
import { fakeServer } from './test/server'

function Page() {
  return <p id="aloqa">{useContent().person.name}</p>
}
const open = (initial: Content | null) =>
  render(
    <LanguageProvider initial="uz">
      <ContentProvider initial={initial}>
        <Page />
      </ContentProvider>
    </LanguageProvider>,
  )

describe('ContentProvider', () => {
  it('ma’lumot sahifa bilan kelgan bo‘lsa, serverdan so‘ramaydi', () => {
    const server = fakeServer({})
    open(makeContent())
    expect(screen.getByText('Ali Valiyev')).toBeInTheDocument()
    expect(document.title).toBe('Ali Valiyev, o‘qituvchi')
    expect(server.requests()).toEqual([])
  })

  it('rejalarsiz kelgan bo‘lsa, ularni orqa fonda oladi', async () => {
    const light = makeContent()
    for (const item of light.subjects.items) delete item.plan
    const server = fakeServer({ 'GET /api/content': { body: { ...makeContent(), person: { ...light.person, name: 'To‘liq' } } } })
    open(light)
    expect(screen.getByText('Ali Valiyev')).toBeInTheDocument()
    expect(await screen.findByText('To‘liq')).toBeInTheDocument()
    expect(server.requests()).toHaveLength(1)
  })

  it('rejalar olinmasa ham sahifa ishlayveradi', async () => {
    const light = makeContent()
    delete light.subjects.items[0].plan
    const server = fakeServer({ 'GET /api/content': { status: 500 } })
    open(light)
    await waitFor(() => expect(server.requests()).toHaveLength(1))
    expect(screen.getByText('Ali Valiyev')).toBeInTheDocument()
  })

  it('kelmagan bo‘lsa, o‘zi yuklaydi', async () => {
    fakeServer({ 'GET /api/content': { body: makeContent() } })
    const { container } = open(null)
    expect(container.querySelector('[aria-busy]')).toBeInTheDocument()
    expect(await screen.findByText('Ali Valiyev')).toBeInTheDocument()
  })

  it('yuklanmasa, xabar beradi va qayta urinsa bo‘ladi', async () => {
    const { answers } = fakeServer({ 'GET /api/content': { status: 500 } })
    open(null)
    expect(await screen.findByText(/Sahifa yuklanmadi/)).toBeInTheDocument()
    answers['GET /api/content'] = { body: makeContent() }
    await userEvent.click(screen.getByRole('button', { name: 'Qayta urinish' }))
    expect(await screen.findByText('Ali Valiyev')).toBeInTheDocument()
  })

  it('server endi yonayotgan bo‘lsa, tugma bosilmasa ham o‘zi ochiladi', async () => {
    const { answers } = fakeServer({ 'GET /api/content': { status: 500 } })
    open(null)
    await screen.findByText(/Sahifa yuklanmadi/)
    answers['GET /api/content'] = { body: makeContent() }
    expect(await screen.findByText('Ali Valiyev', {}, { timeout: 4000 })).toBeInTheDocument()
  })

  it('javob kelguncha sahifa yopilsa, hech narsa buzilmaydi', async () => {
    const errors = vi.spyOn(console, 'error').mockReturnValue()
    let answer = () => {}
    fakeServer({
      'GET /api/content': () => new Promise((resolve) => (answer = () => resolve({ body: makeContent() }))),
    })
    const { unmount } = open(null)
    unmount()
    answer()
    await Promise.resolve()
    expect(errors).not.toHaveBeenCalled()
  })

  it('#aloqa bilan ochilsa, o‘sha joyga o‘tadi', async () => {
    window.history.replaceState(null, '', '/#aloqa')
    open(makeContent())
    await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalledOnce())
  })
})

it('useContent providersiz ishlatilsa, tushunarli xato beradi', () => {
  vi.spyOn(console, 'error').mockReturnValue()
  expect(() => renderHook(useContent)).toThrow('ContentProvider ichida')
})
