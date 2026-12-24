import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

export const LANGS = ['uz', 'ru', 'en'] as const
export type Lang = (typeof LANGS)[number]
export type Text = Record<Lang, string>

/** Har til o‘z manzilida turadi. backend/src/pages/pages.controller.ts dagi manzillar bilan bir xil. */
const LANG_PATHS: Record<Lang, string> = { uz: '/', ru: '/ru', en: '/en' }

/** `page` ochilgan sahifa: "fan/react-js", "metod/klaster" yoki "fikr". Bosh sahifada null. */
export type Place = { lang: Lang; page: string | null }

/** Bosh sahifa: "/ru", fan sahifasi: "/ru/fan/react-js". */
export const addressOf = ({ lang, page }: Place) =>
  page === null ? LANG_PATHS[lang] : `${LANG_PATHS[lang].replace(/\/$/, '')}/${encodeURI(page)}`

export function placeOf(path: string): Place {
  const [, lang, page] = /^\/(?:(ru|en)(?=\/|$))?\/?(?:((?:fan|metod)\/[^/]+|fikr)\/?)?$/.exec(path) ?? []
  try {
    return { lang: (lang as Lang) ?? 'uz', page: page ? decodeURIComponent(page) : null }
  } catch {
    return { lang: 'uz', page: null }
  }
}

/** Tarjimasi yozilmagan matn o‘zbekcha chiqadi. */
export const translate = (text: Text, lang: Lang) => text[lang] || text.uz

type Navigation = Place & { setLang: (lang: Lang) => void; open: (page: string | null, hash?: string) => void }
const LanguageContext = createContext<Navigation | null>(null)

type Props = { initial: Lang; page?: string | null; children: ReactNode }

/** Til va ochilgan sahifa manzildan olinadi. */
export function LanguageProvider({ initial, page = null, children }: Props) {
  const [place, setPlace] = useState<Place>({ lang: initial, page })
  const { lang } = place

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    // Sahifa darrov chiziladi, shunda brauzer "orqaga" bosilganda avvalgi joyga qaytara oladi.
    const followAddress = () => flushSync(() => setPlace(placeOf(window.location.pathname)))
    window.addEventListener('popstate', followAddress)
    return () => window.removeEventListener('popstate', followAddress)
  }, [])

  // Sahifa qayta yuklanmaydi, shuning uchun formaga yozilgan matn yo‘qolmaydi.
  function setLang(next: Lang) {
    const nextPlace = { ...place, lang: next }
    window.history.pushState(null, '', addressOf(nextPlace) + window.location.hash)
    setPlace(nextPlace)
  }

  function open(page: string | null, hash = '') {
    const nextPlace = { lang, page }
    window.history.pushState(null, '', addressOf(nextPlace) + hash)
    flushSync(() => setPlace(nextPlace))
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return <LanguageContext value={{ ...place, setLang, open }}>{children}</LanguageContext>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage LanguageProvider ichida ishlatilishi kerak')
  return { ...context, t: (text: Text) => translate(text, context.lang) }
}
