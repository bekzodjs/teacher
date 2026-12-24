import { useEffect, useState } from 'react'
import { createBackup, fetchBackups, type BackupStatus } from '../api'
import { formatDate } from './format-date'

type Props = { token: string; onError: (reason: unknown) => void }

export function Backups({ token, onError }: Props) {
  const [status, setStatus] = useState<BackupStatus | null>(null)
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')

  useEffect(() => {
    let active = true
    fetchBackups(token)
      .then((loaded) => active && setStatus(loaded))
      .catch((reason) => active && onError(reason))
    return () => {
      active = false
    }
  }, [token])

  async function create() {
    setState('busy')
    try {
      setStatus(await createBackup(token))
      setState('done')
    } catch (reason) {
      setState('idle')
      onError(reason)
    }
  }

  return (
    <div className="backups">
      <h1>Zaxira nusxa</h1>
      <p className="soft">
        Server ishlab turganda sayt ma’lumotlari, xabarlar va yuklangan fayllardan kuniga bir marta o‘zi nusxa
        oladi. Oxirgi 30 ta nusxa saqlanadi.
      </p>
      {status && (
        <dl>
          <dt>Oxirgi nusxa</dt>
          <dd>{status.lastAt ? formatDate(status.lastAt) : 'Hali yo‘q'}</dd>
          <dt>Nusxalar soni</dt>
          <dd>{status.count}</dd>
          <dt>Papka</dt>
          <dd>{status.folder}</dd>
        </dl>
      )}
      <button type="button" className="btn small" disabled={state === 'busy'} onClick={create}>
        {state === 'busy' ? 'Nusxa olinyapti…' : 'Hozir nusxa olish'}
      </button>
      <p role="status">{state === 'done' && 'Nusxa olindi'}</p>
      <p className="soft">
        Nusxalar sayt bilan bitta diskda tursa, disk buzilganda ular ham yo‘qoladi. backend/.env faylidagi
        BACKUP_DIR ga boshqa disk yoki Google Drive papkasini yozing. Nusxadan tiklash tartibi README.md faylida.
      </p>
    </div>
  )
}
