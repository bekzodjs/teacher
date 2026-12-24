import { useState } from 'react'
import { useLanguage } from '../../i18n'

type Student = { id: number; name: string }
type Answer = { request: string; status: string; body: unknown }
const NAMES = ['Malika', 'Jasur', 'Nodira', 'Timur']

export function ServerDemo() {
  const { t } = useLanguage()
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'Aziz' },
    { id: 2, name: 'Laylo' },
  ])
  const [answer, setAnswer] = useState<Answer | null>(null)
  const next = { id: students.length + 1, name: NAMES[(students.length - 2) % NAMES.length] }

  const requests: { request: string; send: () => Omit<Answer, 'request'> }[] = [
    { request: 'GET /students', send: () => ({ status: '200 OK', body: students }) },
    {
      request: 'POST /students',
      send: () => {
        if (students.length >= 6) return { status: '429 Too Many Requests', body: { error: 'Limit: 6' } }
        setStudents([...students, next])
        return { status: '201 Created', body: next }
      },
    },
    { request: 'GET /students/1', send: () => ({ status: '200 OK', body: students[0] }) },
    { request: 'GET /students/99', send: () => ({ status: '404 Not Found', body: { error: 'Not found' } }) },
  ]

  return (
    <>
      <h3>{t({ uz: 'Serverga so‘rov yuboring', ru: 'Отправьте запрос на сервер', en: 'Send the server a request' })}</h3>
      <div className="demo-split">
        <div className="stack">
          {requests.map(({ request, send }) => (
            <button
              key={request}
              type="button"
              className="demo-button request"
              aria-pressed={answer?.request === request}
              onClick={() => setAnswer({ request, ...send() })}
            >
              {request}
            </button>
          ))}
        </div>
        <div className="terminal" role="status">
          {answer ? (
            <>
              <div>&gt; {answer.request}</div>
              <div className={/^2/.test(answer.status) ? 'good' : 'error'}>{answer.status}</div>
              <pre>{JSON.stringify(answer.body, null, 1)}</pre>
            </>
          ) : (
            <div>server ▮</div>
          )}
        </div>
      </div>
      <p>
        {t({ uz: 'Bazada', ru: 'В базе', en: 'In the database' })}: <b>{students.map(({ name }) => name).join(', ')}</b>
      </p>
    </>
  )
}
