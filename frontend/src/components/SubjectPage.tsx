import { useState } from 'react'
import type { Subject } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Contact } from './Contact'
import { demos } from './demos'
import { Icon } from './Icon'
import { HomeLink } from './SiteLink'
import { planDays, planTexts } from './plan'
import { PlanDialog } from './PlanDialog'
import { isTech, SubjectCards } from './SubjectCards'
import { SubjectScene } from './SubjectScene'
import { TechLogo } from './TechLogo'
import '../subject.css'
import { SiteImage } from './SiteImage'

/** Fan nomi yonidagi belgi. Texnologiyalarda uning o‘rnida logo turadi. */
const SIGNS: Partial<Record<string, string>> = { maths: 'x²', informatics: '01', sat: 'SAT', programming: '</>' }

/** Fanning o‘z sahifasi: ranglari subject.css da, jonli misoli demos/ da. */
export function SubjectPage({ subject }: { subject: Subject }) {
  const { subjects, ui } = useContent()
  const { t } = useLanguage()
  const { art, image, title, text, details, facts, topics, result, plan } = subject
  const [planOpen, setPlanOpen] = useState(false)
  const openPlan = () => setPlanOpen(true)
  const days = planDays(plan)
  const words = planTexts(days, plan?.weeks.length ?? 0)
  // O‘z rasmi qo‘yilgan fan tayyor fanlardan emas, unga boshqa fanning misoli tushib qolmasin.
  const Demo = image ? undefined : demos[art]

  return (
    <main id="bosh" className={`subject art-${image ? 'own' : art}`}>
      <div className="subject-top">
        <div className="wrap">
          <div>
            <HomeLink className="back" hash="#fanlar">
              <Icon name="arrow" />
              {t({ uz: 'Orqaga', ru: 'Назад', en: 'Back' })}
            </HomeLink>
            <div className="name">
              {isTech(subject) ? (
                <TechLogo name={art} />
              ) : (
                <span className="sign" aria-hidden="true">
                  {(!image && SIGNS[art]) || <Icon name="book" />}
                </span>
              )}
              <div>
                <h1>{t(title)}</h1>
                <p>{t(text)}</p>
              </div>
            </div>
            {(facts.length > 0 || days > 0) && (
              <ul className="short">
                {days > 0 && (
                  <li className="plan-fact">
                    <button type="button" aria-haspopup="dialog" onClick={openPlan}>
                      <b>{t(words.length)}</b> <span>{t(words.open)}</span>
                      <Icon name="arrow" />
                    </button>
                  </li>
                )}
                {facts.map(({ value, label }, index) => (
                  <li key={index}>
                    <b>{t(value)}</b> <span>{t(label)}</span>
                  </li>
                ))}
              </ul>
            )}
            <a className="btn" href="#aloqa">
              <span>{t(ui.buttons.invite)}</span>
              <Icon name="arrow" />
            </a>
          </div>
          <div className="picture">{image ? <SiteImage sizes="(max-width: 699px) 90vw, 480px" src={image} alt="" /> : <SubjectScene art={art} />}</div>
        </div>
      </div>
      {topics.length > 0 && (
        <section className="wrap">
          <h2>{t({ uz: 'Mavzular', ru: 'Темы', en: 'Topics' })}</h2>
          <ul className="topics">
            {topics.map((topic, index) => (
              <li key={index}>
                <Icon name={topic.icon} />
                <h3>
                  {days > 0 ? (
                    <button type="button" aria-haspopup="dialog" onClick={openPlan}>
                      {t(topic.title)}
                    </button>
                  ) : (
                    t(topic.title)
                  )}
                </h3>
                <p>{t(topic.text)}</p>
              </li>
            ))}
          </ul>
          {days > 0 && (
            <button type="button" className="btn plan-open" aria-haspopup="dialog" onClick={openPlan}>
              <span>{t(words.openAll)}</span>
              <Icon name="arrow" />
            </button>
          )}
        </section>
      )}
      {Demo && (
        <section className="wrap">
          <h2>{t({ uz: 'O‘zingiz sinab ko‘ring', ru: 'Попробуйте сами', en: 'Try it yourself' })}</h2>
          <div className="demo">
            <Demo />
          </div>
        </section>
      )}
      {(t(details) || t(result)) && (
        <section className="wrap lesson">
          {t(details) && (
            <div>
              <h2>{t({ uz: 'Dars haqida', ru: 'О занятиях', en: 'About the lessons' })}</h2>
              <p>{t(details)}</p>
            </div>
          )}
          {t(result) && (
            <div className="result">
              <Icon name="check" />
              <h3>{t({ uz: 'Natija', ru: 'Результат', en: 'The outcome' })}</h3>
              <p>{t(result)}</p>
            </div>
          )}
        </section>
      )}
      <Contact />
      {subjects.items.length > 1 && (
        <section className="wrap more-subjects">
          <h2>{t({ uz: 'Boshqa fanlarim', ru: 'Другие предметы', en: 'My other subjects' })}</h2>
          <SubjectCards except={subject} />
        </section>
      )}
      {plan && planOpen && <PlanDialog subject={subject} plan={plan} onClose={() => setPlanOpen(false)} />}
    </main>
  )
}
