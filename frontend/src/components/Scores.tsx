import { columns } from '../columns'
import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'
import { OpenDocument } from './OpenDocument'
import { SiteImage } from './SiteImage'

const BANDS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

export function Scores({ onOpen }: { onOpen: (picture: Picture) => void }) {
  const { sat, ielts, others } = useContent().scores
  const { t } = useLanguage()
  const satPercent = ((sat.score - sat.min) / (sat.max - sat.min)) * 100

  return (
    <section className="score" id="natija">
      <div className="wrap">
        <div>
          <h2>{t(sat.title)}</h2>
          <div className="num">
            {sat.score}
            <small>/ {sat.max}</small>
          </div>
          <div className="bar" aria-hidden="true">
            <i style={{ width: `${satPercent}%` }} />
          </div>
          <div className="ends" aria-hidden="true">
            <span>{sat.min}</span>
            <span>{sat.max}</span>
          </div>
          <p>{t(sat.text)}</p>
          <div className="report">
            {sat.image && (
              <button
                type="button"
                className="paper"
                onClick={() => onOpen({ src: sat.image, title: t(sat.title) })}
              >
                <SiteImage sizes="(max-width: 699px) 90vw, 400px" src={sat.image} alt={t(sat.title)} loading="lazy" />
              </button>
            )}
            <div>
              <b className="big">{t(sat.percentile)}</b>
              <p>{t(sat.percentileText)}</p>
            </div>
          </div>
          {sat.link && (
            <a className="btn gold" href={sat.link} target="_blank" rel="noopener">
              <Icon name="medal" />
              <span>{t(sat.button)}</span>
            </a>
          )}
        </div>
        <div className="ielts">
          <h2>{t(ielts.title)}</h2>
          <div className="num">
            {ielts.score.toFixed(1)}
            <small>/ {BANDS.length}</small>
          </div>
          <div className="bar" aria-hidden="true">
            {BANDS.map((band) => (
              <i key={band} className={band <= ielts.score ? 'on' : undefined} />
            ))}
          </div>
          <div className="ends" aria-hidden="true">
            <span>1</span>
            <span>9</span>
          </div>
          <ul className="skills">
            {ielts.skills.map(({ name, score }, index) => (
              <li key={index}>
                {name}
                <b>{score.toFixed(1)}</b>
              </li>
            ))}
          </ul>
          <p>{t(ielts.text)}</p>
          {ielts.image && (
            <button
              type="button"
              className="btn gold"
              onClick={() => onOpen({ src: ielts.image, title: t(ielts.title) })}
            >
              <Icon name="globe" />
              <span>{t(ielts.button)}</span>
            </button>
          )}
        </div>
        {others.length > 0 && (
          <ul className="grid others" style={columns(others.length)}>
            {others.map(({ name, score, max, text, image, link }, index) => (
              <li key={index}>
                <OpenDocument image={image} link={link} title={t(name)} className="exam-card" onOpen={onOpen}>
                  <span className="exam">{t(name)}</span>
                  <b className="big">
                    {score}
                    {max && <small>/ {max}</small>}
                  </b>
                  <span>{t(text)}</span>
                </OpenDocument>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
