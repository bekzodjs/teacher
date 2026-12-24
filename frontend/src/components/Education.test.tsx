import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { empty, makeContent } from '../test/content'
import { renderSite } from '../test/render'
import { Education } from './Education'

const university = (name: string) => screen.getByRole('heading', { name }).closest('li')!

it('hozirgi o‘qish joyi alohida rangda', () => {
  renderSite(<Education onOpen={vi.fn()} />)
  expect(screen.getByText('O‘qiyapman')).toHaveClass('g')
  expect(screen.getByText('Bitirgan')).not.toHaveClass('g')
})

it('rasm muallifi va litsenziyasi havolasi bilan yoziladi', () => {
  renderSite(<Education onOpen={vi.fn()} />)
  const card = within(university('Milliy universitet'))
  expect(card.getByRole('img', { name: 'Milliy universitet' })).toHaveAttribute('src', '/images/bino.jpg')
  expect(card.getByText(/Muallif/)).toHaveTextContent('Surat: Muallif, CC BY, kesilgan')
  expect(card.getByRole('link', { name: 'CC BY' })).toHaveAttribute('href', 'https://example.uz/litsenziya')
})

it('havolalar bo‘lmasa, muallif oddiy matn bo‘lib qoladi', () => {
  const content = makeContent()
  Object.assign(content.education.universities[0].credit, { source: '', licenseUrl: '', license: '' })
  renderSite(<Education onOpen={vi.fn()} />, content)
  expect(screen.getByText(/Muallif/)).toHaveTextContent('Surat: Muallif, kesilgan')
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
})

it('rasmsiz kartada rasm ham, muallif ham chiqmaydi', () => {
  renderSite(<Education onOpen={vi.fn()} />)
  const card = university('Texnologiya universiteti')
  expect(card).toHaveClass('no-pic')
  expect(card.querySelector('img, .credit')).toBeNull()
})

it('tillar yozilmagan bo‘lsa, qatori chiqmaydi', () => {
  const content = makeContent()
  content.education.languages = empty
  renderSite(<Education onOpen={vi.fn()} />, content)
  expect(screen.queryByText('Tillar:')).not.toBeInTheDocument()
})

it('kurslar chiqadi, yo‘q bo‘lsa sarlavhasi ham chiqmaydi', () => {
  const content = makeContent()
  const { container, unmount } = renderSite(<Education onOpen={vi.fn()} />, content)
  for (const value of ['Malaka kursi', 'Mahorat markazi', 'Kurs izohi'])
    expect(screen.getByText(value)).toBeInTheDocument()
  expect(container.querySelector('.beside figure')).not.toBeNull()
  unmount()
  content.education.courses = []
  renderSite(<Education onOpen={vi.fn()} />, content)
  expect(screen.queryByText('Kurslar va malaka oshirish')).not.toBeInTheDocument()
})

it('surat bosilsa kattalashadi, izohsizida bo‘sh izoh chiqmaydi', async () => {
  const content = makeContent()
  content.education.photos.push({ image: '/images/b.webp', caption: empty })
  const onOpen = vi.fn()
  const { container } = renderSite(<Education onOpen={onOpen} />, content)
  await userEvent.click(screen.getByRole('button', { name: 'Kattalashtirish: Marosim' }))
  expect(onOpen).toHaveBeenCalledWith({ src: '/images/surat.webp', title: 'Marosim' })
  expect(container.querySelectorAll('figure')).toHaveLength(2)
  expect(container.querySelectorAll('figcaption')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Kattalashtirish' })).toBeInTheDocument()
})
