import type { ComponentProps } from 'react'
import { srcSetOf } from '../images'

type Props = ComponentProps<'img'> & {
  src: string
  /** Rasm ekranda qancha joy egallaydi: "(max-width: 699px) 100vw, 480px". */
  sizes: string
}

/** Bazadan kelgan rasm. Telefonga kichigi, katta ekranga kattasi yuklanadi. */
export const SiteImage = ({ src, sizes, ...props }: Props) => {
  const srcSet = srcSetOf(src)
  return <img {...props} srcSet={srcSet} sizes={srcSet && sizes} src={src} />
}
