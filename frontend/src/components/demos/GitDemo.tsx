import { useState } from 'react'
import { useLanguage } from '../../i18n'

type Lane = 'main' | 'feature'
type Commit = { lane: Lane; parents: number[] }
const START: Commit[] = [
  { lane: 'main', parents: [] },
  { lane: 'main', parents: [0] },
]
const MOST = 9

/** Shoxning oxirgi commiti. */
const tipOf = (commits: Commit[], lane: Lane) => commits.findLastIndex((commit) => commit.lane === lane)
const x = (index: number) => 26 + index * 41
const y = (lane: Lane) => (lane === 'main' ? 86 : 32)

export function GitDemo() {
  const { t } = useLanguage()
  const [commits, setCommits] = useState(START)
  const [lane, setLane] = useState<Lane>('main')
  const [log, setLog] = useState(['git init', 'git commit -m "1"', 'git commit -m "2"'])
  const main = tipOf(commits, 'main')
  const feature = tipOf(commits, 'feature')
  // Birlashtirilmagan ish bormi: "feature" ning oxirgi commiti hali "main" ga kirmagan.
  const open = feature > -1 && !commits.some(({ lane, parents }) => lane === 'main' && parents.includes(feature))
  const write = (line: string) => setLog((lines) => [...lines, line].slice(-6))

  const commit = () => {
    const tip = lane === 'feature' && open ? feature : main
    setCommits([...commits, { lane, parents: [tip] }])
    write(`git commit -m "${commits.length + 1}"`)
  }
  const branch = () => {
    setLane('feature')
    write('git switch -c feature')
  }
  const merge = () => {
    setCommits([...commits, { lane: 'main', parents: [main, feature] }])
    setLane('main')
    write('git merge feature')
  }

  return (
    <>
      <h3>{t({ uz: 'Loyiha tarixini o‘zingiz yarating', ru: 'Создайте историю проекта сами', en: 'Create the project history yourself' })}</h3>
      <svg className="branches" viewBox="0 0 384 118" role="img" aria-label={`commits: ${commits.length}`}>
        {commits.flatMap(({ lane, parents }, index) =>
          parents.map((parent) => (
            <path
              key={`${parent}-${index}`}
              className={lane === 'feature' || commits[parent].lane === 'feature' ? 'feature' : 'main'}
              d={`M${x(parent)} ${y(commits[parent].lane)}C${x(parent) + 24} ${y(commits[parent].lane)} ${x(index) - 24} ${y(lane)} ${x(index)} ${y(lane)}`}
            />
          )),
        )}
        {commits.map(({ lane }, index) => (
          <circle key={index} className={lane} cx={x(index)} cy={y(lane)} r="11" />
        ))}
        <text x="14" y="114">main</text>
        {feature > -1 && <text x={x(commits.findIndex(({ lane }) => lane === 'feature')) - 12} y="14">feature</text>}
      </svg>
      <div className="demo-split even">
        <div className="picks">
          <button type="button" className="demo-button" disabled={commits.length >= MOST} onClick={commit}>
            commit
          </button>
          <button type="button" className="demo-button" disabled={lane === 'feature' || open} onClick={branch}>
            branch
          </button>
          <button type="button" className="demo-button" disabled={!open || commits.length >= MOST} onClick={merge}>
            merge
          </button>
          <button
            type="button"
            onClick={() => {
              setCommits(START)
              setLane('main')
              setLog([])
            }}
          >
            {t({ uz: 'Boshidan', ru: 'Сначала', en: 'Start over' })}
          </button>
          <p role="status">
            {t({ uz: 'Hozirgi shox', ru: 'Текущая ветка', en: 'Current branch' })}: <b>{lane}</b>
          </p>
        </div>
        <div className="terminal">
          {log.map((line, index) => (
            <div key={index}>$ {line}</div>
          ))}
        </div>
      </div>
    </>
  )
}
