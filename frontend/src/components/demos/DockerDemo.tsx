import { useState } from 'react'
import { useLanguage } from '../../i18n'

const CONTAINERS = [
  { name: 'site', image: 'nginx', needs: 'api' },
  { name: 'api', image: 'node:24', needs: 'db' },
  { name: 'db', image: 'postgres:18', needs: null },
] as const
type Name = (typeof CONTAINERS)[number]['name']

export function DockerDemo() {
  const { t } = useLanguage()
  const [running, setRunning] = useState<Name[]>([])
  const works = (name: Name | null): boolean =>
    name === null || (running.includes(name) && works(CONTAINERS.find((item) => item.name === name)!.needs))
  const all = running.length === CONTAINERS.length

  return (
    <>
      <h3>{t({ uz: 'Konteynerlarni ishga tushiring', ru: 'Запустите контейнеры', en: 'Start the containers' })}</h3>
      <button
        type="button"
        className="demo-button request"
        onClick={() => setRunning(all ? [] : CONTAINERS.map(({ name }) => name))}
      >
        {all ? 'docker compose down' : 'docker compose up'}
      </button>
      <ul className="ship">
        {CONTAINERS.map(({ name, image, needs }) => {
          const on = running.includes(name)
          const state = !on ? 'off' : works(name) ? 'on' : 'waiting'
          return (
            <li key={name}>
              <button
                type="button"
                className={state}
                aria-pressed={on}
                aria-label={name}
                onClick={() => setRunning(on ? running.filter((item) => item !== name) : [...running, name])}
              >
                <b>{name}</b>
                <code>{image}</code>
                <span>
                  {state === 'on'
                    ? t({ uz: 'Ishlayapti', ru: 'Работает', en: 'Running' })
                    : state === 'off'
                      ? t({ uz: 'To‘xtagan', ru: 'Остановлен', en: 'Stopped' })
                      : `${needs} ${t({ uz: 'kerak', ru: 'нужен', en: 'is needed' })}`}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p role="status">
        {works('site')
          ? t({ uz: 'Sayt ochildi: http://localhost', ru: 'Сайт открыт: http://localhost', en: 'The site is up: http://localhost' })
          : t({ uz: 'Sayt hali ochilmaydi. U api’ga, api esa db’ga tayanadi.', ru: 'Сайт пока не открывается. Ему нужен api, а api нужен db.', en: 'The site is not up yet. It relies on api, and api relies on db.' })}
      </p>
    </>
  )
}
