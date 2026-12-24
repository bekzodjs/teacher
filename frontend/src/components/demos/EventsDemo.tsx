import { useState } from 'react'
import { useLanguage } from '../../i18n'

export function EventsDemo() {
  const { t } = useLanguage()
  const [clicks, setClicks] = useState(0)
  const [name, setName] = useState('')
  const [log, setLog] = useState<string[]>([])
  const write = (line: string) => setLog((lines) => [...lines, line].slice(-5))

  return (
    <>
      <h3>{t({ uz: 'Sahifa har harakatingizni sezadi', ru: 'Страница чувствует каждое действие', en: 'The page notices everything you do' })}</h3>
      <div className="demo-split">
        <div className="stack">
          <button
            type="button"
            className="demo-button"
            onClick={() => {
              setClicks(clicks + 1)
              write(`click → clicks = ${clicks + 1}`)
            }}
          >
            {t({ uz: 'Meni bosing', ru: 'Нажмите меня', en: 'Press me' })}: {clicks}
          </button>
          <label>
            {t({ uz: 'Ismingizni yozing', ru: 'Напишите имя', en: 'Type your name' })}
            <input
              maxLength={20}
              autoComplete="off"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                write(`input → name = "${event.target.value}"`)
              }}
            />
          </label>
          <p>
            <b>{name ? `${t({ uz: 'Salom', ru: 'Привет', en: 'Hello' })}, ${name}!` : '…'}</b>
          </p>
        </div>
        <div className="terminal" role="log" aria-label="console">
          {log.length ? log.map((line, index) => <div key={index}>{line}</div>) : <div>console ▮</div>}
        </div>
      </div>
      <pre>
        <code>{`button.addEventListener('click', () => {\n  clicks = clicks + 1\n})`}</code>
      </pre>
    </>
  )
}
