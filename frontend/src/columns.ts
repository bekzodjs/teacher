import type { CSSProperties } from 'react'

/**
 * Elementlar soniga qarab ustunlar sonini tanlaydi, shunda oxirgi qatorda
 * bitta karta yolg‘iz qolmaydi (4 ta: 2+2, 5 ta: 3+2).
 * Tor ekranda CSS ustunlarni kamaytiradi.
 */
export function columns(count: number): CSSProperties {
  const columnCount = count < 3 ? Math.max(count, 1) : count === 4 ? 2 : 3
  return { '--columns': columnCount } as CSSProperties
}
