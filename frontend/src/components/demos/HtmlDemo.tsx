import { useState } from 'react'
import { useLanguage, type Text } from '../../i18n'

type Tag = 'h1' | 'p' | 'ul' | 'input' | 'button'
const TAGS: { tag: Tag; text: Text }[] = [
  { tag: 'h1', text: { uz: 'Mening sahifam', ru: 'Моя страница', en: 'My page' } },
  { tag: 'p', text: { uz: 'Men HTML o‘rganyapman.', ru: 'Я изучаю HTML.', en: 'I am learning HTML.' } },
  { tag: 'ul', text: { uz: 'Futbol, Kitob', ru: 'Футбол, Книги', en: 'Football, Books' } },
  { tag: 'input', text: { uz: 'Ismingiz', ru: 'Ваше имя', en: 'Your name' } },
  { tag: 'button', text: { uz: 'Yuborish', ru: 'Отправить', en: 'Send' } },
]

export function HtmlDemo() {
  const { t } = useLanguage()
  const [used, setUsed] = useState<Tag[]>(['h1', 'p'])
  const parts = TAGS.filter(({ tag }) => used.includes(tag)).map(({ tag, text }) => ({ tag, text: t(text) }))

  const code = parts.map(({ tag, text }) => {
    if (tag === 'ul') return `<ul>\n${text.split(', ').map((item) => `  <li>${item}</li>\n`).join('')}</ul>`
    return tag === 'input' ? `<input placeholder="${text}">` : `<${tag}>${text}</${tag}>`
  })

  return (
    <>
      <h3>{t({ uz: 'Teglarni bosib, sahifani yig‘ing', ru: 'Нажимайте на теги и соберите страницу', en: 'Press the tags to build a page' })}</h3>
      <div className="picks" role="group" aria-label="HTML">
        {TAGS.map(({ tag }) => (
          <button
            key={tag}
            type="button"
            aria-pressed={used.includes(tag)}
            onClick={() => setUsed(used.includes(tag) ? used.filter((item) => item !== tag) : [...used, tag])}
          >
            {`<${tag}>`}
          </button>
        ))}
      </div>
      <div className="demo-split even">
        <pre>
          <code>{code.join('\n') || '<!-- -->'}</code>
        </pre>
        <div className="browser plain-page" data-testid="page">
          {parts.map(({ tag, text }) =>
            tag === 'h1' ? (
              <strong key={tag}>{text}</strong>
            ) : tag === 'p' ? (
              <span key={tag}>{text}</span>
            ) : tag === 'ul' ? (
              <ul key={tag}>
                {text.split(', ').map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <span key={tag} className={`fake-${tag}`}>
                {text}
              </span>
            ),
          )}
        </div>
      </div>
    </>
  )
}
