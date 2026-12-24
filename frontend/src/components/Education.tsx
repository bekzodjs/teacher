import { columns } from '../columns'
import type { Picture, University } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'
import { Photo } from './Photo'
import { SiteImage } from './SiteImage'

export function Education({ onOpen }: { onOpen: (picture: Picture) => void }) {
  const { education } = useContent()
  const { t } = useLanguage()
  const languages = t(education.languages)
  const { courses, photos } = education
  // Bitta surat kurslar yonida turadi, ko‘p bo‘lsa alohida qatorda.
  const beside = courses.length > 0 && photos.length === 1
  return (
    <section className="uni" id="talim">
      <div className="wrap">
        <div className="head">
          <h2>{t(education.title)}</h2>
          {languages && (
            <p className="langs">
              <b>{t({ uz: 'Tillar:', ru: 'Языки:', en: 'Languages:' })}</b> {languages}
            </p>
          )}
        </div>
        <ul className="grid unis" style={columns(education.universities.length)}>
          {education.universities.map(({ photo, logo, current, status, name, field, text, credit }, index) => (
            <li key={index} className={photo ? undefined : 'no-pic'}>
              {photo && <SiteImage className="pic" sizes="(max-width: 899px) 92vw, 600px" src={photo} alt={t(name)} loading="lazy" />}
              <div className={logo ? 'body with-logo' : 'body'}>
                {logo && <SiteImage className="logo-u" sizes="72px" src={logo} alt="" loading="lazy" />}
                <span className={current ? 'tag g' : 'tag'}>{t(status)}</span>
                <h3>{t(name)}</h3>
                <p>
                  <b>{t(field)}</b> {t(text)}
                </p>
                {photo && credit.author && <Credit {...credit} />}
              </div>
            </li>
          ))}
        </ul>
        {(courses.length > 0 || photos.length > 0) && (
          <div className={beside ? 'training beside' : 'training'}>
            {courses.length > 0 && (
              <div>
                <h3>{t({ uz: 'Kurslar va malaka oshirish', ru: 'Курсы и повышение квалификации', en: 'Courses and professional development' })}</h3>
                <ul className="courses">
                  {courses.map(({ title, place, text }, index) => (
                    <li key={index}>
                      <Icon name="book" />
                      <div>
                        <b>{t(title)}</b>
                        <span>{t(place)}</span>
                        <p>{t(text)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {photos.length > 0 && (
              <div className="grid gallery" style={columns(photos.length)}>
                {photos.map((photo, index) => (
                  <Photo key={index} {...photo} onOpen={onOpen} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function Credit({ author, source, license, licenseUrl }: University['credit']) {
  const { t } = useLanguage()
  const label = t({ uz: 'Surat', ru: 'Фото', en: 'Photo' })
  return (
    <small className="credit">
      {source ? (
        <a href={source} target="_blank" rel="noopener">
          {label}
        </a>
      ) : (
        label
      )}
      : {author}
      {license && ', '}
      {licenseUrl ? (
        <a href={licenseUrl} target="_blank" rel="noopener">
          {license}
        </a>
      ) : (
        license
      )}
      , {t({ uz: 'kesilgan', ru: 'обрезано', en: 'cropped' })}
    </small>
  )
}
