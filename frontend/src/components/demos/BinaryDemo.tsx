import { useState } from 'react'
import { useLanguage } from '../../i18n'

const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1]
const TARGETS = [5, 42, 100, 255, 73, 200]

export function BinaryDemo() {
  const { t } = useLanguage()
  const [value, setValue] = useState(0)
  const [round, setRound] = useState(0)
  const target = TARGETS[round % TARGETS.length]
  const parts = WEIGHTS.filter((weight) => value & weight)

  return (
    <>
      <h3>
        {t({ uz: `Chiroqlarni yoqib, ${target} sonini yig‘ing`, ru: `Включите лампы и соберите число ${target}`, en: `Switch the lights on to make ${target}` })}
      </h3>
      <div className="bits">
        {WEIGHTS.map((weight) => (
          <button
            key={weight}
            type="button"
            aria-pressed={Boolean(value & weight)}
            aria-label={String(weight)}
            onClick={() => setValue(value ^ weight)}
          >
            <b>{value & weight ? 1 : 0}</b>
            <small>{weight}</small>
          </button>
        ))}
      </div>
      <p className="big-line" role="status">
        {value.toString(2).padStart(8, '0')}₂ = {parts.length > 1 ? `${parts.join(' + ')} = ` : ''}
        <b>{value}</b>
      </p>
      {value === target && (
        <p className="good">
          {t({ uz: 'To‘g‘ri! Kompyuter ham sonni aynan shunday saqlaydi.', ru: 'Верно! Именно так число хранит компьютер.', en: 'Correct! This is exactly how a computer stores the number.' })}{' '}
          <button
            type="button"
            className="demo-button"
            onClick={() => {
              setValue(0)
              setRound(round + 1)
            }}
          >
            {t({ uz: 'Keyingi son', ru: 'Следующее число', en: 'Next number' })}
          </button>
        </p>
      )}
    </>
  )
}
