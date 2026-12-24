import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { fetchContent } from './api'
import type { Content } from './content'
import { useLanguage } from './i18n'
import { findPage } from './pages'
import { pageTitle } from './seo'

const ContentContext = createContext<Content | null>(null)

const RETRY_MS = 3000

export function ContentProvider({ initial, children }: { initial: Content | null; children: ReactNode }) {
  const { t, page } = useLanguage()
  const [content, setContent] = useState(initial)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (initial) return
    let active = true
    let retry: ReturnType<typeof setTimeout>
    fetchContent()
      .then((data) => {
        if (active) setContent(data)
      })
      .catch(() => {
        if (!active) return
        setFailed(true)
        // Server endi yonayotgan bo‘lsa, sahifa tugma bosilmasa ham o‘zi ochiladi.
        retry = setTimeout(() => setAttempt((count) => count + 1), RETRY_MS)
      })
    return () => {
      active = false
      clearTimeout(retry)
    }
  }, [initial, attempt])

  // Sahifa yengil ochilishi uchun rejalarsiz kelgan. Ular sahifa chizilgach, orqa fonda olinadi.
  const incomplete = Boolean(content?.subjects.items.some(({ plan }) => !plan))
  useEffect(() => {
    if (!incomplete) return
    let active = true
    fetchContent()
      .then((data) => {
        if (active) setContent(data)
      })
      // Internet uzilgan bo‘lsa, keyingi sahifa ochilganda yana urinadi.
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [incomplete, page])

  const found = content && findPage(content, page)
  const title = content && (found ? pageTitle(content, found.item, t) : t(content.seo.title))
  useEffect(() => {
    if (title) document.title = title
  }, [title])

  // Sahifa #aloqa kabi havola bilan ochilsa, bo‘limlar chizilgach o‘sha joyga o‘tamiz.
  useEffect(() => {
    if (content && window.location.hash)
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [content])

  if (content) return <ContentContext value={content}>{children}</ContentContext>
  if (!failed) return <div className="loading" aria-busy="true" />
  return (
    <main className="loading">
      <p>
        {t({
          uz: 'Sahifa yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring.',
          ru: 'Страница не загрузилась. Проверьте интернет и попробуйте ещё раз.',
          en: 'The page didn’t load. Check your connection and try again.',
        })}
      </p>
      <button
        type="button"
        className="btn"
        onClick={() => {
          setFailed(false)
          setAttempt((count) => count + 1)
        }}
      >
        {t({ uz: 'Qayta urinish', ru: 'Повторить', en: 'Try again' })}
      </button>
    </main>
  )
}

export function useContent() {
  const content = useContext(ContentContext)
  if (!content) throw new Error('useContent ContentProvider ichida ishlatilishi kerak')
  return content
}
