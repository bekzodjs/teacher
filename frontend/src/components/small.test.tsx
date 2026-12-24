import type { ReactElement } from 'react'
import { createEvent, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderSite } from '../test/render'
import { SubjectArt } from './Art'
import { DocumentDialog } from './DocumentDialog'
import { Icon } from './Icon'
import { OpenDocument } from './OpenDocument'

describe('OpenDocument', () => {
  const show = (image: string, link: string, onOpen = vi.fn()) =>
    render(
      <OpenDocument image={image} link={link} title="Nomi" onOpen={onOpen}>
        Hujjat
      </OpenDocument>,
    )

  it('rasm ham, havola ham bo‘lsa, rasm ustun', async () => {
    const onOpen = vi.fn()
    show('/a.webp', 'https://example.uz', onOpen)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Hujjat' }))
    expect(onOpen).toHaveBeenCalledWith({ src: '/a.webp', title: 'Nomi' })
  })

  it('faqat havola bo‘lsa, havola', () => {
    show('', 'https://example.uz')
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.uz')
  })

  it('ikkalasi ham bo‘lmasa, bosilmaydigan matn', () => {
    show('', '')
    expect(screen.getByText('Hujjat').tagName).toBe('DIV')
  })
})

describe('DocumentDialog', () => {
  it('rasm yuklangach, o‘lchami uchun nisbatini beradi', () => {
    renderSite(<DocumentDialog src="/a.webp" title="SAT" onClose={vi.fn()} />)
    const image = screen.getByAltText('SAT')
    Object.defineProperties(image, { naturalWidth: { value: 300 }, naturalHeight: { value: 400 } })
    fireEvent.load(image)
    expect(image.style.getPropertyValue('--ratio')).toBe('0.75')
  })

  const open = () => {
    const onClose = vi.fn()
    renderSite(<DocumentDialog src="/a.webp" title="SAT" onClose={onClose} />)
    return { onClose, dialog: screen.getByRole('dialog', { name: 'SAT' }) }
  }

  it('chizilishi bilan ochiladi', () => {
    expect(open().dialog).toHaveAttribute('open')
  })

  it('tashqarisi bosilsa yopiladi, rasmning o‘zi bosilsa yopilmaydi', async () => {
    const { onClose, dialog } = open()
    await userEvent.click(screen.getByRole('img', { name: 'SAT' }))
    expect(onClose).not.toHaveBeenCalled()
    await userEvent.click(dialog)
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('Esc (brauzerning cancel hodisasi) yopadi', () => {
    const { onClose, dialog } = open()
    fireEvent(dialog, createEvent('cancel', dialog))
    expect(onClose).toHaveBeenCalledOnce()
  })
})

describe('bazadan noma’lum nom kelsa', () => {
  const draw = (element: ReactElement) => render(element).container.innerHTML

  it('Icon belgisiz qolmaydi', () => {
    expect(draw(<Icon name="yoq" />)).toBe(draw(<Icon name="check" />))
    expect(draw(<Icon name="phone" />)).not.toBe(draw(<Icon name="check" />))
  })

  it('SubjectArt rasmsiz qolmaydi', () => {
    expect(draw(<SubjectArt name="yoq" />)).toBe(draw(<SubjectArt name="book" />))
    expect(draw(<SubjectArt name="sat" />)).not.toBe(draw(<SubjectArt name="book" />))
  })
})
