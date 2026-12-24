import { useState } from 'react'
import { useLanguage } from '../../i18n'

const TYPES = ['number', 'string', 'boolean', 'number[]'] as const
const VALUES = [
  { code: '15', type: 'number' },
  { code: "'Ali'", type: 'string' },
  { code: 'true', type: 'boolean' },
  { code: '[5, 4, 5]', type: 'number[]' },
]

export function TypesDemo() {
  const { t } = useLanguage()
  const [type, setType] = useState<string>('number')
  const [value, setValue] = useState(VALUES[1])
  const fits = value.type === type

  return (
    <>
      <h3>{t({ uz: 'Tur va qiymatni tanlang', ru: 'Выберите тип и значение', en: 'Pick a type and a value' })}</h3>
      <div className="picks" role="group" aria-label={t({ uz: 'Tur', ru: 'Тип', en: 'Type' })}>
        {TYPES.map((name) => (
          <button key={name} type="button" aria-pressed={name === type} onClick={() => setType(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="picks" role="group" aria-label={t({ uz: 'Qiymat', ru: 'Значение', en: 'Value' })}>
        {VALUES.map((item) => (
          <button key={item.code} type="button" aria-pressed={item === value} onClick={() => setValue(item)}>
            {item.code}
          </button>
        ))}
      </div>
      <pre className={fits ? 'ok' : 'bad'}>
        <code>
          let x: {type} = <span>{value.code}</span>
        </code>
      </pre>
      <p role="status" className={fits ? 'good' : 'error'}>
        {fits
          ? t({ uz: 'Xato yo‘q: qiymat turga mos.', ru: 'Ошибок нет: значение подходит к типу.', en: 'No errors: the value fits the type.' })
          : `Type '${value.type}' is not assignable to type '${type}'. ${t({ uz: 'Muharrir buni dastur ishga tushmasdan ko‘rsatadi.', ru: 'Редактор показывает это до запуска программы.', en: 'The editor shows this before the program runs.' })}`}
      </p>
    </>
  )
}
