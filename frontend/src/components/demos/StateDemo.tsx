import { useState } from 'react'
import { useLanguage } from '../../i18n'

const SUBJECTS = ['Algebra', 'React', 'SAT']

export function StateDemo() {
  const { t } = useLanguage()
  const [likes, setLikes] = useState([0, 0, 0])
  const [changed, setChanged] = useState<number | null>(null)
  const total = likes.reduce((sum, count) => sum + count, 0)

  return (
    <>
      <h3>{t({ uz: 'Bitta komponent, uch marta ishlatilgan', ru: 'Один компонент, использован три раза', en: 'One component, used three times' })}</h3>
      <div className="components">
        <div className="component parent">
          <code>{'<App>'}</code>
          <p>
            {t({ uz: 'Jami', ru: 'Всего', en: 'Total' })}: <b role="status">{total}</b>
          </p>
        </div>
        {SUBJECTS.map((name, index) => (
          <div key={name} className={index === changed ? 'component changed' : 'component'}>
            <code>{`<Card name="${name}" />`}</code>
            <button
              type="button"
              className="demo-button"
              aria-label={`${name}: ${likes[index]}`}
              onClick={() => {
                setLikes(likes.map((count, item) => (item === index ? count + 1 : count)))
                setChanged(index)
              }}
            >
              ♥ {likes[index]}
            </button>
          </div>
        ))}
      </div>
      <p>
        {t({
          uz: 'Yurakchani bosing: state o‘zgaradi, React esa faqat kerakli joyni yangilaydi.',
          ru: 'Нажмите на сердечко: state меняется, а React обновляет только нужное место.',
          en: 'Press a heart: the state changes and React updates only what it must.',
        })}
      </p>
      <pre>
        <code>{`const [likes, setLikes] = useState(${changed === null ? 0 : likes[changed]})`}</code>
      </pre>
    </>
  )
}
