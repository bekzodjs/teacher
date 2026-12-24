import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { CapAndBook, Wave } from './CertificateArt'
import { Icon } from './Icon'
import { OpenDocument } from './OpenDocument'
import { SiteImage } from './SiteImage'

/** Shundan ko‘p sertifikat tor ustunga sig‘maydi: ro‘yxat butun kenglikni egallaydi. */
const MANY = 6

export function Certificates({ onOpen }: { onOpen: (picture: Picture) => void }) {
  const { certificates, ui } = useContent()
  const { t } = useLanguage()
  const { cover, coverTitle, coverText, coverLogo, motto, items } = certificates
  const coverName = t(coverTitle) || t(certificates.title)

  return (
    <section className="proof" id="sertifikat">
      <Wave />
      <div className={items.length > MANY ? 'wrap many' : 'wrap'}>
        <div className={cover ? 'certs' : 'certs no-cover'}>
          {cover && (
            <div>
              <button id="zoom" type="button" onClick={() => onOpen({ src: cover, title: coverName })}>
                <SiteImage sizes="(max-width: 440px) 90vw, 400px" src={cover} alt={coverName} loading="lazy" />
                <span>
                  <Icon name="search" />
                  {t(ui.buttons.enlarge)}
                </span>
              </button>
              {(coverLogo || t(coverTitle)) && (
                <div className="cover-name">
                  {coverLogo && <SiteImage sizes="48px" src={coverLogo} alt="" loading="lazy" />}
                  {t(coverTitle) && <h3>{t(coverTitle)}</h3>}
                </div>
              )}
              {t(coverText) && <p>{t(coverText)}</p>}
            </div>
          )}
          <div className="proof-list">
            <div className="proof-head">
              <h2>{t(certificates.title)}</h2>
              <CapAndBook />
            </div>
            <ul>
              {items.map(({ icon, image, link, title, text }, index) => (
                <li key={index}>
                  <OpenDocument image={image} link={link} title={t(title)} onOpen={onOpen}>
                    <Icon name={icon} />
                    <span>
                      <b>{t(title)}</b>
                      <span>{t(text)}</span>
                    </span>
                  </OpenDocument>
                </li>
              ))}
            </ul>
            {t(motto) && <p className="motto">{t(motto)}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
