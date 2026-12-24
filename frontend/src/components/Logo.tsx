import { useContent } from '../content-context'
import { HomeLink } from './SiteLink'

export function Logo() {
  const { person } = useContent()
  return (
    <HomeLink className="logo" hash="#bosh">
      <img src="/favicon.svg" width="38" height="32" alt="" />
      <span>{person.name}</span>
    </HomeLink>
  )
}
