import { useState, type FormEvent } from 'react'
import { ApiError, sendMessage, type NewMessage } from '../api'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { BooksAndCap, ContactShapes } from './ContactArt'
import { Icon } from './Icon'
import { MapLink } from './MapLink'

const EMPTY = { name: '', organization: '', contact: '', subject: 0, text: '', website: '' }

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'tooMany'

export function Contact() {
  const { contact, person, ui } = useContent()
  const { t } = useLanguage()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState<Status>('idle')

  const subject = contact.subjects.at(form.subject)
  const set = (changes: Partial<typeof EMPTY>) => setForm((current) => ({ ...current, ...changes }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    setStatus('sending')
    try {
      // Bekzod xabarni o‘qiydi, shuning uchun mavzu doim o‘zbekcha yuboriladi.
      const message: NewMessage = { ...form, subject: subject?.text.uz ?? '-' }
      await sendMessage(message)
      setForm(EMPTY)
      setStatus('sent')
    } catch (error) {
      setStatus(error instanceof ApiError && error.status === 429 ? 'tooMany' : 'failed')
    }
  }

  // Server ishlamasa ham xabar yo‘qolmaydi: shu matn bilan Telegram ochiladi.
  const telegramText = [
    ...(subject ? [`${t(ui.form.subject)}: ${t(subject.text)}`] : []),
    `${t(ui.form.name)}: ${form.name}`,
    ...(form.organization ? [`${t(ui.form.organization)}: ${form.organization}`] : []),
    `${t(ui.form.contact)}: ${form.contact}`,
    '',
    form.text,
  ].join('\n')
  const telegramLink = `https://t.me/${person.telegram}?text=${encodeURIComponent(telegramText)}`

  const [mailName, mailHost] = person.email.split('@')

  return (
    <section className="contact" id="aloqa">
      <ContactShapes />
      <div className="wrap">
        <div className="contact-info">
          <h2>
            {t(contact.title)}
            {t(contact.accent) && (
              <>
                {' '}
                <span>{t(contact.accent)}</span>
              </>
            )}
          </h2>
          <p className="soft intro">{t(contact.text)}</p>
          <div className="reach">
            <a href={`tel:${person.phone.replaceAll(' ', '')}`}>
              <Icon name="phone" />
              <span>{person.phone}</span>
            </a>
            <a href={`https://t.me/${person.telegram}`} target="_blank" rel="noopener">
              <Icon name="send" />
              <span>@{person.telegram}</span>
            </a>
            <a href={`mailto:${person.email}`}>
              <Icon name="mail" />
              <span>
                {mailName}
                <wbr />@{mailHost}
              </span>
            </a>
            {person.instagram && (
              <a href={`https://www.instagram.com/${person.instagram}/`} target="_blank" rel="noopener">
                <Icon name="instagram" />
                <span>Instagram: {person.instagram}</span>
              </a>
            )}
            {person.linkedin && (
              <a href={`https://www.linkedin.com/in/${person.linkedin}/`} target="_blank" rel="noopener">
                <Icon name="in" />
                <span>in/{person.linkedin}</span>
              </a>
            )}
            <MapLink>{t(person.address)}</MapLink>
          </div>
          <BooksAndCap />
        </div>
        <form className="card-form" onSubmit={submit}>
          <label>
            <span>
              <Icon name="user" />
              {t(ui.form.name)}
            </span>
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder={t(ui.form.nameHint)}
              value={form.name}
              onChange={(event) => set({ name: event.target.value })}
            />
          </label>
          <label>
            <span>
              <Icon name="school" />
              {t(ui.form.organization)}
            </span>
            <input
              name="organization"
              autoComplete="organization"
              maxLength={150}
              placeholder={t(ui.form.organizationHint)}
              value={form.organization}
              onChange={(event) => set({ organization: event.target.value })}
            />
          </label>
          <label>
            <span>
              <Icon name="phone" />
              {t(ui.form.contact)}
            </span>
            <input
              name="contact"
              required
              maxLength={100}
              placeholder={t(ui.form.contactHint)}
              value={form.contact}
              onChange={(event) => set({ contact: event.target.value })}
            />
          </label>
          <label>
            <span>
              <Icon name="tag" />
              {t(ui.form.subject)}
            </span>
            <select
              name="subject"
              value={form.subject}
              onChange={(event) => set({ subject: Number(event.target.value) })}
            >
              {contact.subjects.map(({ text }, index) => (
                <option key={index} value={index}>
                  {t(text)}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            <span>
              <Icon name="chat" />
              {t(ui.form.text)}
            </span>
            <textarea
              name="text"
              required
              maxLength={3000}
              placeholder={t(ui.form.textHint)}
              value={form.text}
              onChange={(event) => set({ text: event.target.value })}
            />
          </label>
          {/* Odamlar ko‘rmaydi, botlar esa to‘ldiradi. Server bunday xabarni saqlamaydi. */}
          <input
            className="trap"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.website}
            onChange={(event) => set({ website: event.target.value })}
          />
          <button className="btn full" type="submit" disabled={status === 'sending'}>
            <Icon name="send" />
            <span>{t(status === 'sending' ? ui.form.sending : ui.form.send)}</span>
          </button>
          <p
            id="msg"
            className={status === 'failed' || status === 'tooMany' ? 'full bad' : 'full'}
            role="status"
          >
            {status === 'sent' && t(ui.form.sent)}
            {(status === 'failed' || status === 'tooMany') && (
              <>
                {t(ui.form[status])}{' '}
                <a href={telegramLink} target="_blank" rel="noopener">
                  @{person.telegram}
                </a>
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
