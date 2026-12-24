import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

/** index.html dagi kod ham shu nomni o‘qiydi: sahifa chizilishidan oldin tungi ranglarni yoqadi. */
export const THEME_KEY = 'theme'

const listeners = new Set<() => void>()
const root = () => document.documentElement

export const currentTheme = (): Theme => (root().dataset.theme === 'dark' ? 'dark' : 'light')

function apply(theme: Theme) {
  if (theme === 'dark') root().dataset.theme = theme
  else delete root().dataset.theme
  // Telefonda brauzerning tepa qatori ham sahifa rangiga o‘tadi.
  const page = getComputedStyle(root()).getPropertyValue('--cream').trim()
  if (page) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page)
  listeners.forEach((listener) => listener())
}

/** Butun saytning rangini almashtiradi va tanlovni eslab qoladi. */
export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Brauzer xotirani taqiqlagan: rejim faqat shu sahifada ishlaydi.
  }
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  // Hamma rang birga, yumshoq almashadi. Buni bilmaydigan brauzerda darrov almashadi.
  if (document.startViewTransition && !calm) document.startViewTransition(() => apply(theme))
  else apply(theme)
}

function subscribe(listener: () => void) {
  // Boshqa oynada almashtirilsa, bu oyna ham o‘zgaradi.
  const onStorage = ({ key, newValue }: StorageEvent) =>
    key === THEME_KEY && apply(newValue === 'dark' ? 'dark' : 'light')
  listeners.add(listener)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** Server mehmonning tanlovini bilmaydi, shuning uchun tayyor HTML doim kunduzgi. */
export const useTheme = () => useSyncExternalStore(subscribe, currentTheme, () => 'light' as const)
