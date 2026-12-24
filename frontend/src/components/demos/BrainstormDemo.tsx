import { useState, type FormEvent } from 'react'
import { useLanguage, type Text } from '../../i18n'
import { Icon } from '../Icon'

type Idea = { id: number; text: Text | string; votes: number }
const START: Idea[] = [
  { id: 1, text: { uz: 'Qadam bilan o‘lchash', ru: 'Измерить шагами', en: 'Measure it in steps' }, votes: 0 },
  { id: 2, text: { uz: 'Xaritadan masshtab bilan topish', ru: 'Найти по карте с масштабом', en: 'Use a map and its scale' }, votes: 0 },
  { id: 3, text: { uz: 'To‘g‘ri to‘rtburchaklarga bo‘lish', ru: 'Разбить на прямоугольники', en: 'Split it into rectangles' }, votes: 0 },
]
const MOST = 12

export function BrainstormDemo() {
  const { t } = useLanguage()
  const [ideas, setIdeas] = useState(START)
  const [draft, setDraft] = useState('')
  const best = ideas.reduce((top, idea) => (idea.votes > top.votes ? idea : top))
  const show = (text: Text | string) => (typeof text === 'string' ? text : t(text))

  const add = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setIdeas([...ideas, { id: ideas.length + 1, text, votes: 0 }])
    setDraft('')
  }
  const vote = (id: number) =>
    setIdeas(ideas.map((idea) => (idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea)))

  return (
    <>
      <h3>
        {t({
          uz: 'Maktab hovlisining yuzini lentasiz qanday o‘lchaymiz?',
          ru: 'Как измерить площадь школьного двора без рулетки?',
          en: 'How can we measure the school yard without a tape measure?',
        })}
      </h3>
      <form className="idea-form" onSubmit={add}>
        <input
          value={draft}
          maxLength={60}
          aria-label={t({ uz: 'Sizning fikringiz', ru: 'Ваша идея', en: 'Your idea' })}
          placeholder={t({ uz: 'Sizning fikringiz', ru: 'Ваша идея', en: 'Your idea' })}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button className="demo-button" disabled={ideas.length >= MOST}>
          {t({ uz: 'Doskaga yozish', ru: 'На доску', en: 'Put it on the board' })}
        </button>
      </form>
      <ul className="ideas">
        {ideas.map(({ id, text, votes }) => (
          <li key={id} className={votes > 0 && id === best.id ? 'best' : undefined}>
            <span>{show(text)}</span>
            <button
              type="button"
              aria-label={`${t({ uz: 'Ovoz berish', ru: 'Голосовать', en: 'Vote' })}: ${show(text)}`}
              onClick={() => vote(id)}
            >
              <Icon name="up" />
              {votes}
            </button>
          </li>
        ))}
      </ul>
      <p role="status">
        {best.votes > 0
          ? `${t({ uz: 'Hozircha eng kuchli fikr', ru: 'Пока лидирует', en: 'Leading idea' })}: ${show(best.text)}`
          : t({
              uz: 'Fikr qo‘shing, keyin eng foydalisiga ovoz bering.',
              ru: 'Добавьте идею, затем проголосуйте за самую полезную.',
              en: 'Add an idea, then vote for the most useful one.',
            })}
      </p>
    </>
  )
}
