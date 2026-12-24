import { useState } from 'react'
import { useLanguage } from '../../i18n'
import { Slider } from './Slider'

export function NextDemo() {
  const { t } = useLanguage()
  const [time, setTime] = useState(1)
  const text = t({ uz: 'Bugungi darslar', ru: 'Занятия сегодня', en: 'Lessons today' })
  // Sxema: serverda chizilgan sahifa HTML bilan birga keladi, brauzerda chiziladigani JavaScript'ni kutadi.
  const windows = [
    { name: 'React', ready: time >= 4 },
    { name: 'Next.js', ready: time >= 2 },
  ]

  return (
    <>
      <h3>{t({ uz: 'Vaqtni suring: qaysi sahifa oldin ochiladi?', ru: 'Двигайте время: какая страница откроется раньше?', en: 'Move the time: which page opens first?' })}</h3>
      <Slider label={t({ uz: 'qadam', ru: 'шаг', en: 'step' })} value={time} min={0} max={5} onChange={setTime} />
      <div className="demo-split even">
        {windows.map(({ name, ready }) => (
          <figure key={name} className="window">
            <div className="browser plain-page">
              {ready ? (
                <>
                  <strong>{text}</strong>
                  <span>{t({ uz: 'Algebra, 10:00', ru: 'Алгебра, 10:00', en: 'Algebra, 10:00' })}</span>
                  <span>{t({ uz: 'React, 14:00', ru: 'React, 14:00', en: 'React, 14:00' })}</span>
                </>
              ) : (
                <span className="waiting">{t({ uz: 'Oq sahifa…', ru: 'Пустая страница…', en: 'Blank page…' })}</span>
              )}
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <p>
        {t({
          uz: 'Bu sxema, o‘lchov emas. Next.js matnni serverda tayyorlab yuboradi, oddiy React sahifa esa avval dastur yuklanishini kutadi.',
          ru: 'Это схема, а не замер. Next.js присылает готовый текст с сервера, а обычная страница на React сначала ждёт загрузки программы.',
          en: 'This is a diagram, not a measurement. Next.js sends the text ready from the server, while a plain React page first waits for its program to load.',
        })}
      </p>
    </>
  )
}
