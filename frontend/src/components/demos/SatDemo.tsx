import { useState } from 'react'
import { useLanguage } from '../../i18n'

/** Savollar SAT uslubida yozilgan, haqiqiy imtihondan olinmagan. */
const QUESTIONS = [
  {
    question: 'If 3x + 7 = 22, what is the value of 6x − 1?',
    answers: ['5', '14', '29', '30'],
    correct: 2,
    why: {
      uz: '3x = 15, demak 6x = 30 va 6x − 1 = 29. x ni alohida topish shart emas: tenglamani ikkiga ko‘paytirish tezroq.',
      ru: '3x = 15, значит 6x = 30 и 6x − 1 = 29. Находить x отдельно не нужно: быстрее умножить уравнение на два.',
      en: '3x = 15, so 6x = 30 and 6x − 1 = 29. There is no need to find x: doubling the equation is faster.',
    },
  },
  {
    question: 'A price of $80 rises by 25% and then falls by 20%. What is the final price?',
    answers: ['$76', '$80', '$84', '$85'],
    correct: 1,
    why: {
      uz: '80 × 1,25 = 100, keyin 100 × 0,8 = 80. Ko‘pchilik 25 − 20 = 5% deb o‘ylab, 84 ni tanlaydi. Tuzoq shu yerda.',
      ru: '80 × 1,25 = 100, затем 100 × 0,8 = 80. Многие считают 25 − 20 = 5% и выбирают 84. В этом и ловушка.',
      en: '80 × 1.25 = 100, then 100 × 0.8 = 80. Many people think 25 − 20 = 5% and pick 84. That is the trap.',
    },
  },
  {
    question: 'What is the minimum value of f(x) = x² − 6x + 5?',
    answers: ['−4', '3', '5', '9'],
    correct: 0,
    why: {
      uz: 'f(x) = (x − 3)² − 4, eng kichik qiymat −4. 3 esa x ning qiymati: savol nimani so‘raganini oxirida yana o‘qing.',
      ru: 'f(x) = (x − 3)² − 4, наименьшее значение −4. А 3 это значение x: в конце перечитайте, что именно спрашивают.',
      en: 'f(x) = (x − 3)² − 4, so the minimum is −4. The 3 is where it happens: reread what the question asks for.',
    },
  },
]

export function SatDemo() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const current = QUESTIONS.at(index)

  if (!current)
    return (
      <>
        <h3 role="status">
          {t({ uz: 'Natija', ru: 'Результат', en: 'Your result' })}: {score} / {QUESTIONS.length}
        </h3>
        <button
          type="button"
          className="demo-button"
          onClick={() => {
            setIndex(0)
            setScore(0)
          }}
        >
          {t({ uz: 'Qaytadan', ru: 'Ещё раз', en: 'Try again' })}
        </button>
      </>
    )

  const { question, answers, correct, why } = current
  return (
    <>
      <h3>
        {t({ uz: 'SAT uslubidagi savol', ru: 'Вопрос в стиле SAT', en: 'SAT-style question' })} {index + 1} / {QUESTIONS.length}
      </h3>
      <p className="question" lang="en">
        {question}
      </p>
      <div className="answers">
        {answers.map((answer, number) => (
          <button
            key={answer}
            type="button"
            disabled={chosen !== null}
            className={chosen === null ? undefined : number === correct ? 'right' : number === chosen ? 'wrong' : undefined}
            onClick={() => {
              setChosen(number)
              if (number === correct) setScore(score + 1)
            }}
          >
            <b>{'ABCD'[number]}</b> {answer}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <div role="status">
          <p>
            <b>
              {chosen === correct
                ? t({ uz: 'To‘g‘ri.', ru: 'Верно.', en: 'Correct.' })
                : t({ uz: 'Bu safar emas.', ru: 'Не в этот раз.', en: 'Not this time.' })}
            </b>{' '}
            {t(why)}
          </p>
          <button
            type="button"
            className="demo-button"
            onClick={() => {
              setIndex(index + 1)
              setChosen(null)
            }}
          >
            {t({ uz: 'Davom etish', ru: 'Дальше', en: 'Continue' })}
          </button>
        </div>
      )}
    </>
  )
}
