import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'

export function CvButton({ variant }: { variant: 'line' | 'gold' }) {
  const { person, ui } = useContent()
  const { t } = useLanguage()
  const uploaded = person.cv.startsWith('/uploads/')
  return (
    <a
      className={`btn ${variant}`}
      href={person.cv}
      download={uploaded ? `${person.name}.pdf` : undefined}
      target="_blank"
      rel="noopener"
    >
      <Icon name="down" />
      <span>{t(ui.buttons.downloadCv)}</span>
    </a>
  )
}
