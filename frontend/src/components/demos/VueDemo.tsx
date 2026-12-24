import { useState } from 'react'
import { useLanguage } from '../../i18n'

type Task = { name: string; done: boolean }

/** `v-model`, `v-for`, `v-if` va `computed` nima qilishini bitta vazifalar ro‘yxatida ko‘rsatadi. */
export function VueDemo() {
  const { t } = useLanguage()
  const [tasks, setTasks] = useState<Task[]>([
    { name: 'ref', done: true },
    { name: 'v-model', done: false },
  ])
  const [name, setName] = useState('')
  const left = tasks.filter(({ done }) => !done).length

  const code = `const nomi = ref('${name}')
const qoldi = computed(() =>
  vazifalar.value.filter(v => !v.bajarildi).length
) // ${left}

<input v-model="nomi">
<li v-for="v in vazifalar">{{ v.nomi }}</li>
<p v-if="qoldi === 0">…</p>`

  function add() {
    if (!name.trim() || tasks.length >= 6) return
    setTasks([...tasks, { name: name.trim(), done: false }])
    setName('')
  }

  return (
    <>
      <h3>{t({ uz: 'Yozing va belgilang: ma’lumot o‘zgarsa, sahifa o‘zi yangilanadi', ru: 'Пишите и отмечайте: меняются данные, и страница обновляется сама', en: 'Type and tick: when the data changes, the page updates itself' })}</h3>
      <div className="demo-split even">
        <pre>
          <code>{code}</code>
        </pre>
        <div className="stack tasks">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              add()
            }}
          >
            <input
              aria-label={t({ uz: 'Yangi mavzu', ru: 'Новая тема', en: 'New topic' })}
              placeholder={t({ uz: 'Yangi mavzu', ru: 'Новая тема', en: 'New topic' })}
              maxLength={24}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <button type="submit" className="demo-button">
              {t({ uz: 'Qo‘shish', ru: 'Добавить', en: 'Add' })}
            </button>
          </form>
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => setTasks(tasks.map((item) => (item === task ? { ...item, done: !item.done } : item)))}
                  />
                  <span>{task.name}</span>
                </label>
              </li>
            ))}
          </ul>
          <p role="status">
            {left > 0
              ? `${t({ uz: 'O‘rganish qoldi', ru: 'Осталось изучить', en: 'Left to learn' })}: ${left}`
              : t({ uz: 'Hammasi o‘rganildi!', ru: 'Всё изучено!', en: 'All learned!' })}
          </p>
        </div>
      </div>
    </>
  )
}
