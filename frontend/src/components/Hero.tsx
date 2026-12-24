import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { PORTRAIT_SIZES } from '../images'
import { Formulas, HeroShapes } from './Art'
import { CvButton } from './CvButton'
import { Icon } from './Icon'
import { MapLink } from './MapLink'
import { SiteImage } from './SiteImage'

export function Hero() {
  const { hero, person, scores, ui } = useContent()
  const { t } = useLanguage()
  const { sat, ielts } = scores
  return (
    <div className="hero">
      <HeroShapes />
      <div className="wrap">
        <div>
          <h1>{t(hero.title)}</h1>
          <p className="lead">{t(hero.lead)}</p>
          <div className="acts">
            <a className="btn" href="#aloqa">
              <Icon name="send" />
              <span>{t(ui.buttons.invite)}</span>
            </a>
            <CvButton variant="line" />
          </div>
          <ul className="facts">
            {hero.facts.map(({ icon, text }, index) => (
              <li key={index}>
                {icon === 'pin' ? (
                  <MapLink>{t(text)}</MapLink>
                ) : (
                  <>
                    <Icon name={icon} />
                    <span>{t(text)}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="scene">
          <Formulas />
          <div className="arch">
            <SiteImage sizes={PORTRAIT_SIZES} src={person.portrait} alt={`${person.name}, ${t(person.role)}`} fetchPriority="high" />
          </div>
          <div className="tile">
            <b>
              {sat.score}
              <small>/ {sat.max}</small>
            </b>
            <span>SAT Math</span>
          </div>
          <div className="tile b">
            <b>{ielts.score.toFixed(1)}</b>
            <span>IELTS</span>
          </div>
          <div className="plate">
            <b>{person.name}</b>
            <span>{t(person.role)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
