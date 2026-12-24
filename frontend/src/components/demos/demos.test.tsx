import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LANGS } from '../../i18n'
import { renderSite } from '../../test/render'
import { demos } from '.'

const open = (name: string) => {
  const Demo = demos[name]!
  return renderSite(<Demo />)
}
const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))
const slide = (name: RegExp, value: number) => fireEvent.change(screen.getByRole('slider', { name }), { target: { value } })
const status = () => screen.getByRole('status')

describe.each(Object.keys(demos))('%s misoli', (name) => {
  it.each(LANGS)('%s tilida ochiladi', (lang) => {
    const Demo = demos[name]!
    renderSite(<Demo />, undefined, lang)
    expect(screen.getByRole('heading')).not.toBeEmptyDOMElement()
  })
})

describe('matematika: parabola', () => {
  it('tenglama, ildiz va uch koeffitsiyentga mos', () => {
    open('maths')
    expect(screen.getByText('y = x² − 2x − 3')).toBeInTheDocument()
    expect(screen.getByText('Ildizlar: −1; 3')).toBeInTheDocument()
    expect(screen.getByText('Uchi: (1; −4)')).toBeInTheDocument()
    slide(/^c/, 5)
    expect(screen.getByText('Haqiqiy ildiz yo‘q')).toBeInTheDocument()
    slide(/^a/, 0)
    expect(screen.getByText('y = −2x + 5')).toBeInTheDocument()
    expect(screen.getByText('Ildizlar: 2.5')).toBeInTheDocument()
    slide(/^b/, 0)
    slide(/^c/, 0)
    expect(screen.getByText('y = 0')).toBeInTheDocument()
  })
})

it('informatika: chiroqlar sonni yig‘adi', async () => {
  open('informatics')
  await press('4')
  await press('1')
  expect(status()).toHaveTextContent('00000101₂ = 4 + 1 = 5')
  await press('Keyingi son')
  expect(screen.getByRole('heading')).toHaveTextContent('42')
  expect(status()).toHaveTextContent('00000000₂ = 0')
})

it('SAT: javob tushuntiriladi, oxirida ball chiqadi', async () => {
  open('sat')
  await press(/29/)
  expect(status()).toHaveTextContent('To‘g‘ri.')
  await press('Davom etish')
  await press(/\$84/)
  expect(status()).toHaveTextContent('Bu safar emas.')
  await press('Davom etish')
  await press(/−4/)
  await press('Davom etish')
  expect(status()).toHaveTextContent('Natija: 2 / 3')
  await press('Qaytadan')
  expect(screen.getByRole('heading')).toHaveTextContent('1 / 3')
})

it('dasturlash: oxirgi qadamda yig‘indi 10', async () => {
  const { container } = open('programming')
  for (let step = 0; step < 10; step++) await press('Keyingi qadam')
  expect(container.querySelector('.memory')).toHaveTextContent('i4sum10')
  expect(screen.getByText(/Ekranda/)).toHaveTextContent('10')
  await press('Boshidan')
  expect(container.querySelector('.memory')).toHaveTextContent('i?sum?')
})

it('HTML: teg qo‘shilsa, kod ham, sahifa ham o‘zgaradi', async () => {
  const { container } = open('html')
  await press('<ul>')
  expect(container.querySelector('pre')).toHaveTextContent('<li>Futbol</li>')
  expect(screen.getByTestId('page')).toHaveTextContent('Kitob')
  await press('<h1>')
  expect(screen.getByTestId('page')).not.toHaveTextContent('Mening sahifam')
})

it('CSS: tugma va kod birga o‘zgaradi', async () => {
  const { container } = open('css')
  slide(/border-radius/, 40)
  await press('#c2452d')
  expect(screen.getByText('Salom, dunyo!')).toHaveStyle({ borderRadius: '40px' })
  expect(container.querySelector('pre')).toHaveTextContent('background: #c2452d; border-radius: 40px')
})

it('JavaScript: bosish va yozish konsolda ko‘rinadi', async () => {
  open('javascript')
  await press(/Meni bosing/)
  await userEvent.type(screen.getByRole('textbox'), 'Al')
  expect(screen.getByRole('log')).toHaveTextContent('clicks = 1')
  expect(screen.getByRole('log')).toHaveTextContent('name = "Al"')
  expect(screen.getByText('Salom, Al!')).toBeInTheDocument()
})

it('TypeScript: tur mos kelmasa xato, mos kelsa xato yo‘q', async () => {
  open('typescript')
  expect(status()).toHaveTextContent("Type 'string' is not assignable to type 'number'")
  await press('string')
  expect(status()).toHaveTextContent('Xato yo‘q')
})

it('React: bitta karta o‘zgaradi, jami yangilanadi', async () => {
  open('react')
  await press('SAT: 0')
  await press('SAT: 1')
  await press('React: 0')
  expect(status()).toHaveTextContent('3')
  expect(screen.getByRole('button', { name: 'SAT: 2' })).toBeInTheDocument()
})

it('Vue: yozilgan so‘z kodda ko‘rinadi, belgilansa hisob kamayadi', async () => {
  open('vue')
  expect(status()).toHaveTextContent('O‘rganish qoldi: 1')
  await userEvent.type(screen.getByRole('textbox'), 'Pinia')
  expect(screen.getByText(/ref\('Pinia'\)/)).toBeInTheDocument()
  await press('Qo‘shish')
  expect(status()).toHaveTextContent('O‘rganish qoldi: 2')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Pinia' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'v-model' }))
  expect(status()).toHaveTextContent('Hammasi o‘rganildi!')
})

it('Next.js: serverda chizilgan sahifa oldinroq ochiladi', () => {
  open('nextjs')
  expect(screen.getAllByText('Oq sahifa…')).toHaveLength(2)
  slide(/qadam/, 2)
  expect(screen.getAllByText('Oq sahifa…')).toHaveLength(1)
  slide(/qadam/, 4)
  expect(screen.queryByText('Oq sahifa…')).not.toBeInTheDocument()
})

it('Tailwind: klass kartaga ta’sir qiladi', async () => {
  open('tailwind')
  await press('font-bold')
  expect(screen.getByText(/Birinchi dars/)).toHaveStyle({ fontWeight: 700 })
  await press('p-6')
  expect(screen.getByText('<div class="bg-sky-500 font-bold">')).toBeInTheDocument()
})

it('Node.js: qo‘shilgan o‘quvchi keyingi javobda bor, chegara 6 ta', async () => {
  open('node')
  await press('POST /students')
  expect(status()).toHaveTextContent('201 Created')
  await press('GET /students')
  expect(status()).toHaveTextContent('Malika')
  for (let i = 0; i < 4; i++) await press('POST /students')
  expect(status()).toHaveTextContent('429')
  await press('GET /students/99')
  expect(status()).toHaveTextContent('404 Not Found')
})

it('NestJS: login qilinmasa guard, ma’lumot xato bo‘lsa pipe to‘xtatadi', async () => {
  const { container } = open('nestjs')
  await press('POST /students')
  expect(status()).toHaveTextContent('201 Created')
  await press('Ma’lumot to‘g‘ri')
  expect(status()).toHaveTextContent('…')
  await press('POST /students')
  expect(status()).toHaveTextContent('400')
  expect(container.querySelector('.stopped')).toHaveTextContent('Pipe')
  await press('Login qilingan')
  await press('POST /students')
  expect(status()).toHaveTextContent('401')
})

it('Express: manzilga qarab javob beradi', async () => {
  open('express')
  expect(status()).toHaveTextContent('200 Salom, Ali!')
  await press('/kvadrat/12')
  expect(status()).toHaveTextContent('200 144')
  await press('/kvadrat/olma')
  expect(status()).toHaveTextContent('400')
  await userEvent.clear(screen.getByRole('textbox'))
  await userEvent.type(screen.getByRole('textbox'), 'a')
  expect(status()).toHaveTextContent('404 Cannot GET /a')
})

it('PostgreSQL: saralash, filtr va guruhlash', async () => {
  open('postgresql')
  const cells = () => screen.getAllByRole('row').slice(1).map((row) => row.textContent)
  expect(cells()[0]).toBe('NodiraToshkent98')
  await press('ORDER BY name')
  expect(cells()[0]).toBe('AzizToshkent86')
  slide(/score/, 95)
  expect(cells()).toEqual(['NodiraToshkent98'])
  slide(/score/, 60)
  await press('GROUP BY city')
  expect(cells()).toEqual(['Buxoro190', 'Samarqand280', 'Toshkent385'])
})

it('Docker: baza to‘xtasa, sayt ham ochilmaydi', async () => {
  open('docker')
  await press('docker compose up')
  expect(status()).toHaveTextContent('Sayt ochildi')
  await press('db')
  expect(status()).toHaveTextContent('hali ochilmaydi')
  expect(screen.getByRole('button', { name: 'api' })).toHaveTextContent('db kerak')
})

it('Git: shox ochiladi, birlashtiriladi, boshidan boshlanadi', async () => {
  open('git')
  const button = (name: string) => screen.getByRole('button', { name })
  expect(button('merge')).toBeDisabled()
  await press('branch')
  expect(button('merge')).toBeDisabled()
  await press('commit')
  await press('commit')
  await press('merge')
  expect(status()).toHaveTextContent('main')
  expect(screen.getByRole('img', { name: 'commits: 5' })).toBeInTheDocument()
  expect(button('branch')).toBeEnabled()
  await press('Boshidan')
  expect(screen.getByRole('img', { name: 'commits: 2' })).toBeInTheDocument()
})

it('Python: range natijasi', async () => {
  const { container } = open('python')
  const output = () => container.querySelector('output')
  expect(output()).toHaveTextContent('1 4 9 16 25 36 49 64 81 100')
  slide(/step/, 5)
  expect(output()).toHaveTextContent('1 36')
  await press('i * 7')
  expect(output()).toHaveTextContent('7 42')
  slide(/stop/, 0)
  expect(output()).toHaveTextContent('bo‘sh')
})

it('Flutter: ilova va kod birga o‘zgaradi', async () => {
  const { container } = open('flutter')
  await press('Row')
  await press('amber')
  await press('Karta qo‘shish')
  expect(container.querySelector('pre')).toHaveTextContent('Colors.amber')
  expect(container.querySelector('pre')).toHaveTextContent('body: Row( children: cards, // 3')
  await press('Tungi rejim')
  expect(container.querySelector('.phone')).toHaveClass('dark')
})
