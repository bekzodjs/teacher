import type { PointerEvent } from 'react'
import type { Picture } from '../content'
import { useContent } from '../content-context'
import { useLanguage } from '../i18n'
import { Icon } from './Icon'
import { SubjectCards } from './SubjectCards'
import { SiteImage } from './SiteImage'

/** Rasm sichqoncha tomonga ozgina buriladi. Barmoq bilan bosilganda burilmaydi, faqat ochiladi. */
function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const { currentTarget: face, clientX, clientY } = event
  const { left, top, width, height } = face.getBoundingClientRect()
  face.style.setProperty('--x', String((clientX - left) / width - 0.5))
  face.style.setProperty('--y', String((clientY - top) / height - 0.5))
}

export function About({ onOpen }: { onOpen: (picture: Picture) => void }) {
  const { person, about, subjects, ui } = useContent()
  const { t } = useLanguage()
  const many = subjects.items.length > 4
  return (
    <section className={many ? 'two many wrap' : 'two wrap'} id="haqimda">
      {t(about.noteTitle) && (
        <div className="note">
          <Icon name="globe" />
          <div>
            <h2>{t(about.noteTitle)}</h2>
            <p>{t(about.noteText)}</p>
          </div>
        </div>
      )}
      <div className="about">
        <div className="top">
          <button
            type="button"
            className="face"
            aria-label={`${t(ui.buttons.enlarge)}: ${person.name}`}
            onPointerMove={tilt}
            onClick={() => onOpen({ src: person.face, title: person.name })}
          >
            <SiteImage sizes="160px" src={person.face} alt="" loading="lazy" />
          </button>
          <h2>{t(about.title)}</h2>
        </div>
        <p className="soft">{t(about.text)}</p>
        <ul className="ticks">
          {about.points.map(({ text }, index) => (
            <li key={index}>
              <Icon name="check" />
              <span>{t(text)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="subj" id="fanlar">
        <h2>{t(subjects.title)}</h2>
        <p className="soft">{t(subjects.text)}</p>
        <SubjectCards />
      </div>
    </section>
  )
}
