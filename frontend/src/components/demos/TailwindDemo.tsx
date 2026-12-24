import { useState, type CSSProperties } from 'react'
import { useLanguage } from '../../i18n'

const CLASSES: Record<string, CSSProperties> = {
  'bg-sky-500': { background: '#0ea5e9', color: '#04263a' },
  'p-6': { padding: 24 },
  'rounded-2xl': { borderRadius: 16 },
  'shadow-xl': { boxShadow: '0 20px 25px -5px rgb(0 0 0 / .35), 0 8px 10px -6px rgb(0 0 0 / .3)' },
  'text-xl': { fontSize: 20 },
  'font-bold': { fontWeight: 700 },
  'text-center': { textAlign: 'center' },
  'rotate-3': { rotate: '3deg' },
}

export function TailwindDemo() {
  const { t } = useLanguage()
  const [used, setUsed] = useState(['bg-sky-500', 'p-6'])
  const style = Object.assign({}, ...used.map((name) => CLASSES[name])) as CSSProperties

  return (
    <>
      <h3>{t({ uz: 'Klasslarni yoqing va o‘chiring', ru: 'Включайте и выключайте классы', en: 'Switch the classes on and off' })}</h3>
      <div className="demo-split">
        <div className="tailwind-stage">
          <div className="tailwind-card" style={style}>
            {t({ uz: 'Birinchi dars dushanba kuni', ru: 'Первое занятие в понедельник', en: 'The first lesson is on Monday' })}
          </div>
        </div>
        <div className="picks" role="group" aria-label="class">
          {Object.keys(CLASSES).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={used.includes(name)}
              onClick={() => setUsed(used.includes(name) ? used.filter((item) => item !== name) : [...used, name])}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <pre>
        <code>{`<div class="${used.join(' ')}">`}</code>
      </pre>
    </>
  )
}
