import { expect, it } from 'vitest'
import admin from './admin/admin.css?raw'
import styles from './styles.css?raw'
import subject from './subject.css?raw'

/** Faylda ".nom {" ko‘rinishida, ota elementsiz yozilgan klasslar. */
const classesOf = (css: string) => [...css.matchAll(/^\.([\w-]+)(?=,$| \{$)/gm)].map((match) => match[1])

// Uchala fayl admin panelda birga yuklanadi. Bir xil nom bir marta admin maydonlarini buzgan.
it('admin panel klasslari sayt klasslari bilan to‘qnashmaydi', () => {
  const site = classesOf(styles + subject)
  expect(site).toContain('code-editor')
  expect(classesOf(admin).filter((name) => site.includes(name))).toEqual([])
})
