import { useLanguage } from '../i18n'
import { setTheme, useTheme } from '../theme'
import { Icon } from './Icon'

/** Oy va quyosh: qaysi biri to‘ldirilgani CSS da hal bo‘ladi, shuning uchun sahifa ochilganda miltillamaydi. */
export function ThemeSwitch() {
  const { t } = useLanguage()
  const dark = useTheme() === 'dark'
  return (
    <button
      className="theme"
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={t({ uz: 'Tungi rejim', ru: 'Тёмная тема', en: 'Dark mode' })}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      <Icon name="moon" />
      <Icon name="sun" />
    </button>
  )
}
