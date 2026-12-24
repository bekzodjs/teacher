// @vitest-environment node
import { expect, it, vi } from 'vitest'
import { pageNames, render } from './entry-server'
import { makeContent } from './test/content'

it('brauzersiz ham tayyor sahifa beradi', () => {
  vi.spyOn(console, 'error').mockReturnValue()
  const content = makeContent()
  content.about.text.ru = '</script><b>'
  const { head, body } = render({ content, lang: 'ru', origin: 'https://ali.uz' })!
  expect(head).toContain('<title>Ali Valiyev, o‘qituvchi (ru)</title>')
  expect(body).toMatch(/^<div id="root">.*<header.*<footer/)
  expect(body).toContain('Bosh sarlavha (ru)')
  const json = /<script type="application\/json" id="content">(.*?)<\/script>/s.exec(body)![1]
  // Rejalar uzun: bosh sahifa ularsiz keladi.
  for (const item of content.subjects.items) delete item.plan
  expect(JSON.parse(json)).toEqual(content)
  // useLayoutEffect kabi serverda ishlamaydigan narsa bo‘lsa, React shu yerga yozadi.
  expect(console.error).not.toHaveBeenCalled()
})

it('fan sahifasini chizadi, sahifasi yo‘q fan uchun null qaytaradi', () => {
  const page = { content: makeContent(), lang: 'uz' as const, origin: 'https://ali.uz' }
  expect(pageNames(page.content)).toEqual(['fan/matematika', 'metod/klaster'])
  const { head, body } = render({ ...page, page: 'fan/matematika' })!
  expect(head).toContain('<title>Matematika, Ali Valiyev</title>')
  expect(body).toContain('Batafsil matn')
  expect(body).toContain('<h1>Matematika</h1>')
  expect(body).toContain('≈ 3 kun')
  expect(body.match(/"plan":/g)).toHaveLength(1)
  expect(render({ ...page, page: 'fan/fizika' })).toBeNull()
})

it('metod sahifasini chizadi, Google uchun maqola deb belgilaydi', () => {
  const site = { content: makeContent(), lang: 'ru' as const, origin: 'https://ali.uz' }
  const { head, body } = render({ ...site, page: 'metod/klaster' })!
  expect(head).toContain('<title>Klaster (ru), Ali Valiyev</title>')
  expect(head).toContain('<link rel="canonical" href="https://ali.uz/ru/metod/klaster">')
  expect(head).toContain('"@type":"Article"')
  expect(body).toContain('<h1>Klaster (ru)</h1>')
  expect(render({ ...site, page: 'metod/munozara' })).toBeNull()
})
