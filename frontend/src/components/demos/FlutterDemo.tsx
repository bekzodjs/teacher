import { useState } from 'react'
import { useLanguage } from '../../i18n'

const COLORS = { indigo: '#17498f', amber: '#f8b936', teal: '#1f7a6d' }
type Color = keyof typeof COLORS

export function FlutterDemo() {
  const { t } = useLanguage()
  const [color, setColor] = useState<Color>('indigo')
  const [dark, setDark] = useState(false)
  const [row, setRow] = useState(false)
  const [cards, setCards] = useState(2)

  return (
    <>
      <h3>{t({ uz: 'Ilovani yig‘ing', ru: 'Соберите приложение', en: 'Put the app together' })}</h3>
      <div className="demo-split phone-split">
        <div className={dark ? 'phone dark' : 'phone'}>
          <div className="app-bar" style={{ background: COLORS[color], color: color === 'amber' ? '#0a1c40' : '#fff' }}>
            {t({ uz: 'Mening ilovam', ru: 'Моё приложение', en: 'My app' })}
          </div>
          <div className={row ? 'screen row' : 'screen'}>
            {Array.from({ length: cards }, (_, index) => (
              <div key={index} className="app-card" style={{ borderColor: COLORS[color] }}>
                {index + 1}
              </div>
            ))}
          </div>
          <button
            type="button"
            className="fab"
            style={{ background: COLORS[color], color: color === 'amber' ? '#0a1c40' : '#fff' }}
            aria-label={t({ uz: 'Karta qo‘shish', ru: 'Добавить карточку', en: 'Add a card' })}
            onClick={() => setCards(cards === 4 ? 1 : cards + 1)}
          >
            +
          </button>
        </div>
        <div className="stack">
          <div className="picks" role="group" aria-label="color">
            {(Object.keys(COLORS) as Color[]).map((name) => (
              <button key={name} type="button" aria-pressed={name === color} onClick={() => setColor(name)}>
                {name}
              </button>
            ))}
          </div>
          <div className="picks" role="group" aria-label="layout">
            {['Column', 'Row'].map((name) => (
              <button key={name} type="button" aria-pressed={(name === 'Row') === row} onClick={() => setRow(name === 'Row')}>
                {name}
              </button>
            ))}
            <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>
              {t({ uz: 'Tungi rejim', ru: 'Тёмная тема', en: 'Dark mode' })}
            </button>
          </div>
          <pre>
            <code>{`Scaffold(\n  appBar: AppBar(\n    backgroundColor: Colors.${color},\n  ),\n  body: ${row ? 'Row' : 'Column'}(\n    children: cards, // ${cards}\n  ),\n)`}</code>
          </pre>
        </div>
      </div>
    </>
  )
}
