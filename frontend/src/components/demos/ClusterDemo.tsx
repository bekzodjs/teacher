import { useState } from 'react'
import { useLanguage, type Text } from '../../i18n'

const BRANCHES: Text[] = [
  { uz: 'Turlari', ru: 'Виды', en: 'Types' },
  { uz: 'Elementlari', ru: 'Элементы', en: 'Parts' },
  { uz: 'Formulalari', ru: 'Формулы', en: 'Formulas' },
]
const same = (text: string): Text => ({ uz: text, ru: text, en: text })
const WORDS: { text: Text; branch: number }[] = [
  { text: { uz: 'Teng yonli', ru: 'Равнобедренный', en: 'Isosceles' }, branch: 0 },
  { text: { uz: 'Mediana', ru: 'Медиана', en: 'Median' }, branch: 1 },
  { text: same('S = ½ · a · h'), branch: 2 },
  { text: { uz: 'Balandlik', ru: 'Высота', en: 'Height' }, branch: 1 },
  { text: { uz: 'To‘g‘ri burchakli', ru: 'Прямоугольный', en: 'Right-angled' }, branch: 0 },
  { text: same('a² + b² = c²'), branch: 2 },
]

export function ClusterDemo() {
  const { t } = useLanguage()
  const [placed, setPlaced] = useState(0)
  const [wrong, setWrong] = useState<number | null>(null)
  const word = WORDS[placed]

  const choose = (branch: number) => {
    if (branch !== word.branch) return setWrong(branch)
    setWrong(null)
    setPlaced(placed + 1)
  }

  return (
    <>
      <h3>
        {word
          ? t({ uz: 'Bu so‘z qaysi shoxga tegishli?', ru: 'К какой ветви относится это слово?', en: 'Which branch does this belong to?' })
          : t({ uz: 'Klaster tayyor', ru: 'Кластер готов', en: 'The cluster is complete' })}
      </h3>
      {word && <p className="cluster-word">{t(word.text)}</p>}
      <div className="cluster">
        <b className="cluster-centre">{t({ uz: 'Uchburchak', ru: 'Треугольник', en: 'Triangle' })}</b>
        <ul>
          {BRANCHES.map((branch, index) => (
            <li key={index}>
              <button type="button" className={wrong === index ? 'wrong' : undefined} disabled={!word} onClick={() => choose(index)}>
                {t(branch)}
              </button>
              <ul>
                {WORDS.slice(0, placed)
                  .filter(({ branch: place }) => place === index)
                  .map(({ text }) => (
                    <li key={text.uz}>{t(text)}</li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <p role="status">
        {wrong !== null
          ? t({ uz: 'Bu shoxga emas, yana o‘ylab ko‘ring.', ru: 'Не сюда, подумайте ещё.', en: 'Not this one. Think again.' })
          : word
            ? `${placed} / ${WORDS.length}`
            : t({
                uz: 'Endi butun mavzuni shu bitta rasmga qarab aytib berish mumkin.',
                ru: 'Теперь всю тему можно рассказать по одному рисунку.',
                en: 'Now the whole topic can be explained from one picture.',
              })}
      </p>
      {!word && (
        <button type="button" className="demo-button" onClick={() => setPlaced(0)}>
          {t({ uz: 'Qaytadan', ru: 'Сначала', en: 'Start again' })}
        </button>
      )}
    </>
  )
}
