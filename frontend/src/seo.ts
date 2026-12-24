import type { Content, Method, Subject } from './content'
import { addressOf, LANGS, translate, type Lang, type Text } from './i18n'
import { PORTRAIT_SIZES, srcSetOf } from './images'
import { findPage } from './pages'

/** Birinchi ko‘rinadigan matnning shrifti. */
const FONTS: Record<Lang, string[]> = {
  uz: ['plus-jakarta-sans-latin'],
  ru: ['manrope-cyrillic', 'manrope-latin'],
  en: ['plus-jakarta-sans-latin'],
}

const OG_LOCALES: Record<Lang, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' }

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]!)

/** Portret kod yuklanguncha kelib turadi. O‘lchamlari Hero.tsx dagi bilan bir xil. */
function preloadImage(src: string) {
  const srcSet = srcSetOf(src)
  const sizes = srcSet ? ` imagesrcset="${escapeHtml(srcSet)}" imagesizes="${PORTRAIT_SIZES}"` : ''
  return `<link rel="preload" as="image" href="${escapeHtml(src)}"${sizes} fetchpriority="high">`
}

/** `<script>` ichiga qo‘yiladigan JSON. "<" almashtiriladi, shunda matn skriptni yopib yubora olmaydi. */
export const scriptJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Google va Yandex butun `<meta>` tegini beradi. Undan faqat kodni olamiz. */
const verificationCode = (tag: string) => /content="([^"]+)"/.exec(tag)?.[1] ?? tag

export function pageTitle(content: Content, page: string | null, t: (text: Text) => string) {
  const found = findPage(content, page)
  if (!found) return t(content.seo.title)
  return `${t(found.item?.title ?? content.reviews.formTitle)}, ${content.person.name}`
}

/** Sahifaning <head> qismidagi qidiruv tizimlari va ijtimoiy tarmoqlar o‘qiydigan teglar. */
export function seoHead(content: Content, lang: Lang, origin: string, page: string | null = null): string {
  const { person, seo } = content
  const t = (text: Text) => translate(text, lang)
  const found = findPage(content, page)
  const item = found?.item
  const isReview = found?.kind === 'fikr'
  const title = pageTitle(content, page, t)
  const description = item ? t(item.text) || t(item.details) : t(isReview ? content.reviews.formText : seo.description)
  const address = (item: Lang) => origin + addressOf({ lang: item, page })
  const url = address(lang)
  const image = new URL(seo.image, origin).href

  const structuredData = () => {
    if (found?.kind === 'fan') return course(content, found.item, lang, origin, url)
    if (found?.kind === 'metod') return article(content, found.item, lang, origin, url)
    return profile(content, lang, origin, url)
  }
  const meta = (attribute: 'name' | 'property', key: string, value: string) =>
    value && `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    isReview && meta('name', 'robots', 'noindex'),
    `<link rel="canonical" href="${url}">`,
    ...LANGS.map((item) => `<link rel="alternate" hreflang="${item}" href="${address(item)}">`),
    `<link rel="alternate" hreflang="x-default" href="${address('uz')}">`,
    meta('property', 'og:type', found ? (found.kind === 'metod' ? 'article' : 'website') : 'profile'),
    meta('property', 'og:site_name', person.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:locale', OG_LOCALES[lang]),
    ...LANGS.filter((item) => item !== lang).map((item) =>
      meta('property', 'og:locale:alternate', OG_LOCALES[item]),
    ),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'google-site-verification', verificationCode(seo.google)),
    meta('name', 'yandex-verification', verificationCode(seo.yandex)),
    ...FONTS[lang].map(
      (name) => `<link rel="preload" as="font" type="font/woff2" href="/fonts/${name}.woff2" crossorigin>`,
    ),
    !found && preloadImage(person.portrait),
    !isReview && `<script type="application/ld+json">${scriptJson(structuredData())}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

/** Fan sahifasi uchun: https://schema.org/Course */
function course({ person }: Content, subject: Subject, lang: Lang, origin: string, url: string) {
  const t = (text: Text) => translate(text, lang)
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    url,
    inLanguage: lang,
    name: t(subject.title),
    description: t(subject.details) || t(subject.text),
    teaches: subject.topics.map(({ title }) => t(title)),
    provider: { '@type': 'Person', '@id': `${origin}/#person`, name: person.name, url: `${origin}/` },
  }
}

/** Metod sahifasi uchun: https://schema.org/Article */
function article({ person }: Content, method: Method, lang: Lang, origin: string, url: string) {
  const t = (text: Text) => translate(text, lang)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    url,
    inLanguage: lang,
    headline: t(method.title),
    description: t(method.details) || t(method.text),
    author: { '@type': 'Person', '@id': `${origin}/#person`, name: person.name, url: `${origin}/` },
  }
}

/** Google shu ma’lumotdan sahifa kim haqida ekanini biladi: https://schema.org/ProfilePage */
function profile({ person, seo, subjects, education, certificates }: Content, lang: Lang, origin: string, url: string) {
  const t = (text: Text) => translate(text, lang)
  const universities = (current: boolean) =>
    education.universities
      .filter((university) => university.current === current)
      .map(({ name }) => ({ '@type': 'CollegeOrUniversity', name: t(name) }))
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      '@id': `${origin}/#person`,
      name: person.name,
      jobTitle: t(person.role),
      description: t(seo.description),
      url: `${origin}/`,
      image: new URL(person.face, origin).href,
      address: { '@type': 'PostalAddress', addressLocality: t(person.address) },
      sameAs: [
        `https://t.me/${person.telegram}`,
        ...(person.instagram ? [`https://www.instagram.com/${person.instagram}/`] : []),
        ...(person.linkedin ? [`https://www.linkedin.com/in/${person.linkedin}/`] : []),
        ...(person.github ? [`https://github.com/${person.github}`] : []),
      ],
      knowsAbout: subjects.items.map(({ title }) => t(title)),
      alumniOf: universities(false),
      affiliation: universities(true),
      hasCredential: certificates.items.map(({ title }) => ({
        '@type': 'EducationalOccupationalCredential',
        name: t(title),
      })),
    },
  }
}
