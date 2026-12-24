import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import type { Plan } from '../content'
import type { Lang } from '../i18n'
import { empty, makeContent } from '../test/content'
import { planTexts } from './plan'

beforeEach(() => localStorage.clear())

const open = async (lang: Lang = 'uz') => {
  const view = render(<App content={makeContent()} lang={lang} page="fan/matematika" />)
  await userEvent.click(screen.getByRole('button', { name: /^≈ 3/ }))
  return { ...view, dialog: within(screen.getByRole('dialog')) }
}

describe('kunma-kun reja oynasi', () => {
  it('haftalar, kunlar va yakuniy loyiha chiqadi, kun raqami haftadan haftaga davom etadi', async () => {
    const { dialog } = await open()
    expect(dialog.getByRole('heading', { level: 2 })).toHaveTextContent('Matematika: kunma-kun reja')
    expect(dialog.getByText('Taxminan 3 kun, 2 hafta. Har kuni bitta dars.')).toBeInTheDocument()
    expect(dialog.getByRole('heading', { name: '1-hafta: Sonlar' })).toBeInTheDocument()
    expect(dialog.getByText('1–2-kun')).toBeInTheDocument()
    expect(dialog.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(['1', '2', '3'])
    expect(dialog.getByText('a + b').tagName).toBe('CODE')
    expect(dialog.getByRole('heading', { name: 'Yakuniy test' })).toBeInTheDocument()
    expect(dialog.getByText('Xatolar tahlili')).toBeInTheDocument()
  })

  it('tarjimasi yo‘q kun o‘zbekcha chiqadi, kunlar soni o‘zgarmaydi', async () => {
    const { dialog } = await open('ru')
    expect(dialog.getByRole('row', { name: '1 Дроби' })).toBeInTheDocument()
    expect(dialog.getByRole('row', { name: '3 Chiziqli' })).toBeInTheDocument()
  })

  it('mavzu katagi va pastdagi tugma ham ochadi, yopish tugmasi yopadi', async () => {
    render(<App content={makeContent()} lang="uz" page="fan/matematika" />)
    for (const name of ['Algebra', '3 kunlik rejani ko‘rish']) {
      await userEvent.click(screen.getByRole('button', { name }))
      await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Yopish' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    }
  })

  it('oynaning tashqarisi bosilsa yopiladi, ichi bosilsa yopilmaydi', async () => {
    await open()
    await userEvent.click(screen.getByText('Taxminan 3 kun, 2 hafta. Har kuni bitta dars.'))
    await userEvent.click(screen.getByRole('dialog'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('reja bo‘sh bo‘lsa, tugmalar chiqmaydi', () => {
    const content = makeContent()
    content.subjects.items[0].plan!.weeks = []
    render(<App content={content} lang="uz" page="fan/matematika" />)
    expect(screen.queryByRole('button', { name: /kun/ })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Algebra' })).toBeInTheDocument()
  })
})

describe('progress', () => {
  it('belgilar foizni o‘zgartiradi va boshqa tilda ham saqlanib qoladi', async () => {
    const { dialog, unmount } = await open()
    expect(dialog.getByText('0 / 2 bajarildi')).toBeInTheDocument()
    await userEvent.click(dialog.getByRole('checkbox', { name: 'Tenglama' }))
    expect(dialog.getByText('50%')).toBeInTheDocument()
    expect(dialog.getByRole('progressbar')).toHaveValue(1)
    unmount()
    const again = (await open('ru')).dialog
    expect(again.getByRole('checkbox', { name: 'Уравнение' })).toBeChecked()
    await userEvent.click(again.getByRole('checkbox', { name: 'Дроби' }))
    expect(again.getByText('Всё выполнено. Молодец!')).toBeInTheDocument()
    await userEvent.click(again.getByRole('checkbox', { name: 'Дроби' }))
    expect(again.getByText('Выполнено 1 из 2')).toBeInTheDocument()
  })

  it('xotira yopiq yoki buzilgan bo‘lsa ham ishlaydi', async () => {
    localStorage.setItem('reja: Matematika', '{buzilgan')
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('ruxsat yo‘q')
    })
    const { dialog } = await open()
    await userEvent.click(dialog.getByRole('checkbox', { name: 'Kasrlar' }))
    expect(dialog.getByRole('checkbox', { name: 'Kasrlar' })).toBeChecked()
    setItem.mockRestore()
  })
})

describe('admin o‘zgartirgan reja', () => {
  const row = (uz: string) => ({ text: { uz, ru: '', en: '' } })
  const edited = (change: (plan: Plan) => void) => {
    const content = makeContent()
    change(content.subjects.items[0].plan!)
    return content
  }
  const show = async (change: (plan: Plan) => void) => {
    render(<App content={edited(change)} lang="uz" page="fan/matematika" />)
    await userEvent.click(screen.getByRole('button', { name: /^≈/ }))
    return within(screen.getByRole('dialog'))
  }

  it('kun qo‘shilsa, keyingi raqamlar va jami o‘zi siljiydi', async () => {
    const dialog = await show(({ weeks }) => weeks[0].days.unshift(row('Yangi kun')))
    expect(dialog.getByText(/^Taxminan 4 kun, 2 hafta/)).toBeInTheDocument()
    expect(dialog.getByText('1–3-kun')).toBeInTheDocument()
    expect(dialog.getByText('4-kun')).toBeInTheDocument()
    expect(dialog.getByRole('row', { name: '2 Kasrlar' })).toBeInTheDocument()
  })

  it('kunlari o‘chirilgan hafta chiqmaydi va sanalmaydi', async () => {
    const dialog = await show(({ weeks }) => (weeks[0].days = []))
    expect(dialog.getByText(/^Taxminan 1 kun, 1 hafta/)).toBeInTheDocument()
    expect(dialog.getByRole('heading', { name: '1-hafta: Tenglamalar' })).toBeInTheDocument()
    expect(dialog.queryByText(/Sonlar/)).not.toBeInTheDocument()
  })

  it('loyiha va checkpointlar o‘chirilsa, bo‘sh bloklar qolmaydi', async () => {
    const dialog = await show((plan) => Object.assign(plan, { projectTitle: { uz: '', ru: '', en: '' }, project: [], checkpoints: [] }))
    expect(dialog.queryByRole('heading', { name: 'Yakuniy loyiha' })).not.toBeInTheDocument()
    expect(dialog.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('checkpoint qo‘shilsa, foiz qayta hisoblanadi, eski belgi o‘z joyida qoladi', async () => {
    localStorage.setItem('reja: Matematika', '["Tenglama","O‘chirilgan"]')
    const dialog = await show(({ checkpoints }) => checkpoints.unshift(row('Birinchi'), row('Tenglama')))
    expect(dialog.getByText('1 / 4 bajarildi')).toBeInTheDocument()
    expect(dialog.getByText('25%')).toBeInTheDocument()
    // Bir xil nomli ikkitasi birga belgilanmaydi.
    const same = dialog.getAllByRole('checkbox', { name: 'Tenglama' })
    expect(same.filter((box) => (box as HTMLInputElement).checked)).toHaveLength(1)
  })

  it('yopilmay qolgan kod belgisi matnni buzmaydi', async () => {
    const dialog = await show(({ weeks }) => (weeks[1].days = [row('`npm i` va `ochiq')]))
    expect(dialog.getByText('npm i').tagName).toBe('CODE')
    expect(dialog.getByRole('row', { name: '3 npm i va `ochiq' })).toBeInTheDocument()
  })
})

it('ruscha va inglizcha sonlar to‘g‘ri qo‘shimcha oladi', () => {
  const plan = (days: number): Plan => ({
    weeks: [{ title: empty, goal: empty, days: Array.from({ length: days }, () => ({ text: empty })) }],
    projectTitle: empty,
    project: [],
    checkpoints: [],
  })
  expect([1, 21, 42, 30].map((days) => planTexts(plan(days)).length.ru)).toEqual(['≈ 1 день', '≈ 21 день', '≈ 42 дня', '≈ 30 дней'])
  expect(planTexts(plan(1)).summary.en).toBe('About 1 day, 1 week. One lesson a day.')
  expect(planTexts(undefined).days).toBe(0)
})
