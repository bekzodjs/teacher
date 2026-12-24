import { useState } from 'react'
import { useLanguage } from '../../i18n'

/** Yozilgan manzilga javob: /salom/:ism, /kvadrat/:son yoki 404. */
function answerTo(path: string): { route: string | null; status: number; body: string } {
  const [, place, value = '', extra] = path.split('/')
  if (place === 'salom' && value && extra === undefined)
    return { route: '/salom/:ism', status: 200, body: `Salom, ${value}!` }
  if (place === 'kvadrat' && value && extra === undefined)
    return Number.isFinite(Number(value))
      ? { route: '/kvadrat/:son', status: 200, body: String(Number(value) ** 2) }
      : { route: '/kvadrat/:son', status: 400, body: 'Son yozing' }
  return { route: null, status: 404, body: `Cannot GET ${path}` }
}

const ROUTES = [
  { route: '/salom/:ism', code: "app.get('/salom/:ism', (req, res) => {\n  res.send(`Salom, ${req.params.ism}!`)\n})" },
  { route: '/kvadrat/:son', code: "app.get('/kvadrat/:son', (req, res) => {\n  const son = Number(req.params.son)\n  if (Number.isNaN(son)) return res.status(400).send('Son yozing')\n  res.send(String(son ** 2))\n})" },
]

export function ExpressDemo() {
  const { t } = useLanguage()
  const [path, setPath] = useState('/salom/Ali')
  const { route, status, body } = answerTo(path)

  return (
    <>
      <h3>{t({ uz: 'Manzilni o‘zgartiring, server javob beradi', ru: 'Измените адрес, и сервер ответит', en: 'Change the address and the server answers' })}</h3>
      <label className="address">
        <span>GET</span>
        <input
          value={path}
          maxLength={40}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={t({ uz: 'Manzil', ru: 'Адрес', en: 'Address' })}
          onChange={({ target }) => setPath(target.value.startsWith('/') ? target.value : `/${target.value}`)}
        />
      </label>
      <div className="picks">
        {['/salom/Malika', '/kvadrat/12', '/kvadrat/olma', '/yoq'].map((example) => (
          <button key={example} type="button" aria-pressed={example === path} onClick={() => setPath(example)}>
            {example}
          </button>
        ))}
      </div>
      <p className="big-line" role="status">
        <b className={status === 200 ? 'code-ok' : 'code-bad'}>{status}</b> {body}
      </p>
      {ROUTES.map((item) => (
        <pre key={item.route} className={item.route === route ? 'active' : undefined}>
          <code>{item.code}</code>
        </pre>
      ))}
    </>
  )
}
