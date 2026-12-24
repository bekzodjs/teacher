import { useEffect, useState } from 'react'
import { fetchVersions, restoreVersion, type Version } from '../api'
import { formatDate } from './format-date'
import type { Section, Values } from './schema'

type Props = {
  section: Section
  token: string
  current: Values
  onRestored: (values: Values) => void
  onError: (reason: unknown) => void
}

/** Ikki holat orasida qaysi maydonlar farq qilishini aytadi. */
const changedFields = (section: Section, before: Values, after: Values) =>
  section.fields
    .filter(({ key }) => JSON.stringify(before[key]) !== JSON.stringify(after[key]))
    .map(({ label }) => label)
    .join(', ')

export function Versions({ section, token, current, onRestored, onError }: Props) {
  const [versions, setVersions] = useState<Version<Values>[] | null>(null)
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    fetchVersions<Values>(token, section.key)
      .then((list) => active && setVersions(list))
      .catch((reason) => active && onError(reason))
    return () => {
      active = false
    }
  }, [token, section.key])

  async function restore(id: number) {
    setBusy(true)
    try {
      onRestored(await restoreVersion<Values>(token, section.key, id))
    } catch (reason) {
      setBusy(false)
      onError(reason)
    }
  }

  if (!versions) return <p className="versions soft">Yuklanyapti…</p>
  if (!versions.length)
    return (
      <p className="versions soft">
        Hali avvalgi holat yo‘q. Shu bo‘limni saqlaganingizda oldingisi shu yerda qoladi.
      </p>
    )
  return (
    <ul className="versions">
      {versions.map((version, index) => (
        <li key={version.id}>
          <div>
            <b>{formatDate(version.replacedAt)} dagi saqlashdan oldingi holat</b>
            <span className="help">
              O‘sha safar o‘zgargan:{' '}
              {changedFields(section, version.data, versions[index - 1]?.data ?? current) || 'tartib'}
            </span>
          </div>
          {confirmId === version.id ? (
            <>
              <button
                type="button"
                className="btn small"
                disabled={busy}
                onClick={() => restore(version.id)}
              >
                {busy ? 'Qaytarilyapti…' : 'Ha, saytga qaytarish'}
              </button>
              <button
                type="button"
                className="btn line small"
                disabled={busy}
                onClick={() => setConfirmId(null)}
              >
                Yo‘q
              </button>
            </>
          ) : (
            <button type="button" className="btn line small" onClick={() => setConfirmId(version.id)}>
              Qaytarish
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
