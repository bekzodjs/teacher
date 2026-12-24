import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App'
import { makeContent } from './test/content'

it('menyudagi har havola sahifadagi mavjud bo‘limga olib boradi', () => {
  const { container } = render(<App content={makeContent()} lang="uz" />)
  const links = within(screen.getByRole('navigation')).getAllByRole('link')
  expect(links).toHaveLength(8)
  for (const link of links) expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull()
})

it('sertifikat rasmi oynada ochiladi va yopiladi', async () => {
  render(<App content={makeContent()} lang="uz" />)
  await userEvent.click(screen.getByRole('button', { name: /Rasmli/ }))
  const dialog = screen.getByRole('dialog', { name: 'Rasmli' })
  expect(within(dialog).getByRole('img')).toHaveAttribute('src', '/images/a.webp')
  await userEvent.click(within(dialog).getByRole('button', { name: 'Yopish' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('til almashsa, formaga yozilgan matn yo‘qolmaydi', async () => {
  render(<App content={makeContent()} lang="uz" />)
  await userEvent.type(screen.getByLabelText('Ism'), 'Aziza')
  await userEvent.click(screen.getByRole('link', { name: 'EN' }))
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bosh sarlavha (en)')
  expect(screen.getByLabelText('Ism (en)')).toHaveValue('Aziza')
})
