const files = import.meta.glob<string>('../logos/*.svg', { eager: true, query: '?url', import: 'default' })
const logo = (name: string) => files[`../logos/${name}.svg`]

/** Texnologiyaning o‘z logosi bormi: bunday fanlar alohida qatorda chiqadi. */
export const hasLogo = (art: string) => Boolean(logo(art))

export function TechLogo({ name }: { name: string }) {
  return (
    <span className={`logos logo-${name}`} aria-hidden="true">
      <img src={logo(name)} alt="" loading="lazy" />
      {name === 'git' && <img src={logo('github')} alt="" loading="lazy" />}
    </span>
  )
}
