import type { Method } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Contact } from './Contact'
import { methodDemos } from './demos/methods'
import { Icon } from './Icon'
import { MethodCards } from './Methods'
import { MethodScene } from './MethodScene'
import { HomeLink } from './SiteLink'
import '../subject.css'

/** Metodning o‘z sahifasi. Tuzilishi fan sahifasi bilan bir xil, ranglari styles/method-page.css da. */
export function MethodPage({ method }: { method: Method }) {
  const { methods, ui } = useContent()
  const { t } = useLanguage()
  const { art, icon, title, text, details, steps, examples, result } = method
  const Demo = methodDemos[art]

  return (
    <main id="bosh" className={`subject method-page method-${art}`}>
      <div className="subject-top">
        <div className="wrap">
          <div>
            <HomeLink className="back" hash="#metodlar">
              <Icon name="arrow" />
              {t({ uz: 'Orqaga', ru: 'Назад', en: 'Back' })}
            </HomeLink>
            <div className="name">
              <span className="sign" aria-hidden="true">
                <Icon name={icon} />
              </span>
              <div>
                <h1>{t(title)}</h1>
                <p>{t(text)}</p>
              </div>
            </div>
            {t(details) && <p className="about-method">{t(details)}</p>}
            <a className="btn" href="#aloqa">
              <span>{t(ui.buttons.invite)}</span>
              <Icon name="arrow" />
            </a>
          </div>
          <div className="picture">
            <MethodScene name={art} icon={icon} />
          </div>
        </div>
      </div>
      {steps.length > 0 && (
        <section className="wrap">
          <h2>{t({ uz: 'Dars qanday o‘tadi', ru: 'Как проходит урок', en: 'How the lesson goes' })}</h2>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={index}>
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </li>
            ))}
          </ol>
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
      {(examples.length > 0 || t(result)) && (
        <section className="wrap">
          <h2>{t({ uz: 'Fanlarda qo‘llanishi', ru: 'Применение на уроках', en: 'In my subjects' })}</h2>
          <div className="examples">
            {examples.map((example, index) => (
              <div key={index}>
                <h3>{t(example.title)}</h3>
                <p>{t(example.text)}</p>
              </div>
            ))}
            {t(result) && (
              <div className="result">
                <Icon name="check" />
                <h3>{t({ uz: 'O‘quvchiga nima beradi', ru: 'Что получает ученик', en: 'What students gain' })}</h3>
                <p>{t(result)}</p>
              </div>
            )}
          </div>
        </section>
      )}
      <Contact />
      {methods.items.length > 1 && (
        <section className="wrap more-subjects">
          <h2>{t({ uz: 'Boshqa metodlar', ru: 'Другие методы', en: 'Other methods' })}</h2>
          <MethodCards except={method} />
        </section>
      )}
    </main>
  )
}
