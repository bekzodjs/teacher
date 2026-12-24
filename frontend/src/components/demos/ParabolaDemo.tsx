import { useState } from 'react'
import { useLanguage } from '../../i18n'
import { Slider } from './Slider'

const round = (value: number) => String(Math.round(value * 100) / 100).replace('-', '−')
/** "+ 3x", "− x" yoki bo‘sh: tenglamaning keyingi hadi. */
const term = (value: number, letter: string) => {
  if (!value) return ''
  const size = Math.abs(value)
  return ` ${value > 0 ? '+' : '−'} ${size === 1 && letter ? '' : size}${letter}`
}

/** Sahnadagi 1 birlik = 20 nuqta, markaz (150, 110). */
const X = (x: number) => 150 + x * 20
const Y = (y: number) => 110 - y * 20

export function ParabolaDemo() {
  const { t } = useLanguage()
  const [a, setA] = useState(1)
  const [b, setB] = useState(-2)
  const [c, setC] = useState(-3)

  const first = a === 1 ? 'x²' : a === -1 ? '−x²' : a ? `${round(a)}x²` : ''
  const formula = `y = ${(first + term(b, 'x') + term(c, '')).replace(/^ \+ /, '').replace(/^ − /, '−') || '0'}`
  const points = Array.from({ length: 121 }, (_, index) => {
    const x = -7.5 + index / 8
    return `${X(x)},${Y(Math.max(-40, Math.min(40, a * x * x + b * x + c)))}`
  }).join(' ')

  const D = b * b - 4 * a * c
  const roots = !a
    ? b
      ? [-c / b]
      : []
    : D < 0
      ? []
      : [...new Set([(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)])].sort((p, q) => p - q)
  const vertex = a ? { x: -b / (2 * a), y: c - (b * b) / (4 * a) } : null

  return (
    <>
      <h3>{t({ uz: 'Parabolani o‘zingiz suring', ru: 'Подвигайте параболу сами', en: 'Move the parabola yourself' })}</h3>
      <div className="demo-split">
        <svg className="graph" viewBox="0 0 300 220" role="img" aria-label={formula}>
          {Array.from({ length: 15 }, (_, index) => (
            <path key={index} d={`M${10 + index * 20} 0v220M0 ${-30 + index * 20}h300`} className="grid-line" />
          ))}
          <path d="M150 0v220M0 110h300" className="axis" />
          <polyline points={points} />
          {roots.map((x) => (
            <circle key={x} cx={X(x)} cy={Y(0)} r="5" className="root" />
          ))}
          {vertex && <circle cx={X(vertex.x)} cy={Y(vertex.y)} r="5" className="vertex" />}
        </svg>
        <div>
          <output className="formula">{formula}</output>
          <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={setA} />
          <Slider label="b" value={b} min={-6} max={6} onChange={setB} />
          <Slider label="c" value={c} min={-5} max={5} onChange={setC} />
          <ul className="facts-list">
            <li className="is-root">
              {roots.length
                ? `${t({ uz: 'Ildizlar', ru: 'Корни', en: 'Roots' })}: ${roots.map((x) => round(x)).join('; ')}`
                : t({ uz: 'Haqiqiy ildiz yo‘q', ru: 'Действительных корней нет', en: 'No real roots' })}
            </li>
            <li className="is-vertex">
              {vertex
                ? `${t({ uz: 'Uchi', ru: 'Вершина', en: 'Vertex' })}: (${round(vertex.x)}; ${round(vertex.y)})`
                : t({ uz: 'a = 0: bu endi to‘g‘ri chiziq', ru: 'a = 0: это уже прямая', en: 'a = 0: now it is a straight line' })}
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
