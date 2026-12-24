import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { empty, makeContent } from '../test/content'
import { renderSite } from '../test/render'
import { Certificates } from './Certificates'

it('muqova va sertifikat bosilsa, o‘z rasmi ochiladi', async () => {
  const onOpen = vi.fn()
  const { container } = renderSite(<Certificates onOpen={onOpen} />)
  await userEvent.click(container.querySelector('#zoom')!)
  expect(onOpen).toHaveBeenLastCalledWith({ src: '/images/sertifikat.webp', title: 'Kursni tugatganman' })
  await userEvent.click(screen.getByRole('button', { name: /Rasmli/ }))
  expect(onOpen).toHaveBeenLastCalledWith({ src: '/images/a.webp', title: 'Rasmli' })
  expect(screen.getByRole('link', { name: /Havolali/ })).toHaveAttribute('href', 'https://example.uz/b')
})

it('6 tadan ko‘p sertifikatda ro‘yxat butun kenglikni oladi', () => {
  const content = makeContent()
  const [item] = content.certificates.items
  content.certificates.items = Array(6).fill(item)
  const { container, unmount } = renderSite(<Certificates onOpen={vi.fn()} />, content)
  expect(container.querySelector('.many')).toBeNull()
  unmount()
  content.certificates.items = Array(7).fill(item)
  expect(renderSite(<Certificates onOpen={vi.fn()} />, content).container.querySelector('.many')).not.toBeNull()
})

it('muqova bo‘lmasa, bo‘sh joy qolmaydi', () => {
  const content = makeContent()
  content.certificates.cover = ''
  const { container } = renderSite(<Certificates onOpen={vi.fn()} />, content)
  expect(container.querySelector('#zoom')).toBeNull()
  expect(container.querySelector('.certs')).toHaveClass('no-cover')
})

it('faqat sertifikatlar chiqadi: rezyume va suratlar boshqa bo‘limlarda', () => {
  const { container } = renderSite(<Certificates onOpen={vi.fn()} />)
  expect(container.querySelector('.cv, figure')).toBeNull()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

it('markaz logosi va qo‘lyozma gap chiqadi, admin o‘chirsa bo‘sh joy qolmaydi', () => {
  const content = makeContent()
  const { container, unmount } = renderSite(<Certificates onOpen={vi.fn()} />, content, 'ru')
  expect(container.querySelector('.cover-name img')).toHaveAttribute('src', '/images/markaz.png')
  expect(screen.getByText('Bilim kuch (ru)')).toBeInTheDocument()
  unmount()
  Object.assign(content.certificates, { coverLogo: '', coverTitle: empty, motto: empty })
  const changed = renderSite(<Certificates onOpen={vi.fn()} />, content).container
  expect(changed.querySelector('.cover-name, .motto')).toBeNull()
})
