import type { Subject } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { subjectPages } from '../pages'
import { SubjectArt } from './Art'
import { Icon } from './Icon'
import { PageLink } from './SiteLink'
import { hasLogo, TechLogo } from './TechLogo'
import { SiteImage } from './SiteImage'

export const isTech = ({ art, image }: Subject) => !image && hasLogo(art)

/** Asosiy fanlar rasmli kartada, texnologiyalar logosi bilan ixcham qatorda. */
export function SubjectCards({ except }: { except?: Subject }) {
  const { subjects, ui } = useContent()
  const { t } = useLanguage()
  const pages = subjectPages(subjects.items).filter(({ item }) => item !== except)
  const main = pages.filter(({ item }) => !isTech(item))
  const tech = pages.filter(({ item }) => isTech(item))

  return (
    <>
      {main.length > 0 && (
        <ul className="cards">
          {main.map(({ page, item: { art, image, title, text } }, index) => (
            <li key={index} className={page ? 'opens' : undefined}>
              {image ? <SiteImage sizes="(max-width: 899px) 50vw, 300px" src={image} alt="" loading="lazy" /> : <SubjectArt name={art} />}
              <div>
                <h3>{page ? <PageLink page={page}>{t(title)}</PageLink> : t(title)}</h3>
                <p>{t(text)}</p>
                {page && (
                  <span className="more" aria-hidden="true">
                    {t(ui.buttons.open)}
                    <Icon name="arrow" />
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {tech.length > 0 && (
        <>
          {t(subjects.techTitle) && <h2 className="tech-title">{t(subjects.techTitle)}</h2>}
          <ul className="tech">
            {tech.map(({ page, item: { art, title, text } }, index) => (
              <li key={index} className={page ? 'opens' : undefined}>
                <TechLogo name={art} />
                <div>
                  <h3>{page ? <PageLink page={page}>{t(title)}</PageLink> : t(title)}</h3>
                  <p>{t(text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
