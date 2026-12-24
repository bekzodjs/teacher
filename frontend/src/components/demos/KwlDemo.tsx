import { useState } from 'react'
import { useLanguage, type Text } from '../../i18n'

const QUESTIONS: { text: Text; answer: Text }[] = [
  {
    text: { uz: '1% nechaga teng?', ru: 'Чему равен 1%?', en: 'What is 1%?' },
    answer: { uz: '1% bu sonning yuzdan bir qismi', ru: '1% это одна сотая часть числа', en: '1% is one hundredth of a number' },
  },
  {
    text: { uz: '80 ning 25% i qancha?', ru: 'Сколько будет 25% от 80?', en: 'What is 25% of 80?' },
    answer: { uz: '80 · 0,25 = 20', ru: '80 · 0,25 = 20', en: '80 × 0.25 = 20' },
  },
  {
    text: {
      uz: 'Narx 20% oshib, keyin 20% tushsa, o‘zgaradimi?',
      ru: 'Изменится ли цена, если поднять её на 20%, а потом снизить на 20%?',
      en: 'Does a price change if it goes up 20% and then down 20%?',
    },
    answer: {
      uz: 'Ha, 4% arzonlashadi: 1,2 · 0,8 = 0,96',
      ru: 'Да, станет ниже на 4%: 1,2 · 0,8 = 0,96',
      en: 'Yes, it ends up 4% lower: 1.2 × 0.8 = 0.96',
    },
  },
]
type Column = 'know' | 'want'

export function KwlDemo() {
  const { t } = useLanguage()
  const [choices, setChoices] = useState<Column[]>([])
  const [taught, setTaught] = useState(false)
  const question = QUESTIONS[choices.length]
  const inColumn = (column: Column) => QUESTIONS.filter((_, index) => choices[index] === column)
  const wanted = inColumn('want')
  const choose = (column: Column) => setChoices([...choices, column])

  const know = t({ uz: 'Bilaman', ru: 'Знаю', en: 'I know' })
  const want = t({ uz: 'Bilishni xohlayman', ru: 'Хочу узнать', en: 'I want to know' })
  const columns = [
    { title: know, items: inColumn('know').map(({ text }) => text) },
    { title: want, items: wanted.map(({ text }) => text) },
    { title: t({ uz: 'Bildim', ru: 'Узнал', en: 'I learned' }), items: taught ? wanted.map(({ answer }) => answer) : [] },
  ]

  return (
    <>
      <h3>{t({ uz: 'Mavzu: foizlar', ru: 'Тема: проценты', en: 'Topic: percentages' })}</h3>
      {question && <p className="big-line">{t(question.text)}</p>}
      <div className="picks">
        {question ? (
          <>
            <button type="button" className="demo-button" onClick={() => choose('know')}>
              {know}
            </button>
            <button type="button" className="demo-button" onClick={() => choose('want')}>
              {want}
            </button>
          </>
        ) : wanted.length && !taught ? (
          <button type="button" className="demo-button" onClick={() => setTaught(true)}>
            {t({ uz: 'Darsni o‘tkazish', ru: 'Провести урок', en: 'Run the lesson' })}
          </button>
        ) : (
          <button
            type="button"
            className="demo-button"
            onClick={() => {
              setChoices([])
              setTaught(false)
            }}
          >
            {t({ uz: 'Qaytadan', ru: 'Сначала', en: 'Start again' })}
          </button>
        )}
      </div>
      <div className="kwl" aria-live="polite">
        {columns.map(({ title, items }, index) => (
          <div key={index}>
            <h4>{title}</h4>
            <ul>
              {items.map((item) => (
                <li key={item.uz}>{t(item)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {!question && !wanted.length && (
        <p>
          {t({
            uz: 'Hammasini bilsangiz, dars keyingi, qiyinroq savoldan boshlanadi.',
            ru: 'Если всё знакомо, урок начнётся со следующего, более сложного вопроса.',
            en: 'If you know it all, the lesson starts from the next, harder question.',
          })}
        </p>
      )}
    </>
  )
}
