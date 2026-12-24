import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { Message } from '../api'
import { fakeServer } from '../test/server'
import AdminPage from './AdminPage'
import type { Section } from './schema'

const sections: Section[] = [
  { key: 'hero', label: 'Bosh qism', fields: [{ key: 'nom', label: 'Nomi', type: 'text', max: 40 }] },
  { key: 'about', label: 'Men haqimda', fields: [{ key: 'matn', label: 'Matn', type: 'text', max: 40 }] },
]
const message: Message = {
  id: 1,
  name: 'Aziza',
  organization: '',
  contact: '@aziza',
  subject: 'Savol',
  text: 'Salom',
  isRead: false,
  createdAt: '2026-12-23T09:00:00.000Z',
}
const review = { id: 3, name: 'Dilnoza', start: '', result: '', text: 'Yaxshi', contact: '', createdAt: message.createdAt }
const server = () =>
  fakeServer({
    'GET /api/auth': { body: { ready: true, canSetUp: false } },
    'POST /api/auth/login': { body: { token: 'sir' } },
    'POST /api/auth/logout': { status: 204 },
    'GET /api/content/schema': { body: sections },
    'GET /api/content': { body: { hero: { nom: 'Ali' }, about: { matn: 'Ustoz' }, seo: { siteUrl: 'https://ali.uz' } } },
    'GET /api/messages': { body: [message] },
    'PATCH /api/messages/1': { body: { ...message, isRead: true } },
    'GET /api/reviews': { body: [review] },
    'POST /api/reviews/3/approve': { body: { items: [] } },
    'PUT /api/content/hero': { body: { nom: 'Ali!' } },
    'GET /api/backups': { body: { folder: 'D:\\nusxa', count: 0, lastAt: null } },
  })

const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))
async function login() {
  await userEvent.type(await screen.findByLabelText('Login'), 'bekzod')
  await userEvent.type(screen.getByLabelText('Parol'), 'uzun-parol')
  await click('Kirish')
}
const tab = (name: string) => within(screen.getByRole('navigation')).getByRole('button', { name: new RegExp(`^${name}`) })

describe('kirish', () => {
  it('login va parol bilan kiradi va shu oynada eslab qoladi', async () => {
    const { sent } = server()
    render(<AdminPage />)
    await login()
    expect(await screen.findByRole('heading', { name: 'Xabarlar' })).toBeInTheDocument()
    expect(JSON.parse(sent('POST /api/auth/login')!.body as string)).toEqual({ login: 'bekzod', password: 'uzun-parol' })
    expect(sent('GET /api/content/schema')!.headers).toEqual({ Authorization: 'Bearer sir' })
    expect(sessionStorage.getItem('admin-token')).toBe('sir')
    expect(document.title).toBe('Boshqaruv paneli')
  })

  it('shu oynada avval kirgan bo‘lsa, qayta so‘ramaydi', async () => {
    server()
    sessionStorage.setItem('admin-token', 'sir')
    render(<AdminPage />)
    expect(screen.getByText('Yuklanyapti…')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Xabarlar' })).toBeInTheDocument()
  })

  it('birinchi marta login va parolni o‘zi qo‘yadi', async () => {
    const { answers, sent } = server()
    answers['GET /api/auth'] = { body: { ready: false, canSetUp: true } }
    answers['POST /api/auth/setup'] = { status: 201, body: { token: 'yangi' } }
    render(<AdminPage />)
    await userEvent.type(await screen.findByLabelText('Login'), 'bekzod')
    const password = screen.getByLabelText('Parol (kamida 8 ta belgi)')
    expect(password).toHaveAttribute('minlength', '8')
    await userEvent.type(password, 'uzun-parol')
    await click('Saqlash va kirish')
    expect(await screen.findByRole('heading', { name: 'Xabarlar' })).toBeInTheDocument()
    expect(sent('GET /api/messages')!.headers).toEqual({ Authorization: 'Bearer yangi' })
  })

  it('internetdan birinchi parolni qo‘ydirmaydi, nima qilishni aytadi', async () => {
    server().answers['GET /api/auth'] = { body: { ready: false, canSetUp: false } }
    render(<AdminPage />)
    expect(await screen.findByText('npm run admin')).toBeInTheDocument()
    expect(screen.queryByLabelText('Login')).not.toBeInTheDocument()
  })

  it.each([
    [401, 'Login yoki parol noto‘g‘ri'],
    [429, 'So‘rovlar ko‘payib ketdi'],
    [500, 'Server javob bermadi'],
  ])('kirishda server %d qaytarsa, login qoladi, parol tozalanadi', async (status, text) => {
    server().answers['POST /api/auth/login'] = { status }
    render(<AdminPage />)
    await login()
    expect(await screen.findByRole('alert')).toHaveTextContent(text)
    expect(screen.getByLabelText('Login')).toHaveValue('bekzod')
    expect(screen.getByLabelText('Parol')).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Kirish' })).toBeEnabled()
    expect(sessionStorage.getItem('admin-token')).toBeNull()
  })

  it('boshqa oynada parol qo‘yib bo‘lingan bo‘lsa, shuni aytadi', async () => {
    const { answers } = server()
    answers['GET /api/auth'] = { body: { ready: false, canSetUp: true } }
    answers['POST /api/auth/setup'] = { status: 409 }
    render(<AdminPage />)
    await userEvent.type(await screen.findByLabelText('Login'), 'bekzod')
    await userEvent.type(screen.getByLabelText(/^Parol \(/), 'uzun-parol')
    await click('Saqlash va kirish')
    expect(await screen.findByRole('alert')).toHaveTextContent('avvalroq qo‘yilgan')
  })

  it('parolni ko‘rsatadi va yashiradi', async () => {
    server()
    render(<AdminPage />)
    await screen.findByLabelText('Login')
    expect(screen.getByLabelText('Parol')).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByLabelText('Parolni ko‘rsatish'))
    expect(screen.getByLabelText('Parol')).toHaveAttribute('type', 'text')
  })

  it('server o‘chiq bo‘lsa, qayta urinish tugmasi chiqadi', async () => {
    server().answers['GET /api/auth'] = { status: 500 }
    render(<AdminPage />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Server javob bermadi')
    expect(screen.getByRole('button', { name: 'Qayta urinish' })).toBeInTheDocument()
  })

  it('kirgandan keyin ma’lumot yuklanmasa, qayta kirish shart emas', async () => {
    server().answers['GET /api/messages'] = { status: 500 }
    render(<AdminPage />)
    await login()
    expect(await screen.findByRole('button', { name: 'Qayta urinish' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Login')).not.toBeInTheDocument()
    expect(sessionStorage.getItem('admin-token')).toBe('sir')
  })

  it('chiqilsa, serverda ham, oynada ham yopiladi', async () => {
    const { sent } = server()
    render(<AdminPage />)
    await login()
    await screen.findByRole('navigation')
    await click('Chiqish')
    expect(await screen.findByLabelText('Login')).toBeInTheDocument()
    expect(sessionStorage.getItem('admin-token')).toBeNull()
    expect(sent('POST /api/auth/logout')!.headers).toEqual({ Authorization: 'Bearer sir' })
  })
})

describe('ichkarida', () => {
  async function open() {
    const fake = server()
    render(<AdminPage />)
    await login()
    await screen.findByRole('navigation')
    return fake
  }

  it('yangi xabarlar soni o‘qilgach yo‘qoladi', async () => {
    await open()
    expect(tab('Xabarlar')).toHaveTextContent('1 yangi')
    await click('O‘qildi deb belgilash')
    await waitFor(() => expect(tab('Xabarlar')).not.toHaveTextContent('yangi'))
  })

  it('kelgan fikr tasdiqlangach ro‘yxatdan chiqadi', async () => {
    await open()
    expect(tab('Kelgan fikrlar')).toHaveTextContent('1 yangi')
    await userEvent.click(tab('Kelgan fikrlar'))
    expect(screen.getByLabelText(/shu havolani/)).toHaveValue('https://ali.uz/fikr')
    await click('Saytga chiqarish')
    expect(await screen.findByText('Hozir yangi fikr yo‘q.')).toBeInTheDocument()
    expect(tab('Kelgan fikrlar')).not.toHaveTextContent('yangi')
  })

  it('boshqa bo‘limga o‘tib qaytsa, qoralama saqlanib turadi', async () => {
    await open()
    await userEvent.click(tab('Bosh qism'))
    await userEvent.type(screen.getByLabelText('Nomi'), '!')
    await userEvent.selectOptions(screen.getByLabelText('Bo‘lim'), 'Men haqimda')
    expect(screen.getByLabelText('Matn')).toHaveValue('Ustoz')
    expect(tab('Bosh qism')).toHaveTextContent('saqlanmagan')
    await userEvent.click(tab('Bosh qism'))
    expect(screen.getByLabelText('Nomi')).toHaveValue('Ali!')
  })

  it('saqlanmagan o‘zgarish bilan oyna yopilsa ogohlantiradi, saqlangach yo‘q', async () => {
    await open()
    const warned = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }))
    expect(warned()).toBe(false)
    await userEvent.click(tab('Bosh qism'))
    await userEvent.type(screen.getByLabelText('Nomi'), '!')
    expect(warned()).toBe(true)
    await click('Saqlash')
    await screen.findByText('Saqlandi, saytda ko‘rinadi')
    expect(tab('Bosh qism')).not.toHaveTextContent('saqlanmagan')
    expect(warned()).toBe(false)
  })

  it('kirish vaqti tugasa, qayta kirguncha qoralama yo‘qolmaydi', async () => {
    const { answers } = await open()
    await userEvent.click(tab('Bosh qism'))
    await userEvent.type(screen.getByLabelText('Nomi'), '!')
    answers['PUT /api/content/hero'] = { status: 401 }
    await click('Saqlash')
    expect(await screen.findByRole('alert')).toHaveTextContent('Kirish vaqti tugagan')
    await login()
    expect(await screen.findByLabelText('Nomi')).toHaveValue('Ali!')
  })

  it('xato xabari boshqa bo‘limga o‘tganda yopiladi', async () => {
    const { answers } = await open()
    answers['PATCH /api/messages/1'] = { status: 500 }
    await click('O‘qildi deb belgilash')
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    await userEvent.click(tab('Zaxira nusxa'))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(await screen.findByText('D:\\nusxa')).toBeInTheDocument()
  })
})
