import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { placeOf } from './i18n'
import './styles.css'

const root = document.getElementById('root')!
const path = window.location.pathname

if (path.replace(/\/$/, '') === '/admin') {
  // Admin panel kodi alohida faylda: mehmonlar uni yuklamaydi.
  const { default: AdminPage } = await import('./admin/AdminPage')
  createRoot(root).render(
    <StrictMode>
      <AdminPage />
    </StrictMode>,
  )
} else {
  const sent = document.getElementById('content')?.textContent
  const { lang, page } = placeOf(path)
  const app = (
    <StrictMode>
      <App lang={lang} page={page} content={sent ? JSON.parse(sent) : null} />
    </StrictMode>
  )
  // `npm run dev` da tayyor HTML yo‘q, sahifa brauzerda noldan chiziladi.
  if (sent) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
