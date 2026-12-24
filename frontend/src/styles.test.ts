import { expect, it } from 'vitest'
import admin from './admin/admin.css?raw'

const files = import.meta.glob<string>('./styles/*.css', { eager: true, query: '?raw', import: 'default' })

/** Faylda ".nom {" ko‘rinishida, ota elementsiz yozilgan klasslar. */
const classesOf = (css: string) => [...css.matchAll(/^\.([\w-]+)(?=,$| \{$)/gm)].map((match) => match[1])

// Uchala fayl admin panelda birga yuklanadi. Bir xil nom bir marta admin maydonlarini buzgan.
it('admin panel klasslari sayt klasslari bilan to‘qnashmaydi', () => {
  const site = classesOf(Object.values(files).join('\n'))
  expect(site).toContain('code-editor')
  expect(classesOf(admin).filter((name) => site.includes(name))).toEqual([])
})
