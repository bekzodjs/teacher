import { useState } from 'react'
import { deleteMessage, setMessageRead, type Message } from '../api'
import { formatDate } from './format-date'

type Props = {
  token: string
  messages: Message[]
  /** Ro‘yxatning eng oxirgi holatini o‘zgartiradi. */
  onChange: (change: (messages: Message[]) => Message[]) => void
  onError: (reason: unknown) => void
}

export function Messages({ token, messages, onChange, onError }: Props) {
  const [confirmId, setConfirmId] = useState<number | null>(null)

  async function toggleRead(message: Message) {
    try {
      const updated = await setMessageRead(token, message.id, !message.isRead)
      onChange((current) => current.map((item) => (item.id === updated.id ? updated : item)))
    } catch (reason) {
      onError(reason)
    }
  }

  async function remove(id: number) {
    try {
      await deleteMessage(token, id)
      onChange((current) => current.filter((item) => item.id !== id))
      setConfirmId(null)
    } catch (reason) {
      onError(reason)
    }
  }

  return (
    <>
      <h1>Xabarlar</h1>
      {messages.length === 0 && (
        <p className="soft">Hali xabar yo‘q. Saytdagi forma orqali yuborilgan xabarlar shu yerda chiqadi.</p>
      )}
      <ul className="inbox">
        {messages.map((message) => (
          <li key={message.id} className={message.isRead ? 'read' : undefined}>
            <div className="inbox-head">
              <h2>{message.name}</h2>
              <span className={message.isRead ? 'tag' : 'tag g'}>{message.subject}</span>
              <time dateTime={message.createdAt}>{formatDate(message.createdAt)}</time>
            </div>
            <p className="soft">{[message.organization, message.contact].filter(Boolean).join(', ')}</p>
            <p className="inbox-text">{message.text}</p>
            <div className="acts">
              <button type="button" className="btn line small" onClick={() => toggleRead(message)}>
                {message.isRead ? 'O‘qilmagan deb belgilash' : 'O‘qildi deb belgilash'}
              </button>
              {confirmId === message.id ? (
                <>
                  <button type="button" className="btn danger small" onClick={() => remove(message.id)}>
                    Ha, butunlay o‘chirish
                  </button>
                  <button type="button" className="btn line small" onClick={() => setConfirmId(null)}>
                    Yo‘q
                  </button>
                </>
              ) : (
                <button type="button" className="btn line small" onClick={() => setConfirmId(message.id)}>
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
