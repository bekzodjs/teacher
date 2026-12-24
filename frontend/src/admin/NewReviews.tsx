import { useRef, useState } from 'react'
import { approveReview, deleteReview, type PendingReview } from '../api'
import { formatDate } from './format-date'
import type { Values } from './schema'

type Props = {
  token: string
  reviews: PendingReview[]
  /** Admin panelda yozilgan sayt manzili, bo‘sh bo‘lsa, hozir ochilgani. */
  siteUrl: string
  /** “O‘quvchilar fikri” bo‘limida saqlanmagan o‘zgarish bor: tasdiqlansa, u yo‘qolardi. */
  blocked: boolean
  onChange: (change: (reviews: PendingReview[]) => PendingReview[]) => void
  onApproved: (section: Values) => void
  onError: (reason: unknown) => void
}

/** O‘quvchilar /fikr sahifasidan yuborgan, saytga hali chiqmagan fikrlar. */
export function NewReviews({ token, reviews, siteUrl, blocked, onChange, onApproved, onError }: Props) {
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const address = useRef<HTMLInputElement>(null)
  const link = `${(siteUrl || window.location.origin).replace(/\/+$/, '')}/fikr`

  async function run(id: number, action: () => Promise<void>) {
    setBusy(true)
    try {
      await action()
      onChange((current) => current.filter((item) => item.id !== id))
      setConfirmId(null)
    } catch (reason) {
      onError(reason)
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    address.current?.select()
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      // Brauzer ruxsat bermasa, manzil belgilangan holda turadi: Ctrl+C bilan olinadi.
    }
  }

  return (
    <>
      <h1>Kelgan fikrlar</h1>
      <div className="share">
        <label>
          O‘quvchilaringizga shu havolani yuboring
          <input ref={address} readOnly value={link} onFocus={(event) => event.target.select()} />
        </label>
        <button type="button" className="btn small" onClick={copy}>
          {copied ? 'Nusxalandi' : 'Nusxalash'}
        </button>
      </div>
      <p className="soft">
        Yozilgan fikr avval shu yerga tushadi. “Saytga chiqarish”ni bossangiz, saytda ko‘rinadi va “O‘quvchilar fikri”
        bo‘limida tahrirlanadi: rasm, tarjima va tartibini o‘sha yerda qo‘yasiz.
      </p>
      {blocked && (
        <p className="admin-error" role="alert">
          “O‘quvchilar fikri” bo‘limida saqlanmagan o‘zgarish bor. Avval uni saqlang.
        </p>
      )}
      {reviews.length === 0 && <p className="soft">Hozir yangi fikr yo‘q.</p>}
      <ul className="inbox">
        {reviews.map(({ id, name, start, result, text, contact, createdAt }) => (
          <li key={id}>
            <div className="inbox-head">
              <h2>{name}</h2>
              <time dateTime={createdAt}>{formatDate(createdAt)}</time>
            </div>
            {start && <p className="soft">Boshida: {start}</p>}
            {result && <p className="soft">Natijasi: {result}</p>}
            {contact && <p className="soft">Aloqa: {contact}</p>}
            <p className="inbox-text">{text}</p>
            <div className="acts">
              <button
                type="button"
                className="btn small"
                disabled={busy || blocked}
                onClick={() => run(id, async () => onApproved(await approveReview<Values>(token, id)))}
              >
                Saytga chiqarish
              </button>
              {confirmId === id ? (
                <>
                  <button type="button" className="btn danger small" disabled={busy} onClick={() => run(id, () => deleteReview(token, id))}>
                    Ha, butunlay o‘chirish
                  </button>
                  <button type="button" className="btn line small" onClick={() => setConfirmId(null)}>
                    Yo‘q
                  </button>
                </>
              ) : (
                <button type="button" className="btn line small" onClick={() => setConfirmId(id)}>
                  O‘chirish
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
