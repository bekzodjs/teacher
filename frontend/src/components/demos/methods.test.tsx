import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LANGS } from '../../i18n'
import { renderSite } from '../../test/render'
import { methodDemos } from './methods'

const open = (name: string) => {
  const Demo = methodDemos[name]!
  return renderSite(<Demo />)
}
const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))
const status = () => screen.getByRole('status')

describe.each(Object.keys(methodDemos))('%s misoli', (name) => {
  it.each(LANGS)('%s tilida ochiladi', (lang) => {
    const Demo = methodDemos[name]!
    renderSite(<Demo />, undefined, lang)
    expect(screen.getByRole('heading', { level: 3 })).not.toBeEmptyDOMElement()
  })
})

it('aqliy hujum: fikr qo‘shiladi, ko‘p ovoz olgani ajraladi', async () => {
  open('brainstorm')
  await press('Doskaga yozish')
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  await userEvent.type(screen.getByRole('textbox'), '  Soyasidan hisoblash {Enter}')
  expect(screen.getByRole('textbox')).toHaveValue('')
  await press('Ovoz berish: Soyasidan hisoblash')
  await press('Ovoz berish: Soyasidan hisoblash')
  await press('Ovoz berish: Qadam bilan o‘lchash')
  expect(status()).toHaveTextContent('Hozircha eng kuchli fikr: Soyasidan hisoblash')
  for (let count = 0; count < 9; count++) await userEvent.type(screen.getByRole('textbox'), `${count}{Enter}`)
  expect(screen.getAllByRole('listitem')).toHaveLength(12)
})

it('klaster: xato shox rad etiladi, hammasi joylashsa tayyor', async () => {
  open('cluster')
  await press('Formulalari')
  expect(status()).toHaveTextContent('Bu shoxga emas')
  for (const branch of ['Turlari', 'Elementlari', 'Formulalari', 'Elementlari', 'Turlari', 'Formulalari']) await press(branch)
  expect(screen.getByRole('heading')).toHaveTextContent('Klaster tayyor')
  expect(screen.getByText('a² + b² = c²')).toBeInTheDocument()
  await press('Qaytadan')
  expect(status()).toHaveTextContent('0 / 6')
})

it('B-B-B: savollar darsdan keyin javobga aylanadi', async () => {
  open('kwl')
  await press('Bilaman')
  await press('Bilishni xohlayman')
  await press('Bilishni xohlayman')
  const learned = within(screen.getByRole('heading', { name: 'Bildim' }).parentElement!)
  expect(learned.queryAllByRole('listitem')).toHaveLength(0)
  await press('Darsni o‘tkazish')
  expect(learned.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
    '80 · 0,25 = 20',
    'Ha, 4% arzonlashadi: 1,2 · 0,8 = 0,96',
  ])
  await press('Qaytadan')
  for (let count = 0; count < 3; count++) await press('Bilaman')
  expect(screen.getByText(/keyingi, qiyinroq savoldan/)).toBeInTheDocument()
})

it('loyiha: bosqichma-bosqich tugaydi, boshqa loyiha boshidan boshlanadi', async () => {
  open('project')
  for (let count = 0; count < 4; count++) await press('Bosqich bajarildi')
  expect(status()).toHaveTextContent('Loyiha tayyor!')
  await press('Sinf statistikasi')
  expect(status()).toBeEmptyDOMElement()
  expect(screen.getByText(/qancha vaqtda yetib keladi/)).toBeInTheDocument()
})
