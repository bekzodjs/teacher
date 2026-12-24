import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content-context'
import { addressOf, LANGS, useLanguage } from '../i18n'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { HomeLink, isNewTab } from './SiteLink'
import { ThemeSwitch } from './ThemeSwitch'

export function Header() {
  const { experience, methods, reviews, subjects, ui } = useContent()
  const { lang, page, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)

  // Ochiq menyu Esc bosilganda yoki tashqarisiga tegilganda yopiladi.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const onTap = (event: PointerEvent) =>
      !header.current?.contains(event.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onTap)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onTap)
    }
  }, [open])

  const nav = [
    { id: 'haqimda', label: ui.nav.about },
    ...(subjects.items.length ? [{ id: 'fanlar', label: ui.nav.subjects }] : []),
    ...(methods.items.length ? [{ id: 'metodlar', label: ui.nav.methods }] : []),
    { id: 'natija', label: ui.nav.scores },
    ...(reviews.items.length ? [{ id: 'fikrlar', label: ui.nav.reviews }] : []),
    { id: 'talim', label: ui.nav.education },
    ...(experience.jobs.length ? [{ id: 'tajriba', label: ui.nav.experience }] : []),
    { id: 'sertifikat', label: ui.nav.certificates },
    { id: 'aloqa', label: ui.nav.contact },
  ]

  return (
    <header ref={header}>
      <div className="wrap">
        <Logo />
        <nav id="nav" className={open ? 'open' : undefined}>
          {nav.map(({ id, label }) => (
            <HomeLink key={id} hash={`#${id}`} onClick={() => setOpen(false)}>
              {t(label)}
            </HomeLink>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Til / Язык / Language">
          {LANGS.map((value) => (
            <a
              key={value}
              href={addressOf({ lang: value, page })}
              hrefLang={value}
              aria-current={lang === value || undefined}
              onClick={(event) => {
                // Ctrl yoki Cmd bilan bosilsa, brauzer yangi oynada ochaversin.
                if (isNewTab(event)) return
                event.preventDefault()
                if (value !== lang) setLang(value)
              }}
            >
              {value.toUpperCase()}
            </a>
          ))}
        </div>
        <ThemeSwitch />
        <button
          id="menu"
          type="button"
          aria-label={t({ uz: 'Menyu', ru: 'Меню', en: 'Menu' })}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name="menu" />
        </button>
      </div>
    </header>
  )
}
