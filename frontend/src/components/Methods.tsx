import type { Method } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { methodPages } from '../pages'
import { Icon } from './Icon'
import { MethodScene } from './MethodScene'
import { PageLink } from './SiteLink'

export function Methods() {
  const { methods } = useContent()
  const { t } = useLanguage()
  if (!methods.items.length) return null
  return (
    <section className="wrap" id="metodlar">
      <div className="methods-panel">
        <h2>{t(methods.title)}</h2>
        <p>{t(methods.text)}</p>
        <MethodCards />
      </div>
    </section>
  )
}

export function MethodCards({ except }: { except?: Method }) {
  const { methods, ui } = useContent()
  const { t } = useLanguage()
  return (
    <ul className="methods">
      {methodPages(methods.items)
        .filter(({ item }) => item !== except)
        .map(({ page, item: { art, icon, title, text } }, index) => (
          <li key={index} className={page ? `method-${art} opens` : `method-${art}`}>
            <MethodScene name={art} icon={icon} />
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
  )
}
