import { describe, expect, it } from 'vitest'
import { scriptJson, seoHead } from './seo'
import { makeContent } from './test/content'

const ORIGIN = 'https://ali.uz'
const parse = (html: string) => new DOMParser().parseFromString(`<head>${html}</head>`, 'text/html')
const head = (change?: (content: ReturnType<typeof makeContent>) => void, lang: 'uz' | 'ru' | 'en' = 'uz') => {
  const content = makeContent()
  change?.(content)
  return parse(seoHead(content, lang, ORIGIN))
}
const meta = (page: Document, key: string) =>
  page.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.getAttribute('content')
const link = (page: Document, selector: string) => page.querySelector(`link${selector}`)?.getAttribute('href')
const person = (page: Document) =>
  JSON.parse(page.querySelector('script[type="application/ld+json"]')!.textContent!).mainEntity

it('scriptJson: matn <script> ni yopib yubora olmaydi, o‘qilganda o‘zgarmaydi', () => {
  const data = { text: '</script><script>alert(1)</script>' }
  expect(scriptJson(data)).not.toContain('<')
  expect(JSON.parse(scriptJson(data))).toEqual(data)
})

describe('seoHead', () => {
  it('sarlavha, tavsif va manzil sahifa tilida', () => {
    const page = head(undefined, 'ru')
    expect(page.title).toBe('Ali Valiyev, o‘qituvchi (ru)')
    expect(meta(page, 'description')).toBe('Tavsif (ru)')
    expect(link(page, '[rel=canonical]')).toBe('https://ali.uz/ru')
    expect(meta(page, 'og:url')).toBe('https://ali.uz/ru')
    expect(meta(page, 'og:locale')).toBe('ru_RU')
  })

  it('uchala til bir-biriga bog‘langan, asosiysi o‘zbekcha', () => {
    const page = head()
    expect(link(page, '[hreflang=uz]')).toBe('https://ali.uz/')
    expect(link(page, '[hreflang=ru]')).toBe('https://ali.uz/ru')
    expect(link(page, '[hreflang=en]')).toBe('https://ali.uz/en')
    expect(link(page, '[hreflang=x-default]')).toBe('https://ali.uz/')
    const others = [...page.querySelectorAll('meta[property="og:locale:alternate"]')]
    expect(others.map((item) => item.getAttribute('content'))).toEqual(['ru_RU', 'en_US'])
  })

  it('ulashish rasmi to‘liq manzil bilan, begona manzil o‘zgarmaydi', () => {
    expect(meta(head(), 'og:image')).toBe('https://ali.uz/images/ulashish.jpg')
    const page = head(({ seo }) => (seo.image = 'https://cdn.uz/a.jpg'))
    expect(meta(page, 'og:image')).toBe('https://cdn.uz/a.jpg')
  })

  it('maxsus belgilar tegni buzmaydi', () => {
    const tricky = '"><script>alert(1)</script> & Co'
    const page = head(({ seo }) => {
      seo.title.uz = tricky
      seo.description.uz = tricky
    })
    expect(page.title).toBe(tricky)
    expect(meta(page, 'description')).toBe(tricky)
    expect(page.querySelectorAll('script:not([type])')).toHaveLength(0)
  })

  it('tasdiqlash kodi: butun teg ham, kodning o‘zi ham bo‘ladi, bo‘sh bo‘lsa chiqmaydi', () => {
    const page = head(({ seo }) => {
      seo.google = '<meta name="google-site-verification" content="g-123" />'
      seo.yandex = 'y-456'
    })
    expect(meta(page, 'google-site-verification')).toBe('g-123')
    expect(meta(page, 'yandex-verification')).toBe('y-456')
    expect(meta(head(), 'google-site-verification')).toBeUndefined()
  })

  it('Google uchun shaxs ma’lumoti', () => {
    expect(person(head())).toMatchObject({
      name: 'Ali Valiyev',
      jobTitle: 'O‘qituvchi',
      image: 'https://ali.uz/images/yuz.jpg',
      sameAs: ['https://t.me/ali_test', 'https://www.instagram.com/ali.rasm/', 'https://www.linkedin.com/in/ali-in/', 'https://github.com/ali-git'],
      knowsAbout: ['Matematika', 'Fizika'],
      alumniOf: [{ name: 'Milliy universitet' }],
      affiliation: [{ name: 'Texnologiya universiteti' }],
      hasCredential: [{ name: 'Rasmli' }, { name: 'Havolali' }],
    })
  })

  it('Instagram, LinkedIn va GitHub yozilmagan bo‘lsa, havolasi ham yo‘q', () => {
    const page = head((content) => {
      content.person.instagram = ''
      content.person.linkedin = ''
      content.person.github = ''
    })
    expect(person(page).sameAs).toEqual(['https://t.me/ali_test'])
  })
})
