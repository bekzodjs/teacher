import type { MouseEvent, ReactNode } from 'react'
import { addressOf, useLanguage } from '../i18n'

export const isNewTab = (event: MouseEvent) => event.ctrlKey || event.metaKey || event.shiftKey

type Props = { className?: string; children: ReactNode; onClick?: () => void }

/** Fan yoki metod sahifasiga havola. Sahifa qayta yuklanmasdan ochiladi. */
export function PageLink({ page, onClick, ...props }: Props & { page: string }) {
  const { lang, open } = useLanguage()
  return (
    <a
      {...props}
      href={addressOf({ lang, page })}
      onClick={(event) => {
        onClick?.()
        if (isNewTab(event)) return
        event.preventDefault()
        open(page)
      }}
    />
  )
}

/** Bosh sahifadagi bo‘limga havola: boshqa sahifada turib ham ishlaydi. */
export function HomeLink({ hash, onClick, ...props }: Props & { hash: string }) {
  const { lang, page, open } = useLanguage()
  const home = page === null
  return (
    <a
      {...props}
      href={home ? hash : addressOf({ lang, page: null }) + hash}
      onClick={(event) => {
        onClick?.()
        if (home || isNewTab(event)) return
        event.preventDefault()
        open(null, hash)
      }}
    />
  )
}
