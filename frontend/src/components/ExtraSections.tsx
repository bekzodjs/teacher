import { columns } from '../columns'
import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { SiteImage } from './SiteImage'

export function ExtraSections({ onOpen }: { onOpen: (picture: Picture) => void }) {
  const { extra, ui } = useContent()
  const { t } = useLanguage()
  return extra.sections.map((section, index) => (
    <section key={index} className="extra wrap">
      <h2>{t(section.title)}</h2>
      {t(section.text) && <p className="soft intro">{t(section.text)}</p>}
      <ul className="grid tiles" style={columns(section.cards.length)}>
        {section.cards.map(({ title, text, image, link }, cardIndex) => (
          <li key={cardIndex}>
            {image && (
              <button
                type="button"
                className="photo"
                aria-label={`${t(ui.buttons.enlarge)}: ${t(title)}`}
                onClick={() => onOpen({ src: image, title: t(title) })}
              >
                <SiteImage sizes="(max-width: 699px) 90vw, 400px" src={image} alt="" loading="lazy" />
              </button>
            )}
            <div>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
              {link && (
                <a href={link} target="_blank" rel="noopener">
                  {t(ui.buttons.open)}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  ))
}
