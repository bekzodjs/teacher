import type { Content, Method, Subject } from './content'

const slugOf = (name: string) =>
  name
    .toLowerCase()
    .replace(/[‘’'`ʻʼ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')

/**
 * Har fan va metodning sahifa manzili: "React.js" => "fan/react-js".
 * Bir xil nomlar raqam bilan ajraladi. O‘z matni bo‘lmaganida sahifa yo‘q.
 */
function pagesOf<Item extends Subject | Method>(
  kind: 'fan' | 'metod',
  items: Item[],
  parts: (item: Item) => unknown[],
): { page: string | null; item: Item }[] {
  const taken = new Set<string>()
  return items.map((item) => {
    if (!item.details.uz && !parts(item).length) return { page: null, item }
    const name = slugOf(item.title.uz) || kind
    let slug = name
    for (let number = 2; taken.has(slug); number++) slug = `${name}-${number}`
    taken.add(slug)
    return { page: `${kind}/${slug}`, item }
  })
}

export const subjectPages = (items: Subject[]) => pagesOf('fan', items, ({ topics }) => topics)
export const methodPages = (items: Method[]) => pagesOf('metod', items, ({ steps }) => steps)

/** O‘quvchi fikr yozadigan sahifa. Havolasini Bekzod o‘zi yuboradi, qidiruvda va sitemap.xml da chiqmaydi. */
export const REVIEW_PAGE = 'fikr'

type Found = { kind: 'fan'; item: Subject } | { kind: 'metod'; item: Method } | { kind: 'fikr'; item?: undefined }

export function findPage({ subjects, methods }: Content, page: string | null): Found | null {
  if (!page) return null
  if (page === REVIEW_PAGE) return { kind: 'fikr' }
  const subject = subjectPages(subjects.items).find((found) => found.page === page)
  if (subject) return { kind: 'fan', item: subject.item }
  const method = methodPages(methods.items).find((found) => found.page === page)
  return method ? { kind: 'metod', item: method.item } : null
}

/** Qidiruv tizimlariga ko‘rsatiladigan fan va metod sahifalari. */
export const pageNames = ({ subjects, methods }: Content) =>
  [...subjectPages(subjects.items), ...methodPages(methods.items)].flatMap(({ page }) => page ?? [])
