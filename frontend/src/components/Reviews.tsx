import { useState } from 'react'
import type { Review } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { SiteImage } from './SiteImage'

/** Birinchi ko‘rinishda shuncha fikr turadi, qolgani tugma bilan ochiladi. */
const FIRST = 7

/** O‘quvchilar fikri. Hali fikr bo‘lmasa, bo‘lim ham, menyudagi bandi ham chiqmaydi. */
export function Reviews() {
  const { reviews } = useContent()
  const { t } = useLanguage()
  const [all, setAll] = useState(false)
  if (!reviews.items.length) return null
  const shown = all ? reviews.items : reviews.items.slice(0, FIRST)
  return (
    <section className="wrap reviews" id="fikrlar">
      <h2>{t(reviews.title)}</h2>
      {t(reviews.text) && <p className="soft">{t(reviews.text)}</p>}
      <ul>
        {shown.map((review, index) => (
          <ReviewCard key={index} review={review} />
        ))}
      </ul>
      {shown.length < reviews.items.length && (
        <button type="button" className="btn line" onClick={() => setAll(true)}>
          {t({ uz: 'Hamma fikrlarni ko‘rish', ru: 'Показать все отзывы', en: 'Show all reviews' })} ({reviews.items.length})
        </button>
      )}
    </section>
  )
}

function ReviewCard({ review: { name, about, start, result, text, image } }: { review: Review }) {
  const { t } = useLanguage()
  return (
    <li>
      <figure>
        {(t(start) || t(result)) && (
          <div className="climb">
            {t(start) && (
              <p className="climb-start">
                <span>{t({ uz: 'Boshida', ru: 'В начале', en: 'At the start' })}</span>
                <b>{t(start)}</b>
              </p>
            )}
            <ClimbLine />
            {t(result) && (
              <p className="climb-result">
                <span>{t({ uz: 'Natijasi', ru: 'Результат', en: 'The result' })}</span>
                <b>{t(result)}</b>
              </p>
            )}
          </div>
        )}
        <blockquote>{t(text)}</blockquote>
        <figcaption>
          {image ? (
            <SiteImage sizes="56px" src={image} alt="" loading="lazy" />
          ) : (
            <span className="initial" aria-hidden="true">
              {[...name][0]}
            </span>
          )}
          <span>
            <b>{name}</b>
            {t(about) && <span>{t(about)}</span>}
          </span>
        </figcaption>
      </figure>
    </li>
  )
}

/** Noldan yuqoriga chiqqan yo‘l: y = x² ning o‘ng yarmi. */
function ClimbLine() {
  return (
    <svg viewBox="0 0 320 170" aria-hidden="true">
      <path className="climb-axis" d="M14 8v148h298M14 119h-6M14 82h-6M14 45h-6M88 156v6M162 156v6M236 156v6" />
      <path className="climb-curve" d="M14 156Q170 156 290 28" />
      <circle className="climb-from" cx="14" cy="156" r="8" />
      <circle className="climb-to" cx="290" cy="28" r="13" />
    </svg>
  )
}
