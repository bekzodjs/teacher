import { useState } from 'react'
import { useLanguage } from '../../i18n'
import { Slider } from './Slider'

/** O‘ylab topilgan o‘quvchilar. */
const STUDENTS = [
  { name: 'Aziz', city: 'Toshkent', score: 86 },
  { name: 'Laylo', city: 'Samarqand', score: 94 },
  { name: 'Jasur', city: 'Toshkent', score: 71 },
  { name: 'Malika', city: 'Buxoro', score: 90 },
  { name: 'Timur', city: 'Samarqand', score: 65 },
  { name: 'Nodira', city: 'Toshkent', score: 98 },
]
const ORDERS = ['name', 'score DESC'] as const
type Order = (typeof ORDERS)[number]

export function PostgresDemo() {
  const { t } = useLanguage()
  const [least, setLeast] = useState(70)
  const [order, setOrder] = useState<Order>('score DESC')
  const [group, setGroup] = useState(false)

  const found = STUDENTS.filter(({ score }) => score >= least)
  const rows = group
    ? [...new Set(found.map(({ city }) => city))].sort().map((city) => {
        const scores = found.filter((student) => student.city === city).map(({ score }) => score)
        return [city, scores.length, Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)]
      })
    : [...found]
        .sort((a, b) => (order === 'name' ? a.name.localeCompare(b.name) : b.score - a.score))
        .map(({ name, city, score }) => [name, city, score])

  const sql = group
    ? `SELECT city, count(*), round(avg(score)) AS avg\nFROM students\nWHERE score >= ${least}\nGROUP BY city\nORDER BY city;`
    : `SELECT name, city, score\nFROM students\nWHERE score >= ${least}\nORDER BY ${order};`

  return (
    <>
      <h3>{t({ uz: 'So‘rovni o‘zgartiring, jadval yangilanadi', ru: 'Меняйте запрос, таблица обновится', en: 'Change the query and the table updates' })}</h3>
      <div className="demo-split even">
        <div>
          <Slider label="score (min)" value={least} min={60} max={100} step={5} onChange={setLeast} />
          <div className="picks" role="group" aria-label="SQL">
            {ORDERS.map((name) => (
              <button key={name} type="button" disabled={group} aria-pressed={!group && name === order} onClick={() => setOrder(name)}>
                ORDER BY {name}
              </button>
            ))}
            <button type="button" aria-pressed={group} onClick={() => setGroup(!group)}>
              GROUP BY city
            </button>
          </div>
          <pre>
            <code>{sql}</code>
          </pre>
        </div>
        <div className="sheet">
          <table>
            <thead>
              <tr>
                {(group ? ['city', 'count', 'avg'] : ['name', 'city', 'score']).map((name) => (
                  <th key={name}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p role="status">({rows.length} rows)</p>
        </div>
      </div>
    </>
  )
}
