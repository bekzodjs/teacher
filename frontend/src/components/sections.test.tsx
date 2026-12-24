import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { empty, makeContent, text } from '../test/content'
import { renderSite } from '../test/render'
import { About } from './About'
import { Experience } from './Experience'
import { ExtraSections } from './ExtraSections'
import { Footer } from './Footer'
import { Hero } from './Hero'

describe('Hero', () => {
  it('joylashuv belgili fakt xaritani ochadi, boshqasi oddiy yozuv', () => {
    const content = makeContent()
    content.hero.facts = [
      { icon: 'pin', text: { uz: 'Toshkent', ru: '', en: '' } },
      { icon: 'globe', text: { uz: 'IELTS 6.0', ru: '', en: '' } },
    ]
    renderSite(<Hero />, content)
    expect(screen.getByRole('link', { name: /^Toshkent/ })).toHaveAttribute('href', content.person.map)
    expect(screen.queryByRole('link', { name: /IELTS 6.0/ })).not.toBeInTheDocument()
  })

  it('sarlavha, ballar, faktlar va aloqa tugmasi', () => {
    const { container } = renderSite(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bosh sarlavha')
    const [sat, ielts] = container.querySelectorAll('.tile')
    expect(sat).toHaveTextContent('650/ 800')
    expect(ielts).toHaveTextContent('6.0')
    expect(screen.getByText('Bitta fakt')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Taklif qilish' })).toHaveAttribute('href', '#aloqa')
    expect(screen.getByRole('img', { name: 'Ali Valiyev, O‘qituvchi' })).toBeInTheDocument()
  })

  it('rezyume: boshqa saytdagisi ochiladi, yuklangani ism bilan saqlanadi', () => {
    const content = makeContent()
    const { unmount } = renderSite(<Hero />, content)
    const button = () => screen.getByRole('link', { name: 'Rezyumeni olish' })
    expect(button()).toHaveAttribute('href', 'https://example.uz/cv.pdf')
    expect(button()).not.toHaveAttribute('download')
    unmount()
    content.person.cv = '/uploads/abc.pdf'
    renderSite(<Hero />, content)
    expect(button()).toHaveAttribute('download', 'Ali Valiyev.pdf')
  })
})

it('About: fan uchun yuklangan rasm tayyor rasm o‘rnida chiqadi', () => {
  renderSite(<About onOpen={vi.fn()} />)
  const card = (name: string) => screen.getByRole('heading', { name }).closest('li')!
  expect(card('Matematika').querySelector('svg')).not.toBeNull()
  expect(card('Fizika').querySelector('svg')).toBeNull()
  expect(card('Fizika').querySelector('img')).toHaveAttribute('src', '/uploads/fizika.webp')
  expect(screen.getByText('Yutuq')).toBeInTheDocument()
})

it('About: yuz rasmi sichqonchaga qarab buriladi, bosilsa katta ochiladi', async () => {
  const onOpen = vi.fn()
  renderSite(<About onOpen={onOpen} />)
  const face = screen.getByRole('button', { name: 'Kattalashtirish: Ali Valiyev' })
  vi.spyOn(face, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 100, height: 100 } as DOMRect)
  fireEvent.pointerMove(face, { pointerType: 'touch', clientX: 100, clientY: 0 })
  expect(face.style.getPropertyValue('--x')).toBe('')
  fireEvent.pointerMove(face, { pointerType: 'mouse', clientX: 100, clientY: 0 })
  expect([face.style.getPropertyValue('--x'), face.style.getPropertyValue('--y')]).toEqual(['0.5', '-0.5'])
  await userEvent.click(face)
  expect(onOpen).toHaveBeenCalledWith({ src: '/images/yuz.jpg', title: 'Ali Valiyev' })
})

describe('About: qo‘shimcha', () => {
  it('sahifasi bor fan havola, matni yo‘q fan oddiy karta', () => {
    renderSite(<About onOpen={vi.fn()} />)
    expect(screen.getByRole('link', { name: 'Matematika' })).toHaveAttribute('href', '/fan/matematika')
    expect(screen.queryByRole('link', { name: 'Fizika' })).not.toBeInTheDocument()
  })

  it('ajratilgan gap yozilmasa, tasma chiqmaydi', () => {
    const { container, unmount } = renderSite(<About onOpen={vi.fn()} />)
    expect(container.querySelector('.note')).toHaveTextContent('Rus tilida hamIkki tilda')
    unmount()
    const content = makeContent()
    content.about.noteTitle = empty
    expect(renderSite(<About onOpen={vi.fn()} />, content).container.querySelector('.note')).toBeNull()
  })
})

describe('Experience', () => {
  it('ish joylari, hujjati va rezyume', () => {
    renderSite(<Experience />)
    const job = within(screen.getByRole('listitem'))
    for (const value of ['2022', 'Ustoz', '21-maktab', 'Dars berdim'])
      expect(job.getByText(value)).toBeInTheDocument()
    expect(job.getByRole('link', { name: 'Ish joyidan hujjat' })).toHaveAttribute('href', 'https://example.uz/ish')
    expect(screen.getByRole('heading', { name: 'Rezyumem' })).toBeInTheDocument()
  })

  it('ish joyi yo‘q bo‘lsa, faqat rezyume qoladi', () => {
    const content = makeContent()
    content.experience.jobs = []
    renderSite(<Experience />, content)
    expect(screen.getAllByRole('heading')).toHaveLength(1)
    expect(screen.getByRole('heading')).toHaveTextContent('Rezyumem')
  })
})

describe('ExtraSections', () => {
  it('bo‘lim qo‘shilmagan bo‘lsa, hech narsa chiqmaydi', () => {
    expect(renderSite(<ExtraSections onOpen={vi.fn()} />).container).toBeEmptyDOMElement()
  })

  it('kartaning rasmi kattalashadi, havolasi ochiladi', async () => {
    const content = makeContent()
    const card = { title: text('Karta'), text: text('Matn'), image: '/a.webp', link: 'https://example.uz' }
    content.extra.sections = [
      { title: text('Fikrlar'), text: text('Kirish'), cards: [card] },
      { title: text('Yalang‘och'), text: empty, cards: [{ ...card, image: '', link: '' }] },
    ]
    const onOpen = vi.fn()
    renderSite(<ExtraSections onOpen={onOpen} />, content)
    await userEvent.click(screen.getByRole('button', { name: 'Kattalashtirish: Karta' }))
    expect(onOpen).toHaveBeenCalledWith({ src: '/a.webp', title: 'Karta' })
    expect(screen.getByRole('link', { name: 'Havolani ochish' })).toHaveAttribute('href', 'https://example.uz')
    const bare = screen.getByRole('heading', { name: 'Yalang‘och' }).parentElement!
    expect(bare.querySelector('.intro, button, a')).toBeNull()
  })
})

describe('Footer', () => {
  const links = () =>
    within(screen.getByRole('list'))
      .getAllByRole('link')
      .map((link) => link.textContent)

  it('ijtimoiy tarmoqlar va joriy yil', () => {
    renderSite(<Footer />)
    expect(links()).toEqual(['Telegram', 'Instagram', 'LinkedIn', 'GitHub'])
    expect(screen.getByText(`© ${new Date().getFullYear()}`)).toBeInTheDocument()
  })

  it('yozilmagan tarmoq chiqmaydi', () => {
    const content = makeContent()
    content.person.instagram = content.person.linkedin = content.person.github = ''
    renderSite(<Footer />, content)
    expect(links()).toEqual(['Telegram'])
  })
})
