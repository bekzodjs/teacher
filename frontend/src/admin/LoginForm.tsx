import { useEffect, useState, type FormEvent } from 'react'
import { fetchAuthStatus, logIn, setUpAdmin, type AuthStatus } from '../api'

type Props = { onLogin: (token: string) => void; onError: (reason: unknown) => void }

/** Birinchi safar login va parol qo‘ydiradi, keyin shularni so‘raydi. */
export function LoginForm({ onLogin, onError }: Props) {
  const [status, setStatus] = useState<AuthStatus | null>(null)
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    let active = true
    fetchAuthStatus()
      .then((next) => active && setStatus(next))
      .catch((reason) => {
        if (!active) return
        setFailed(true)
        onError(reason)
      })
    return () => {
      active = false
    }
  }, [])

  if (failed)
    return (
      <button type="button" className="btn" onClick={() => window.location.reload()}>
        Qayta urinish
      </button>
    )
  if (!status) return null
  if (!status.ready && !status.canSetUp)
    return (
      <p>
        Login va parol hali qo‘yilmagan. Sayt turgan serverda <code>npm run admin</code> buyrug‘ini bering, keyin shu
        sahifani yangilang.
      </p>
    )

  const isNew = !status.ready

  async function submit(event: FormEvent) {
    event.preventDefault()
    setSending(true)
    try {
      onLogin(await (isNew ? setUpAdmin : logIn)(login, password))
    } catch (reason) {
      setSending(false)
      setPassword('')
      onError(reason)
    }
  }

  return (
    <>
      {isNew && <p>Birinchi marta kiryapsiz. O‘zingizga login va parol o‘ylab toping, keyin har safar shular bilan kirasiz.</p>}
      <form className="card-form" onSubmit={submit}>
        <label className="full">
          <span>Login</span>
          <input
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            required
            maxLength={50}
            value={login}
            onChange={(event) => setLogin(event.target.value)}
          />
        </label>
        <label className="full">
          <span>{isNew ? 'Parol (kamida 8 ta belgi)' : 'Parol'}</span>
          <input
            name="password"
            type={visible ? 'text' : 'password'}
            autoComplete={isNew ? 'new-password' : 'current-password'}
            required
            minLength={isNew ? 8 : undefined}
            maxLength={200}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <label className="full show-password">
          <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} />
          <span>Parolni ko‘rsatish</span>
        </label>
        <button className="btn full" type="submit" disabled={sending}>
          {isNew ? 'Saqlash va kirish' : 'Kirish'}
        </button>
      </form>
    </>
  )
}
