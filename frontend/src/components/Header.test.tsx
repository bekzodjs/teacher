import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { makeContent } from '../test/content'
import { renderSite } from '../test/render'
import { Header } from './Header'

const menu = () => screen.getByRole('button', { name: 'Menyu' })
const isOpen = () => {
  const open = screen.getByRole('navigation').classList.contains('open')
  expect(menu()).toHaveAttribute('aria-expanded', String(open))
  return open
}

describe('menyu', () => {
  it('tugma bilan ochiladi va yopiladi', async () => {
    renderSite(<Header />)
    expect(isOpen()).toBe(false)
    await userEvent.click(menu())
    expect(isOpen()).toBe(true)
    await userEvent.click(menu())
    expect(isOpen()).toBe(false)
  })

  it.each([
    ['havola bosilsa', () => userEvent.click(screen.getByRole('link', { name: 'Aloqa' }))],
    ['Esc bosilsa', () => userEvent.keyboard('{Escape}')],
    ['tashqarisiga tegilsa', () => userEvent.click(document.body)],
  ])('%s, yopiladi', async (_, close) => {
    renderSite(<Header />)
    await userEvent.click(menu())
    await close()
    expect(isOpen()).toBe(false)
  })

  it('boshqa tugma bosilsa, ochiq qoladi', async () => {
    renderSite(<Header />)
    await userEvent.click(menu())
    await userEvent.keyboard('a')
    expect(isOpen()).toBe(true)
  })

  it('ish joyi yozilmagan bo‘lsa, "Tajriba" havolasi yo‘q', () => {
    const content = makeContent()
    content.experience.jobs = []
    renderSite(<Header />, content)
    expect(screen.queryByRole('link', { name: 'Tajriba' })).not.toBeInTheDocument()
  })
})

describe('til tugmalari', () => {
  it('tanlangan tilni belgilaydi va almashtiradi', async () => {
    renderSite(<Header />)
    expect(screen.getByRole('link', { name: 'UZ' })).toHaveAttribute('aria-current', 'true')
    await userEvent.click(screen.getByRole('link', { name: 'RU' }))
    expect(screen.getByRole('link', { name: 'RU' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'Aloqa (ru)' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/ru')
  })

  it('tanlangan til yana bosilsa, tarixga yangi yozuv qo‘shilmaydi', async () => {
    renderSite(<Header />)
    const before = window.history.length
    await userEvent.click(screen.getByRole('link', { name: 'UZ' }))
    expect(window.history.length).toBe(before)
  })

  it.each(['ctrlKey', 'metaKey', 'shiftKey'])('%s bilan bosilsa, brauzerga qoldiradi', (key) => {
    renderSite(<Header />)
    const russian = screen.getByRole('link', { name: 'RU' })
    expect(russian).toHaveAttribute('href', '/ru')
    // jsdom yangi oyna ocholmaydi, shuning uchun hodisani hujjatda to‘xtatamiz.
    let prevented = true
    const stop = (event: Event) => {
      prevented = event.defaultPrevented
      event.preventDefault()
    }
    window.addEventListener('click', stop, { once: true })
    fireEvent.click(russian, { [key]: true })
    expect(prevented).toBe(false)
    expect(screen.getByRole('link', { name: 'Aloqa' })).toBeInTheDocument()
  })
})
