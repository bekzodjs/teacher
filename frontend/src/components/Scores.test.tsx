import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { empty, makeContent, text } from '../test/content'
import { renderSite } from '../test/render'
import { Scores } from './Scores'

it('ballar va chiziqlar ma’lumotga mos', () => {
  const { container } = renderSite(<Scores onOpen={vi.fn()} />)
  const [sat, ielts] = container.querySelectorAll('.num')
  expect(sat).toHaveTextContent('650/ 800')
  expect(ielts).toHaveTextContent('6.0/ 9')
  // 200 dan 800 gacha bo‘lgan shkalada 650 bu 75 foiz.
  expect(container.querySelector<HTMLElement>('.bar i')!.style.width).toBe('75%')
  expect(container.querySelectorAll('.ielts .bar .on')).toHaveLength(6)
  expect(screen.getByText('Writing')).toHaveTextContent('Writing6.5')
})

it('rasmlarni kattalashtiradi, havolani yangi oynada ochadi', async () => {
  const onOpen = vi.fn()
  renderSite(<Scores onOpen={onOpen} />)
  await userEvent.click(screen.getByRole('button', { name: 'SAT natija' }))
  expect(onOpen).toHaveBeenLastCalledWith({ src: '/images/sat.webp', title: 'SAT natija' })
  await userEvent.click(screen.getByRole('button', { name: 'IELTS hujjati' }))
  expect(onOpen).toHaveBeenLastCalledWith({ src: '/images/ielts.webp', title: 'IELTS natija' })
  expect(screen.getByRole('link', { name: 'SAT sertifikati' })).toHaveAttribute('target', '_blank')
})

it('rasm va havola qo‘yilmagan bo‘lsa, tugmalari ham yo‘q', () => {
  const content = makeContent()
  content.scores.sat.image = content.scores.sat.link = content.scores.ielts.image = ''
  renderSite(<Scores onOpen={vi.fn()} />, content)
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
})

it('boshqa imtihonlar: eng yuqori ball faqat yozilgan bo‘lsa chiqadi', () => {
  const content = makeContent()
  content.scores.others = [
    { name: text('CEFR'), score: 'C1', max: '', text: empty, image: '', link: '' },
    { name: text('Milliy'), score: '70', max: '75', text: empty, image: '/a.webp', link: '' },
  ]
  renderSite(<Scores onOpen={vi.fn()} />, content)
  expect(screen.getByText('C1')).toHaveTextContent(/^C1$/)
  expect(screen.getByRole('button', { name: /Milliy/ })).toHaveTextContent('70/ 75')
})
