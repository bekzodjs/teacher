import { useState, type FormEvent } from 'react'
import { ApiError, sendReview } from '../api'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'
import { HomeLink } from './SiteLink'

const EMPTY = { name: '', start: '', result: '', text: '', contact: '', agreed: false, website: '' }

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'tooMany'

/** O‘quvchi fikr yozadigan sahifa (/fikr). Yuborilgan fikr /admin da tasdiqlangach saytga chiqadi. */
export function ReviewPage() {
  const { person, reviews, ui } = useContent()
  const { t } = useLanguage()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState<Status>('idle')
  const set = (changes: Partial<typeof EMPTY>) => setForm((current) => ({ ...current, ...changes }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    setStatus('sending')
    try {
      await sendReview(form)
      setForm(EMPTY)
      setStatus('sent')
      window.scrollTo({ top: 0 })
    } catch (error) {
      setStatus(error instanceof ApiError && error.status === 429 ? 'tooMany' : 'failed')
    }
  }

  if (status === 'sent')
    return (
      <main id="bosh" className="wrap review-page sent">
        <Icon name="check" />
        <h1 role="status">{t({ uz: 'Rahmat, fikringiz yuborildi', ru: 'Спасибо, отзыв отправлен', en: 'Thank you, your review is sent' })}</h1>
        <p className="soft">
          {t({
            uz: `${person.name} uni o‘qib chiqqach, saytda paydo bo‘ladi.`,
            ru: 'Он появится на сайте после проверки.',
            en: `It will appear on the site once ${person.name} has read it.`,
          })}
        </p>
        <HomeLink className="btn" hash="#bosh">
          {t({ uz: 'Saytni ko‘rish', ru: 'Посмотреть сайт', en: 'See the site' })}
        </HomeLink>
      </main>
    )

  return (
    <main id="bosh" className="wrap review-page">
      <h1>{t(reviews.formTitle)}</h1>
      <p className="soft">{t(reviews.formText)}</p>
      <form className="card-form" onSubmit={submit}>
        <label className="full">
          <span>{t(ui.form.name)}</span>
          <input
            name="name"
            autoComplete="given-name"
            required
            maxLength={60}
            placeholder={t({ uz: 'Familiya shart emas', ru: 'Фамилия не нужна', en: 'No surname needed' })}
            value={form.name}
            onChange={(event) => set({ name: event.target.value })}
          />
        </label>
        <label>
          <span>{t({ uz: 'Boshida qanday edingiz?', ru: 'С чего вы начинали?', en: 'Where did you start?' })}</span>
          <input
            name="start"
            maxLength={60}
            placeholder={t({ uz: 'Bilimingiz yoki balingiz', ru: 'Ваш уровень или балл', en: 'Your level or score' })}
            value={form.start}
            onChange={(event) => set({ start: event.target.value })}
          />
        </label>
        <label>
          <span>{t({ uz: 'Qanday natijaga chiqdingiz?', ru: 'Чего вы достигли?', en: 'What did you achieve?' })}</span>
          <input
            name="result"
            maxLength={60}
            placeholder={t({ uz: 'Sertifikat, ball yoki o‘qish joyi', ru: 'Сертификат, балл или вуз', en: 'Certificate, score or university' })}
            value={form.result}
            onChange={(event) => set({ result: event.target.value })}
          />
        </label>
        <label className="full">
          <span>{t({ uz: 'Fikringiz', ru: 'Ваш отзыв', en: 'Your review' })}</span>
          <textarea
            name="text"
            required
            maxLength={1000}
            placeholder={t({
              uz: 'Darslar qanday o‘tdi, nima yordam berdi?',
              ru: 'Как проходили занятия, что помогло?',
              en: 'What were the lessons like, what helped?',
            })}
            value={form.text}
            onChange={(event) => set({ text: event.target.value })}
          />
        </label>
        <label className="full">
          <span>{t(ui.form.contact)}</span>
          <input
            name="contact"
            maxLength={100}
            placeholder={t({ uz: 'Shart emas, saytda chiqmaydi', ru: 'По желанию, на сайте не показывается', en: 'Optional, not shown on the site' })}
            value={form.contact}
            onChange={(event) => set({ contact: event.target.value })}
          />
        </label>
        <label className="full agree">
          <input
            name="agreed"
            type="checkbox"
            required
            checked={form.agreed}
            onChange={(event) => set({ agreed: event.target.checked })}
          />
          <span>
            {t({
              uz: 'Ismim va fikrim saytda chiqishiga roziman. 18 yoshga to‘lmagan bo‘lsam, ota-onam ham rozi.',
              ru: 'Разрешаю показать моё имя и отзыв на сайте. Если мне нет 18 лет, родители тоже согласны.',
              en: 'I agree to my name and review being shown on the site. If I am under 18, my parents agree too.',
            })}
          </span>
        </label>
        {/* Odamlar ko‘rmaydi, botlar esa to‘ldiradi. Server bunday fikrni saqlamaydi. */}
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
          <span>
            {status === 'sending'
              ? t(ui.form.sending)
              : t({ uz: 'Fikrni yuborish', ru: 'Отправить отзыв', en: 'Send my review' })}
          </span>
        </button>
        {(status === 'failed' || status === 'tooMany') && (
          <p className="full bad" role="alert">
            {status === 'failed'
              ? t({
                  uz: 'Fikr yuborilmadi, lekin yozganingiz joyida. Internetni tekshirib, yana bosing.',
                  ru: 'Отзыв не отправлен, но текст сохранён в форме. Проверьте интернет и нажмите ещё раз.',
                  en: 'The review wasn’t sent, but your text is still here. Check your connection and press again.',
                })
              : t({
                  uz: 'Hozir juda ko‘p fikr yuborildi. Bir daqiqadan keyin yana bosing.',
                  ru: 'Сейчас отправлено слишком много отзывов. Нажмите ещё раз через минуту.',
                  en: 'Too many reviews were sent just now. Press again in a minute.',
                })}
          </p>
        )}
      </form>
    </main>
  )
}
