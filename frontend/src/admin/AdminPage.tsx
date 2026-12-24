import { useEffect, useState } from 'react'
import { ApiError, fetchContent, fetchMessages, fetchReviews, fetchSchema, logOut, type Message, type PendingReview } from '../api'
import './admin.css'
import { Backups } from './Backups'
import { LoginForm } from './LoginForm'
import { Messages } from './Messages'
import { NewReviews } from './NewReviews'
import type { Section, Values } from './schema'
import { SectionEditor } from './SectionEditor'

const STORAGE_KEY = 'admin-token'
const MESSAGES = 'messages'
const NEW_REVIEWS = 'new-reviews'
const BACKUPS = 'backups'

type Data = { sections: Section[]; content: Record<string, Values>; messages: Message[]; reviews: PendingReview[] }

function errorText(reason: unknown, loggedIn: boolean) {
  switch (reason instanceof ApiError ? reason.status : 0) {
    case 401:
      return loggedIn ? 'Kirish vaqti tugagan. Qaytadan kiring.' : 'Login yoki parol noto‘g‘ri.'
    case 409:
      return 'Login va parol avvalroq qo‘yilgan. Sahifani yangilab, shular bilan kiring.'
    case 429:
      return 'So‘rovlar ko‘payib ketdi. Bir daqiqadan keyin urinib ko‘ring.'
    default:
      return 'Server javob bermadi. Backend ishlab turganini tekshiring.'
  }
}

export default function AdminPage() {
  // Shu oyna yopilguncha qayta kirish shart emas.
  const [token, setToken] = useState(() => sessionStorage.getItem(STORAGE_KEY) ?? '')
  const [data, setData] = useState<Data | null>(null)
  const [drafts, setDrafts] = useState<Record<string, Values>>({})
  const [tab, setTab] = useState(MESSAGES)
  const [error, setError] = useState('')
  const hasDrafts = Object.keys(drafts).length > 0

  function forget() {
    sessionStorage.removeItem(STORAGE_KEY)
    setToken('')
    setData(null)
  }

  function showError(reason: unknown) {
    if (reason instanceof ApiError && reason.status === 401) forget()
    setError(errorText(reason, Boolean(token)))
  }

  function leave() {
    // Server javob bermasa ham bu oynadan chiqamiz, token 7 kunda o‘zi eskiradi.
    logOut(token).catch(() => {})
    setError('')
    forget()
  }

  useEffect(() => {
    document.title = 'Boshqaruv paneli'
  }, [])

  useEffect(() => {
    if (!token) return
    let active = true
    Promise.all([fetchSchema<Section>(token), fetchContent(), fetchMessages(token), fetchReviews(token)])
      .then(([sections, content, messages, reviews]) => {
        if (!active) return
        setError('')
        setData({ sections, content, messages, reviews })
      })
      .catch((reason) => active && showError(reason))
    return () => {
      active = false
    }
  }, [token])

  // Saqlanmagan o‘zgarish bilan oyna yopilsa, brauzer ogohlantiradi.
  useEffect(() => {
    if (!hasDrafts) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasDrafts])

  function enter(next: string) {
    sessionStorage.setItem(STORAGE_KEY, next)
    setError('')
    setToken(next)
  }

  function setDraft(section: string, draft: Values | undefined) {
    setDrafts(({ [section]: _, ...rest }) => (draft ? { ...rest, [section]: draft } : rest))
  }

  const errorMessage = error && (
    <p className="admin-error" role="alert">
      {error}
    </p>
  )

  if (!token || !data)
    return (
      <main className="admin-login">
        <h1>Boshqaruv paneli</h1>
        {errorMessage}
        {token && !error && <p className="soft">Yuklanyapti…</p>}
        {token && error && (
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Qayta urinish
          </button>
        )}
        {!token && <LoginForm onLogin={enter} onError={showError} />}
        <a href="/">Saytga qaytish</a>
      </main>
    )

  const unread = data.messages.filter((message) => !message.isRead).length
  const tabs = [
    { id: MESSAGES, label: 'Xabarlar', note: unread ? `${unread} yangi` : '' },
    { id: NEW_REVIEWS, label: 'Kelgan fikrlar', note: data.reviews.length ? `${data.reviews.length} yangi` : '' },
    ...data.sections.map((section) => ({
      id: section.key,
      label: section.label,
      note: drafts[section.key] ? 'saqlanmagan' : '',
    })),
    { id: BACKUPS, label: 'Zaxira nusxa', note: '' },
  ]
  const section = data.sections.find((item) => item.key === tab)

  function openTab(id: string) {
    setTab(id)
    setError('')
    window.scrollTo(0, 0)
  }

  return (
    <div className="admin">
      <header className="admin-top">
        <b>Boshqaruv paneli</b>
        <a className="btn line small" href="/" target="_blank">
          Sayt
        </a>
        <button type="button" className="btn line small" onClick={leave}>
          Chiqish
        </button>
      </header>
      <div className="admin-body">
        <nav className="admin-nav" aria-label="Bo‘limlar">
          {tabs.map(({ id, label, note }) => (
            <button key={id} type="button" aria-current={tab === id || undefined} onClick={() => openTab(id)}>
              {label}
              {note && <small>{note}</small>}
            </button>
          ))}
        </nav>
        <label className="admin-select">
          <span>Bo‘lim</span>
          <select value={tab} onChange={(event) => openTab(event.target.value)}>
            {tabs.map(({ id, label, note }) => (
              <option key={id} value={id}>
                {note ? `${label} (${note})` : label}
              </option>
            ))}
          </select>
        </label>
        <main>
          {errorMessage}
          {section ? (
            <SectionEditor
              key={section.key}
              section={section}
              token={token}
              saved={data.content[section.key]}
              draft={drafts[section.key]}
              onDraft={(draft) => setDraft(section.key, draft)}
              onSaved={(values) => {
                setError('')
                setData((now) => now && { ...now, content: { ...now.content, [section.key]: values } })
                setDraft(section.key, undefined)
              }}
              onError={showError}
            />
          ) : tab === NEW_REVIEWS ? (
            <NewReviews
              token={token}
              reviews={data.reviews}
              siteUrl={String(data.content.seo.siteUrl ?? '')}
              blocked={Boolean(drafts.reviews)}
              onChange={(change) => {
                setError('')
                setData((now) => now && { ...now, reviews: change(now.reviews) })
              }}
              onApproved={(reviews) => setData((now) => now && { ...now, content: { ...now.content, reviews } })}
              onError={showError}
            />
          ) : tab === BACKUPS ? (
            <Backups token={token} onError={showError} />
          ) : (
            <Messages
              token={token}
              messages={data.messages}
              onChange={(change) => {
                setError('')
                setData((now) => now && { ...now, messages: change(now.messages) })
              }}
              onError={showError}
            />
          )}
        </main>
      </div>
    </div>
  )
}
