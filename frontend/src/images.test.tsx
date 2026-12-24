import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { SiteImage } from './components/SiteImage'
import { srcSetOf } from './images'

it('saytdagi rasmning kichik nusxalarini sanaydi', () => {
  expect(srcSetOf('/uploads/a.jpg')).toMatch(/^\/uploads\/a\.jpg\?w=160 160w, .*\/uploads\/a\.jpg\?w=1600 1600w$/)
  expect(srcSetOf('/images/rasm 1.PNG')).toContain('/images/rasm%201.PNG?w=320 320w')
})

it.each(['https://example.uz/a.jpg', '/favicon.svg', '/uploads/a.pdf', '/uploads/a.jpg?w=5', ''])('%s o‘zgarmaydi', (src) => {
  expect(srcSetOf(src)).toBeUndefined()
})

it('SiteImage asl rasmni ham qoldiradi', () => {
  render(<SiteImage src="/images/a.webp" sizes="50vw" alt="Surat" />)
  const image = screen.getByRole('img')
  expect(image).toHaveAttribute('src', '/images/a.webp')
  expect(image).toHaveAttribute('sizes', '50vw')
})
