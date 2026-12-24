import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage, type Text } from '../i18n'

export function Photo({
  image,
  caption,
  onOpen,
}: {
  image: string
  caption: Text
  onOpen: (picture: Picture) => void
}) {
  const { ui } = useContent()
  const { t } = useLanguage()
  const title = t(caption)
  return (
    <figure>
      <button
        type="button"
        className="photo"
        aria-label={[t(ui.buttons.enlarge), title].filter(Boolean).join(': ')}
        onClick={() => onOpen({ src: image, title })}
      >
        <img src={image} alt={title} loading="lazy" />
      </button>
      {title && <figcaption>{title}</figcaption>}
    </figure>
  )
}
