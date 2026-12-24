import type { Plan } from '../content'

/** Kunlari bor haftalar. Kun raqami haftadan haftaga davom etadi, kuni yo‘q hafta sanalmaydi. */
export function planWeeks(plan?: Plan) {
  let last = 0
  return (plan?.weeks ?? [])
    .filter(({ days }) => days.length > 0)
    .map((week) => {
      const first = last + 1
      last += week.days.length
      return { ...week, first, last }
    })
}

const plural = new Intl.PluralRules('ru')
const ru = (count: number, one: string, few: string, many: string) =>
  `${count} ${{ one, few }[plural.select(count) as string] ?? many}`
const en = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/** Rejaning uzunligi bilan bog‘liq yozuvlar. */
export function planTexts(plan?: Plan) {
  const found = planWeeks(plan)
  const weeks = found.length
  const days = found.at(-1)?.last ?? 0
  const ruDays = ru(days, 'день', 'дня', 'дней')
  return {
    days,
    length: { uz: `≈ ${days} kun`, ru: `≈ ${ruDays}`, en: `≈ ${en(days, 'day')}` },
    open: { uz: 'har kunlik mavzular', ru: 'темы по дням', en: 'topics day by day' },
    openAll: {
      uz: `${days} kunlik rejani ko‘rish`,
      ru: `Посмотреть план на ${ruDays}`,
      en: `See the ${days}-day plan`,
    },
    summary: {
      uz: `Taxminan ${days} kun, ${weeks} hafta. Har kuni bitta dars.`,
      ru: `Примерно ${ruDays}, ${ru(weeks, 'неделя', 'недели', 'недель')}. Каждый день один урок.`,
      en: `About ${en(days, 'day')}, ${en(weeks, 'week')}. One lesson a day.`,
    },
    project: {
      uz: `${days} kun oxirida quyidagini mustaqil bajara olishingiz kerak:`,
      ru: `Через ${ruDays} вы должны самостоятельно выполнить:`,
      en: `After ${en(days, 'day')} you should be able to do this on your own:`,
    },
  }
}
