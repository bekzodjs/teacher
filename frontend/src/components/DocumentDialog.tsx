import { useEffect, useRef } from 'react'
import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { SiteImage } from './SiteImage'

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
      <SiteImage sizes="92vw" src={src} alt={title} />
      <button type="button" className="btn" onClick={onClose}>
        {t(ui.buttons.close)}
      </button>
    </dialog>
  )
}
