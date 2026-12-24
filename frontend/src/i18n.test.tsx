import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { addressOf, LanguageProvider, placeOf, translate, useLanguage } from './i18n'

describe('manzil', () => {
  it.each([
    ['/', 'uz', null],
    ['/ru', 'ru', null],
    ['/ru/', 'ru', null],
    ['/boshqa', 'uz', null],
    ['/rus', 'uz', null],
    ['/fan/react-js', 'uz', 'fan/react-js'],
    ['/ru/metod/b-b-b', 'ru', 'metod/b-b-b'],
    ['/en/fikr', 'en', 'fikr'],
    ['/fikr/boshqa', 'uz', null],
    ['/boshqa/react-js', 'uz', null],
    ['/en/fan/react-js/', 'en', 'fan/react-js'],
    ['/ru/fan/%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B0', 'ru', 'fan/физика'],
    ['/fan/%E0%A4%A', 'uz', null],
  ])('%s: til %s, sahifa %s', (path, lang, page) => {
    expect(placeOf(path)).toEqual({ lang, page })
  })

  it('addressOf teskarisini qiladi', () => {
    for (const path of ['/', '/en', '/fan/css', '/en/metod/klaster', '/ru/fikr', '/ru/fan/%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B0'])
      expect(addressOf(placeOf(path))).toBe(path)
  })
})

it('tarjima bo‘lmasa, o‘zbekchasi chiqadi', () => {
  const text = { uz: 'Salom', ru: 'Привет', en: '' }
  expect(translate(text, 'ru')).toBe('Привет')
  expect(translate(text, 'en')).toBe('Salom')
})

describe('LanguageProvider', () => {
  function Page() {
    const { lang, setLang, t } = useLanguage()
    return (
      <>
        <p>{t({ uz: 'Salom', ru: 'Привет', en: 'Hello' })}</p>
        <button onClick={() => setLang('ru')}>{lang}</button>
      </>
    )
  }

  it('til almashsa matn, manzil va <html lang> o‘zgaradi, #qism qoladi', async () => {
    window.history.replaceState(null, '', '/#aloqa')
    render(<Page />, { wrapper: ({ children }) => <LanguageProvider initial="uz">{children}</LanguageProvider> })
    expect(document.documentElement.lang).toBe('uz')
    await userEvent.click(screen.getByRole('button'))
    expect(screen.getByText('Привет')).toBeInTheDocument()
    expect(window.location.pathname + window.location.hash).toBe('/ru#aloqa')
    expect(document.documentElement.lang).toBe('ru')
  })

  it('brauzerning "orqaga" tugmasi tilni ham qaytaradi', () => {
    render(<Page />, { wrapper: ({ children }) => <LanguageProvider initial="uz">{children}</LanguageProvider> })
    act(() => {
      window.history.replaceState(null, '', '/en')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })

  it('providersiz ishlatilsa, tushunarli xato beradi', () => {
    vi.spyOn(console, 'error').mockReturnValue()
    expect(() => renderHook(useLanguage)).toThrow('LanguageProvider ichida')
  })
})
