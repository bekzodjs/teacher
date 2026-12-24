import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { makeContent } from '../test/content'
import { demos } from './demos'

beforeEach(() => {
  window.history.replaceState(null, '', '/')
  vi.spyOn(window, 'scrollTo').mockReturnValue()
  Element.prototype.scrollIntoView = vi.fn()
})

/** Uch xil fan: jonli misolli, logoli texnologiya va o‘z rasmi bor fan. */
function contentWithReact() {
  const content = makeContent()
  const [maths] = content.subjects.items
  content.subjects.items.push(
    { ...maths, title: { uz: 'React.js', ru: 'React.js', en: 'React.js' }, art: 'react' },
    { ...maths, title: { uz: 'Kimyo', ru: 'Химия', en: '' }, image: '/uploads/kimyo.webp' },
  )
  return content
}

describe('fan sahifasi', () => {
  it('kartadan ochiladi: manzil, sarlavha va to‘liq ma’lumot almashadi', async () => {
    render(<App content={contentWithReact()} lang="uz" />)
    await userEvent.click(screen.getByRole('link', { name: 'Matematika' }))
    expect(window.location.pathname).toBe('/fan/matematika')
    expect(document.title).toBe('Matematika, Ali Valiyev')
    const page = within(screen.getByRole('main'))
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Matematika')
    for (const text of ['790/800', 'SAT ballim', 'Algebra', 'Tenglamalar', 'Batafsil matn', 'Masala yecha oladi'])
      expect(page.getByText(text)).toBeInTheDocument()
    expect(page.getByRole('img', { name: /y = x²/ })).toBeInTheDocument()
    expect(window.scrollTo).toHaveBeenCalled()
  })

  it('"Orqaga" bosh sahifadagi fanlarga qaytaradi', async () => {
    render(<App content={contentWithReact()} lang="ru" page="fan/react-js" />)
    await userEvent.click(screen.getByRole('link', { name: 'Назад' }))
    expect(window.location.pathname + window.location.hash).toBe('/ru#fanlar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bosh sarlavha (ru)')
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })

  it('menyu fan sahifasidan bosh sahifa bo‘limiga olib boradi', async () => {
    render(<App content={contentWithReact()} lang="uz" page="fan/react-js" />)
    const [link] = within(screen.getByRole('navigation')).getAllByRole('link')
    expect(link).toHaveAttribute('href', '/#haqimda')
    await userEvent.click(link)
    expect(window.location.hash).toBe('#haqimda')
  })

  it('til almashsa, shu fan sahifasida qoladi', async () => {
    render(<App content={contentWithReact()} lang="uz" page="fan/matematika" />)
    await userEvent.click(screen.getByRole('link', { name: 'EN' }))
    expect(window.location.pathname).toBe('/en/fan/matematika')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Matematika (en)')
  })

  it('texnologiyada o‘z logosi, boshqa fanlar ro‘yxatida o‘zi yo‘q', () => {
    const { container } = render(<App content={contentWithReact()} lang="uz" page="fan/react-js" />)
    expect(container.querySelector('.name .logo-react img')).not.toBeNull()
    const others = within(container.querySelector<HTMLElement>('.more-subjects')!)
    expect(others.getByRole('link', { name: 'Matematika' })).toBeInTheDocument()
    expect(others.queryByText('React.js')).not.toBeInTheDocument()
  })

  it('o‘z rasmi bor fanga boshqa fanning misoli tushmaydi', () => {
    const { container } = render(<App content={contentWithReact()} lang="uz" page="fan/kimyo" />)
    expect(container.querySelector('.picture img')).toHaveAttribute('src', '/uploads/kimyo.webp')
    expect(container.querySelector('.demo')).toBeNull()
  })

  it('manzildagi fan topilmasa, bosh sahifa chiqadi', () => {
    render(<App content={contentWithReact()} lang="uz" page="fan/fizika" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bosh sarlavha')
  })
})

it('har texnologiya va fanning jonli misoli bor', () => {
  expect(Object.keys(demos)).toHaveLength(19)
})
