import { columns } from '../columns'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { CvButton } from './CvButton'

export function Experience() {
  const { experience } = useContent()
  const { t } = useLanguage()
  const { title, jobs, cvTitle, cvText } = experience
  return (
    <section className="path wrap" id="tajriba">
      {jobs.length > 0 && (
        <>
          <h2>{t(title)}</h2>
          <ol className="grid jobs" style={columns(jobs.length)}>
            {jobs.map(({ when, role, place, text, link }, index) => (
              <li key={index}>
                <span className="when">{t(when)}</span>
                <h3>{t(role)}</h3>
                <span className="at">{t(place)}</span>
                <p>{t(text)}</p>
                {link && (
                  <a className="job-document" href={link} target="_blank" rel="noopener">
                    {t({ uz: 'Ish joyidan hujjat', ru: 'Документ с места работы', en: 'Employment document' })}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </>
      )}
      <div className="cv">
        <div>
          <h2>{t(cvTitle)}</h2>
          <p>{t(cvText)}</p>
        </div>
        <CvButton variant="gold" />
      </div>
    </section>
  )
}
