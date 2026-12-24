import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import page from '../index.html?raw'
import { ThemeSwitch } from './components/ThemeSwitch'
import colors from './styles/colors.css?raw'
import { renderSite } from './test/render'
import { currentTheme, setTheme, THEME_KEY } from './theme'

const root = document.documentElement
const button = () => screen.getByRole('switch', { name: 'Tungi rejim' })

beforeEach(() => {
  localStorage.clear()
  delete root.dataset.theme
})
afterEach(() => {
  vi.restoreAllMocks()
  Reflect.deleteProperty(document, 'startViewTransition')
})

describe('rejim tugmasi', () => {
  it('butun sahifani tungi rejimga o‘tkazadi, tanlovni eslab qoladi va qaytaradi', async () => {
    renderSite(<ThemeSwitch />)
    expect(button()).not.toBeChecked()
    await userEvent.click(button())
    expect(button()).toBeChecked()
    expect(root.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_KEY)).toBe('dark')
    await userEvent.click(button())
    expect(button()).not.toBeChecked()
    expect(root.dataset.theme).toBeUndefined()
    expect(localStorage.getItem(THEME_KEY)).toBe('light')
  })

  it('boshqa oynada almashtirilsa, shu yerda ham almashadi', () => {
    renderSite(<ThemeSwitch />)
    const other = (key: string, newValue: string | null) =>
      act(() => void window.dispatchEvent(new StorageEvent('storage', { key, newValue })))
    other('boshqa', 'dark')
    expect(button()).not.toBeChecked()
    other(THEME_KEY, 'dark')
    expect(button()).toBeChecked()
    other(THEME_KEY, null)
    expect(button()).not.toBeChecked()
  })

  it('nomi sahifa tilida', () => {
    renderSite(<ThemeSwitch />, undefined, 'ru')
    expect(screen.getByRole('switch', { name: 'Тёмная тема' })).toBeInTheDocument()
  })
})

describe('setTheme', () => {
  it('brauzer xotirani taqiqlasa ham rejim almashadi', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('taqiqlangan')
    })
    setTheme('dark')
    expect(currentTheme()).toBe('dark')
  })

  it('brauzer bilsa, ranglar yumshoq almashadi', () => {
    const start = vi.fn((change: () => void) => change())
    Object.assign(document, { startViewTransition: start })
    setTheme('dark')
    expect(start).toHaveBeenCalledOnce()
    expect(currentTheme()).toBe('dark')
  })

  it('brauzerning tepa qatori ham sahifa rangiga o‘tadi', () => {
    document.head.insertAdjacentHTML('beforeend', '<meta name="theme-color" content="#fdf6ec">')
    root.style.setProperty('--cream', '#081226')
    setTheme('dark')
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute('content', '#081226')
    root.style.removeProperty('--cream')
    document.querySelector('meta[name="theme-color"]')!.remove()
  })
})

describe('sahifa ochilganda', () => {
  const code = /<script>([^]*?)<\/script>/.exec(page)![1]
  const open = (path: string) => {
    document.head.insertAdjacentHTML('beforeend', '<meta name="theme-color" content="#fdf6ec">')
    // index.html dagi kodning o‘zi, faqat manzil sinovniki.
    new Function('location', code)({ pathname: path })
    const color = document.querySelector('meta[name="theme-color"]')!
    color.remove()
    return color.getAttribute('content')
  }

  it('tungi rejim chizilishdan oldin yoqiladi, /admin kunduzgi qoladi', () => {
    localStorage.setItem(THEME_KEY, 'dark')
    expect(open('/admin')).toBe('#fdf6ec')
    expect(root.dataset.theme).toBeUndefined()
    const color = open('/ru')
    expect(root.dataset.theme).toBe('dark')
    expect(colors).toContain(`--cream: ${color};`)
  })

  it('tanlov bo‘lmasa, sayt kunduzgi ochiladi', () => {
    open('/')
    expect(root.dataset.theme).toBeUndefined()
  })
})
