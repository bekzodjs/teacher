import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

// entry-server testi brauzersiz ishlaydi.
const inBrowser = typeof window !== 'undefined'

beforeEach(() => {
  if (!inBrowser) return
  // jsdom sahifani chizmaydi, shuning uchun bu funksiyalar unda yo‘q.
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollTo = vi.fn()
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.open = true
  })
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.open = false
  })
})

afterEach(() => {
  if (!inBrowser) return
  cleanup()
  sessionStorage.clear()
  window.history.replaceState(null, '', '/')
})
