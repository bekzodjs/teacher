import { useEffect, useRef, type SyntheticEvent } from 'react'
import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { SiteImage } from './SiteImage'

/** Rasmning eni bo‘yiga nisbati styles.css ga beriladi. */
const saveRatio = ({ currentTarget: image }: SyntheticEvent<HTMLImageElement>) => {
  if (image.naturalHeight) image.style.setProperty('--ratio', String(image.naturalWidth / image.naturalHeight))
}

export function DocumentDialog({ src, title, onClose }: Picture & { onClose: () => void }) {
  const { ui } = useContent()
  const { t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <SiteImage sizes="92vw" src={src} alt={title} onLoad={saveRatio} />
      <button type="button" className="btn" onClick={onClose}>
        {t(ui.buttons.close)}
      </button>
    </dialog>
  )
}
