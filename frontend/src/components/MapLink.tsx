import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'

/** Joy nomi. Bosilganda /admin da yozilgan xarita yangi oynada ochiladi. */
export function MapLink({ children }: { children: string }) {
  const { map } = useContent().person
  const { t } = useLanguage()
  const place = (
    <>
      <Icon name="pin" />
      <span>{children}</span>
    </>
  )
  if (!map) return <div className="place">{place}</div>
  const hint = t({ uz: 'Xaritada ochish', ru: 'Открыть на карте', en: 'Open on the map' })
  return (
    <a className="place" href={map} target="_blank" rel="noopener" title={hint} aria-label={`${children}. ${hint}`}>
      {place}
    </a>
  )
}
