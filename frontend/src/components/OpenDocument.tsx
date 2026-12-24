import type { ReactNode } from 'react'
import type { Picture } from '../content'

type Props = {
  image: string
  link: string
  title: string
  className?: string
  onOpen: (picture: Picture) => void
  children: ReactNode
}

/** Rasmi bor narsa rasmni kattalashtiradi, havolasi bori havolani ochadi, ikkalasi ham yo‘g‘i oddiy matn. */
export function OpenDocument({ image, link, title, className, onOpen, children }: Props) {
  if (image)
    return (
      <button type="button" className={className} onClick={() => onOpen({ src: image, title })}>
        {children}
      </button>
    )
  if (link)
    return (
      <a href={link} className={className} target="_blank" rel="noopener">
        {children}
      </a>
    )
  return <div className={className}>{children}</div>
}
