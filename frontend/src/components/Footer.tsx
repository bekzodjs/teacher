import { useContent } from '../content-context'
import { Logo } from './Logo'

export function Footer() {
  const { person } = useContent()
  const links = [
    { label: 'Telegram', href: `https://t.me/${person.telegram}` },
    ...(person.instagram
      ? [{ label: 'Instagram', href: `https://www.instagram.com/${person.instagram}/` }]
      : []),
    ...(person.linkedin
      ? [{ label: 'LinkedIn', href: `https://www.linkedin.com/in/${person.linkedin}/` }]
      : []),
    ...(person.github ? [{ label: 'GitHub', href: `https://github.com/${person.github}` }] : []),
  ]
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <ul>
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
