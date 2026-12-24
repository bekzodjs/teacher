import { useState } from 'react'
import { useLanguage } from '../../i18n'

const CODE = ['sum = 0', 'for i = 1 to 4:', '    sum = sum + i', 'print(sum)']

/** Dasturning har qadami: qaysi qator bajarildi va o‘zgaruvchilar qanday bo‘ldi. */
const STEPS: { line: number; i?: number; sum?: number; printed?: boolean }[] = [
  { line: -1 },
  { line: 0, sum: 0 },
  ...[1, 2, 3, 4].flatMap((i) => [
    { line: 1, i, sum: (i * (i - 1)) / 2 },
    { line: 2, i, sum: (i * (i + 1)) / 2 },
  ]),
  { line: 3, i: 4, sum: 10, printed: true },
]

export function LoopDemo() {
  const { t } = useLanguage()
  const [step, setStep] = useState(0)
  const { line, i, sum, printed } = STEPS[step]
  const last = step === STEPS.length - 1

  return (
    <>
      <h3>{t({ uz: 'Dasturni qadam-baqadam yurgizing', ru: 'Выполните программу по шагам', en: 'Run the program step by step' })}</h3>
      <div className="demo-split">
        <ol className="code">
          {CODE.map((text, number) => (
            <li key={text} aria-current={number === line ? 'step' : undefined}>
              <code>{text}</code>
            </li>
          ))}
        </ol>
        <div>
          <dl className="memory" aria-live="polite">
            <div>
              <dt>i</dt>
              <dd>{i ?? '?'}</dd>
            </div>
            <div>
              <dt>sum</dt>
              <dd>{sum ?? '?'}</dd>
            </div>
          </dl>
          <p>
            {t({ uz: 'Ekranda', ru: 'На экране', en: 'On screen' })}: <b>{printed ? sum : '…'}</b>
          </p>
          <button type="button" className="demo-button" onClick={() => setStep(last ? 0 : step + 1)}>
            {last
              ? t({ uz: 'Boshidan', ru: 'Сначала', en: 'Start over' })
              : t({ uz: 'Keyingi qadam', ru: 'Следующий шаг', en: 'Next step' })}
          </button>
        </div>
      </div>
    </>
  )
}
