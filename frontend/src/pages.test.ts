import { expect, it } from 'vitest'
import type { Subject } from './content'
import { findPage, methodPages, pageNames, subjectPages } from './pages'
import { makeContent } from './test/content'

const [maths, physics] = makeContent().subjects.items
const named = (uz: string): Subject => ({ ...maths, title: { uz, ru: '', en: '' } })
const slugs = (...names: string[]) => subjectPages(names.map(named)).map(({ page }) => page?.replace('fan/', ''))

it('nomdan sodda manzil yasaydi', () => {
  expect(slugs('React.js', 'Git va GitHub', 'O‘zbek tili', 'Физика', '???')).toEqual([
    'react-js',
    'git-va-github',
    'ozbek-tili',
    'физика',
    'fan',
  ])
})

it('bir xil nomlar raqam bilan ajraladi', () => {
  expect(slugs('CSS', 'css', 'CSS 2', 'CSS')).toEqual(['css', 'css-2', 'css-2-2', 'css-3'])
})

it('matni yo‘q fan va metodda sahifa yo‘q', () => {
  const content = makeContent()
  const [cluster, debate] = content.methods.items
  expect(subjectPages([physics])).toEqual([{ page: null, item: physics }])
  expect(methodPages([debate])).toEqual([{ page: null, item: debate }])
  expect(pageNames(content)).toEqual(['fan/matematika', 'metod/klaster'])
  expect(findPage(content, 'fan/fizika')).toBeNull()
  expect(findPage(content, 'fan/klaster')).toBeNull()
  expect(findPage(content, null)).toBeNull()
  expect(findPage(content, 'fan/matematika')).toEqual({ kind: 'fan', item: maths })
  expect(findPage(content, 'metod/klaster')).toEqual({ kind: 'metod', item: cluster })
})
