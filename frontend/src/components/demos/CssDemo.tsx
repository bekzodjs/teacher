import { useState } from 'react'
import { useLanguage } from '../../i18n'
import { Slider } from './Slider'

const COLORS = ['#17498f', '#f8b936', '#c2452d', '#1f7a4d']

export function CssDemo() {
  const { t } = useLanguage()
  const [radius, setRadius] = useState(12)
  const [padding, setPadding] = useState(18)
  const [size, setSize] = useState(20)
  const [color, setColor] = useState(COLORS[0])
  const text = color === COLORS[1] ? '#0a1c40' : '#ffffff'

  return (
    <>
      <h3>{t({ uz: 'Tugmani o‘zingiz bezang', ru: 'Оформите кнопку сами', en: 'Style the button yourself' })}</h3>
      <div className="demo-split">
        <div className="browser">
          <span
            className="styled"
            style={{ background: color, color: text, borderRadius: radius, padding: `${padding / 2}px ${padding}px`, fontSize: size }}
          >
            {t({ uz: 'Salom, dunyo!', ru: 'Привет, мир!', en: 'Hello, world!' })}
          </span>
        </div>
        <div>
          <Slider label="border-radius" value={radius} min={0} max={40} onChange={setRadius} />
          <Slider label="padding" value={padding} min={4} max={48} onChange={setPadding} />
          <Slider label="font-size" value={size} min={14} max={32} onChange={setSize} />
          <div className="swatches" role="group" aria-label="background">
            {COLORS.map((value) => (
              <button
                key={value}
                type="button"
                aria-label={value}
                aria-pressed={value === color}
                style={{ background: value }}
                onClick={() => setColor(value)}
              />
            ))}
          </div>
        </div>
      </div>
      <pre>
        <code>{`.button {\n  background: ${color};\n  border-radius: ${radius}px;\n  padding: ${padding / 2}px ${padding}px;\n  font-size: ${size}px;\n}`}</code>
      </pre>
    </>
  )
}
