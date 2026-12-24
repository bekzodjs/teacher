import { useEffect, useRef, useState } from 'react'
import type { Plan, Subject } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'
import { planTexts, planWeeks } from './plan'
import { isTech } from './SubjectCards'
import { TechLogo } from './TechLogo'

/** `docker ps` kabi buyruqlar matnda ajralib turadi. */
function Line({ text }: { text: string }) {
  // Yopilmay qolgan belgi keyingi matnni kodga aylantirmaydi.
  return text.split(/`([^`]+)`/).map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))
}

/** Fanning kunma-kun rejasi: haftalar, yakuniy loyiha va belgilab boriladigan checkpointlar. */
export function PlanDialog({ subject, plan, onClose }: { subject: Subject; plan: Plan; onClose: () => void }) {
  const { ui } = useContent()
  const { t } = useLanguage()
  const { title, art } = subject
  const dialog = useRef<HTMLDialogElement>(null)
  const words = planTexts(plan)
  const goal = t(plan.projectTitle)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="plan"
      aria-labelledby="reja"
      onCancel={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <header>
        {isTech(subject) && <TechLogo name={art} />}
        <div>
          <h2 id="reja">
            {t(title)}: {t({ uz: 'kunma-kun reja', ru: 'план по дням', en: 'day-by-day plan' })}
          </h2>
          <p>{t(words.summary)}</p>
        </div>
        <button type="button" className="plan-close" aria-label={t(ui.buttons.close)} onClick={onClose}>
          <Icon name="plus" />
        </button>
      </header>
      <div className="plan-body">
        {planWeeks(plan).map((week, index) => (
          <section key={index}>
            <div className="week-name">
              <h3>
                {t({ uz: `${index + 1}-hafta`, ru: `Неделя ${index + 1}`, en: `Week ${index + 1}` })}: {t(week.title)}
              </h3>
              <span>
                {week.first === week.last
                  ? t({ uz: `${week.first}-kun`, ru: `День ${week.first}`, en: `Day ${week.first}` })
                  : t({
                      uz: `${week.first}–${week.last}-kun`,
                      ru: `Дни ${week.first}–${week.last}`,
                      en: `Days ${week.first}–${week.last}`,
                    })}
              </span>
            </div>
            {t(week.goal) && (
              <p className="goal">
                <b>{t({ uz: 'Maqsad:', ru: 'Цель:', en: 'Goal:' })}</b> {t(week.goal)}
              </p>
            )}
            <table>
              <thead>
                <tr>
                  <th scope="col">{t({ uz: 'Kun', ru: 'День', en: 'Day' })}</th>
                  <th scope="col">{t({ uz: 'Mavzu', ru: 'Тема', en: 'Topic' })}</th>
                </tr>
              </thead>
              <tbody>
                {week.days.map(({ text }, number) => (
                  <tr key={number}>
                    <th scope="row">{week.first + number}</th>
                    <td>
                      <Line text={t(text)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
        {(goal || plan.project.length > 0) && (
          <section className="final">
            <h3>{t({ uz: 'Yakuniy loyiha', ru: 'Итоговый проект', en: 'Final project' })}</h3>
            <p>{t(words.project)}</p>
            {goal && (
              <h4>
                <Line text={goal} />
              </h4>
            )}
            <ul>
              {plan.project.map(({ text }, index) => (
                <li key={index}>
                  <Icon name="check" />
                  <span>
                    <Line text={t(text)} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <Checkpoints subject={title.uz} items={plan.checkpoints} />
        <p className="plan-note">
          {t({
            uz: 'Kunlar soni taxminiy: o‘quvchining darajasi va mashqqa ajratgan vaqtiga qarab o‘zgaradi.',
            ru: 'Срок примерный: он зависит от уровня ученика и времени на практику.',
            en: 'The number of days is approximate: it depends on the student’s level and practice time.',
          })}
        </p>
      </div>
    </dialog>
  )
}

/** Belgilar faqat shu brauzerda saqlanadi: serverga hech narsa yuborilmaydi. */
function useSavedTicks(key: string) {
  const [ticks, setTicks] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })
  function toggle(name: string) {
    const next = ticks.includes(name) ? ticks.filter((item) => item !== name) : [...ticks, name]
    setTicks(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Brauzer saqlashga ruxsat bermasa, belgilar sahifa yopilguncha turadi.
    }
  }
  return [ticks, toggle] as const
}

function Checkpoints({ subject, items }: { subject: string; items: Plan['checkpoints'] }) {
  const { t } = useLanguage()
  const [ticks, toggle] = useSavedTicks(`reja: ${subject}`)
  // Belgi o‘zbekcha matn bilan saqlanadi: til yoki tartib o‘zgarsa ham joyida qoladi.
  // Bir xil yozilgan ikkitasi alohida belgilanadi.
  const names = items.map(({ text: { uz } }, index) => {
    const same = items.slice(0, index).filter(({ text }) => text.uz === uz).length
    return same ? `${uz} (${same + 1})` : uz
  })
  const done = names.filter((name) => ticks.includes(name)).length
  if (!names.length) return null
  const percent = Math.round((done / names.length) * 100)
  const label = t({
    uz: `${names.length} ta muhim checkpoint`,
    ru: `Контрольные точки: ${names.length}`,
    en: `${names.length} key checkpoints`,
  })

  return (
    <section className="progress">
      <h3>{t({ uz: 'Kundalik progressni belgilab boring', ru: 'Отмечайте прогресс каждый день', en: 'Track your progress every day' })}</h3>
      <div className="progress-top">
        <b>{label}</b>
        <span>{percent}%</span>
      </div>
      <progress max={names.length} value={done} aria-label={label} />
      <ul>
        {names.map((name, index) => (
          <li key={name}>
            <label>
              <input type="checkbox" checked={ticks.includes(name)} onChange={() => toggle(name)} />
              <span>
                <Line text={t(items[index].text)} />
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p aria-live="polite">
        {done === names.length
          ? t({ uz: 'Hammasi bajarildi. Barakalla!', ru: 'Всё выполнено. Молодец!', en: 'All done. Well done!' })
          : t({
              uz: `${done} / ${names.length} bajarildi`,
              ru: `Выполнено ${done} из ${names.length}`,
              en: `${done} of ${names.length} done`,
            })}
      </p>
    </section>
  )
}
