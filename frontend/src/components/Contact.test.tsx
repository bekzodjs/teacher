import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { Lang } from '../i18n'
import { makeContent } from '../test/content'
import { renderSite } from '../test/render'
import { fakeServer } from '../test/server'
import { Contact } from './Contact'

const POST = 'POST /api/messages'

async function fillAndSend(lang: Lang = 'uz') {
  const end = lang === 'uz' ? '' : ` (${lang})`
  await userEvent.type(screen.getByLabelText(`Ism${end}`), 'Aziza')
  await userEvent.type(screen.getByLabelText(`Telefon${end}`), '@aziza')
  await userEvent.type(screen.getByLabelText(`Xabar${end}`), 'Salom & rahmat')
  await userEvent.selectOptions(screen.getByLabelText(`Mavzu${end}`), `Savol${end}`)
  await userEvent.click(screen.getByRole('button', { name: `Yuborish${end}` }))
}

describe('aloqa formasi', () => {
  it('xabarni yuboradi, mavzu doim o‘zbekcha, keyin forma tozalanadi', async () => {
    const server = fakeServer({ [POST]: { status: 201, body: { ok: true } } })
    renderSite(<Contact />, makeContent(), 'ru')
    await fillAndSend('ru')
    expect(await screen.findByText('Yuborildi (ru)')).toBeInTheDocument()
    expect(JSON.parse(server.sent(POST)!.body as string)).toEqual({
      name: 'Aziza',
      organization: '',
      contact: '@aziza',
      subject: 'Savol',
      text: 'Salom & rahmat',
      website: '',
    })
    expect(screen.getByLabelText('Ism (ru)')).toHaveValue('')
    expect(screen.getByLabelText('Xabar (ru)')).toHaveValue('')
  })

  it('majburiy maydon bo‘sh bo‘lsa, yubormaydi', async () => {
    const server = fakeServer({})
    renderSite(<Contact />)
    await userEvent.type(screen.getByLabelText('Ism'), 'Aziza')
    await userEvent.click(screen.getByRole('button', { name: 'Yuborish' }))
    expect(server.requests()).toEqual([])
  })

  it('yuborilayotganda tugma ikkinchi marta bosilmaydi', async () => {
    let answer = () => {}
    const server = fakeServer({
      [POST]: () => new Promise((resolve) => (answer = () => resolve({ body: { ok: true } }))),
    })
    renderSite(<Contact />)
    await fillAndSend()
    const button = screen.getByRole('button', { name: 'Yuborilyapti' })
    expect(button).toBeDisabled()
    await userEvent.click(button)
    expect(server.requests()).toEqual([POST])
    answer()
    expect(await screen.findByText('Yuborildi')).toBeInTheDocument()
  })

  it.each([
    [500, 'Yuborilmadi'],
    [429, 'Juda ko‘p'],
  ])('server %d qaytarsa, matn qoladi va Telegram havolasi chiqadi', async (status, text) => {
    fakeServer({ [POST]: { status } })
    renderSite(<Contact />)
    await fillAndSend()
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(text))
    expect(screen.getByLabelText('Xabar')).toHaveValue('Salom & rahmat')
    const link = screen.getByRole('status').querySelector('a')!
    const url = new URL(link.href)
    expect(url.origin + url.pathname).toBe('https://t.me/ali_test')
    expect(url.searchParams.get('text')).toBe('Mavzu: Savol\nIsm: Aziza\nTelefon: @aziza\n\nSalom & rahmat')
  })

  it('mavzular ro‘yxati bo‘sh bo‘lsa ham yuboradi, tashkilot havolaga qo‘shiladi', async () => {
    const server = fakeServer({ [POST]: { status: 500 } })
    const content = makeContent()
    content.contact.subjects = []
    renderSite(<Contact />, content)
    await userEvent.type(screen.getByLabelText('Ism'), 'A')
    await userEvent.type(screen.getByLabelText('Tashkilot'), '110-maktab')
    await userEvent.type(screen.getByLabelText('Telefon'), 'B')
    await userEvent.type(screen.getByLabelText('Xabar'), 'C')
    await userEvent.click(screen.getByRole('button', { name: 'Yuborish' }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Yuborilmadi'))
    expect(JSON.parse(server.sent(POST)!.body as string).subject).toBe('-')
    const { href } = screen.getByRole('status').querySelector('a')!
    expect(new URL(href).searchParams.get('text')).toBe('Ism: A\nTashkilot: 110-maktab\nTelefon: B\n\nC')
  })

  it('botlar uchun yashirin maydon to‘ldirilsa, qiymati ham ketadi', async () => {
    const server = fakeServer({ [POST]: { body: { ok: true } } })
    const { container } = renderSite(<Contact />)
    await userEvent.type(container.querySelector('[name=website]')!, 'spam')
    await fillAndSend()
    expect(JSON.parse(server.sent(POST)!.body as string).website).toBe('spam')
  })
})

describe('aloqa havolalari', () => {
  const href = (name: string | RegExp) => screen.getByRole('link', { name }).getAttribute('href')

  it('telefon, Telegram, email, Instagram va LinkedIn', () => {
    renderSite(<Contact />)
    expect(href('+998 90 123 45 67')).toBe('tel:+998901234567')
    expect(href('@ali_test')).toBe('https://t.me/ali_test')
    expect(href('ali@example.uz')).toBe('mailto:ali@example.uz')
    expect(href('Instagram: ali.rasm')).toBe('https://www.instagram.com/ali.rasm/')
    expect(href('in/ali-in')).toBe('https://www.linkedin.com/in/ali-in/')
  })

  it('Instagram va LinkedIn yozilmagan bo‘lsa, chiqmaydi', () => {
    const content = makeContent()
    content.person.instagram = content.person.linkedin = ''
    renderSite(<Contact />, content)
    expect(screen.queryByRole('link', { name: /^in\/|Instagram/ })).not.toBeInTheDocument()
  })

  it('manzil bosilganda xarita ochiladi, havola bo‘sh bo‘lsa, oddiy yozuv bo‘ladi', () => {
    const { unmount } = renderSite(<Contact />)
    const map = screen.getByRole('link', { name: 'Toshkent. Xaritada ochish' })
    expect(map).toHaveAttribute('href', 'https://xarita.uz/yunusobod')
    expect(map).toHaveAttribute('target', '_blank')
    unmount()
    const content = makeContent()
    content.person.map = ''
    renderSite(<Contact />, content)
    expect(screen.queryByRole('link', { name: /Xaritada/ })).not.toBeInTheDocument()
    expect(screen.getByText('Toshkent')).toBeInTheDocument()
  })
})

describe('sarlavha va kataklar', () => {
  it('ikkinchi qator alohida rangda chiqadi, yozilmagan bo‘lsa chiqmaydi', () => {
    const { unmount } = renderSite(<Contact />)
    expect(screen.getByRole('heading', { name: 'Bog‘lanish Gaplashamiz' }).querySelector('span')).toHaveTextContent('Gaplashamiz')
    unmount()
    const content = makeContent()
    content.contact.accent = { uz: '', ru: '', en: '' }
    renderSite(<Contact />, content)
    expect(screen.getByRole('heading', { name: 'Bog‘lanish' }).querySelector('span')).toBeNull()
  })

  it('kataklar ichida /admin da yozilgan izohlar turadi', () => {
    renderSite(<Contact />)
    expect(screen.getByLabelText('Ism')).toHaveAttribute('placeholder', 'Ismni yozing')
    expect(screen.getByLabelText('Tashkilot')).toHaveAttribute('placeholder', 'Markaz nomi')
    expect(screen.getByLabelText('Telefon')).toHaveAttribute('placeholder', 'Raqam yozing')
    expect(screen.getByLabelText('Xabar')).toHaveAttribute('placeholder', 'Xabarni yozing')
  })
})
