import { useState } from 'react'
import { useLanguage } from '../../i18n'
import { Slider } from './Slider'

const ACTIONS = { 'i': (i: number) => i, 'i * i': (i: number) => i * i, 'i * 7': (i: number) => i * 7 }
type Action = keyof typeof ACTIONS

export function RangeDemo() {
  const { t } = useLanguage()
  const [start, setStart] = useState(1)
  const [stop, setStop] = useState(11)
  const [step, setStep] = useState(1)
  const [action, setAction] = useState<Action>('i * i')
  const output = []
  for (let i = start; i < stop; i += step) output.push(ACTIONS[action](i))

  return (
    <>
      <h3>{t({ uz: 'Siklni o‘zgartiring, natija darrov chiqadi', ru: 'Меняйте цикл и сразу смотрите результат', en: 'Change the loop and watch the output' })}</h3>
      <div className="demo-split">
        <div>
          <Slider label="start" value={start} min={0} max={10} onChange={setStart} />
          <Slider label="stop" value={stop} min={0} max={20} onChange={setStop} />
          <Slider label="step" value={step} min={1} max={5} onChange={setStep} />
          <div className="picks" role="group" aria-label="print">
            {(Object.keys(ACTIONS) as Action[]).map((name) => (
              <button key={name} type="button" aria-pressed={name === action} onClick={() => setAction(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="terminal">
          <pre>{`for i in range(${start}, ${stop}, ${step}):\n    print(${action})`}</pre>
          <output>
            {output.length
              ? output.join(' ')
              : t({ uz: '(bo‘sh: start stop dan kichik bo‘lishi kerak)', ru: '(пусто: start должен быть меньше stop)', en: '(empty: start must be below stop)' })}
          </output>
        </div>
      </div>
    </>
  )
}
