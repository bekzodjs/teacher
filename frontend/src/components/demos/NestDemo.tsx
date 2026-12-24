import { useState } from 'react'
import { useLanguage, type Text } from '../../i18n'

const STAGES: { name: string; text: Text }[] = [
  { name: 'Guard', text: { uz: 'Kirgan odammi?', ru: 'Вошёл ли человек?', en: 'Is the person logged in?' } },
  { name: 'Pipe', text: { uz: 'Ma’lumot to‘g‘rimi?', ru: 'Данные верны?', en: 'Is the data valid?' } },
  { name: 'Controller', text: { uz: 'So‘rovni qabul qiladi', ru: 'Принимает запрос', en: 'Takes the request' } },
  { name: 'Service', text: { uz: 'Ishni bajaradi', ru: 'Выполняет работу', en: 'Does the work' } },
]

export function NestDemo() {
  const { t } = useLanguage()
  const [loggedIn, setLoggedIn] = useState(true)
  const [valid, setValid] = useState(true)
  const [sent, setSent] = useState(false)

  const stop = !loggedIn ? 0 : !valid ? 1 : STAGES.length
  const answer = ['401 Unauthorized', '400 Bad Request'][stop] ?? '201 Created'
  const change = (action: () => void) => () => {
    action()
    setSent(false)
  }

  return (
    <>
      <h3>{t({ uz: 'So‘rov qayergacha yetib boradi?', ru: 'Докуда дойдёт запрос?', en: 'How far does the request get?' })}</h3>
      <div className="picks">
        <button type="button" aria-pressed={loggedIn} onClick={change(() => setLoggedIn(!loggedIn))}>
          {t({ uz: 'Login qilingan', ru: 'Вход выполнен', en: 'Logged in' })}
        </button>
        <button type="button" aria-pressed={valid} onClick={change(() => setValid(!valid))}>
          {t({ uz: 'Ma’lumot to‘g‘ri', ru: 'Данные верны', en: 'Data is valid' })}
        </button>
        <button type="button" className="demo-button" onClick={() => setSent(true)}>
          POST /students
        </button>
      </div>
      <ol className="pipeline">
        {STAGES.map(({ name, text }, index) => (
          <li key={name} className={!sent || index > stop ? undefined : index === stop ? 'stopped' : 'passed'}>
            <b>{name}</b>
            <span>{t(text)}</span>
          </li>
        ))}
      </ol>
      <p className="big-line" role="status">
        {t({ uz: 'Javob', ru: 'Ответ', en: 'Response' })}: <b>{sent ? answer : '…'}</b>
      </p>
    </>
  )
}
