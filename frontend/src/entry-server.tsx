import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Content } from './content'
import type { Lang } from './i18n'
import { scriptJson, seoHead } from './seo'
import { findPage, pageNames } from './pages'

type Page = { content: Content; lang: Lang; origin: string; page?: string | null }

/** Backend bulardan sitemap.xml yasaydi. */
export { pageNames }

/**
 * Backend shu funksiyani chaqirib, sahifani tayyor HTML qilib yuboradi (backend/src/pages/site-renderer.ts).
 * Bunday sahifa bo‘lmasa, null qaytadi.
 */
export function render({ content, lang, origin, page = null }: Page) {
  if (page !== null && !findPage(content, page)) return null
  const html = renderToString(
    <StrictMode>
      <App content={content} lang={lang} page={page} />
    </StrictMode>,
  )
  return {
    head: seoHead(content, lang, origin, page),
    // Brauzer sahifani shu ma’lumot bilan jonlantiradi va serverdan qayta so‘ramaydi.
    body: `<div id="root">${html}</div>\n    <script type="application/json" id="content">${scriptJson(content)}</script>`,
  }
}
