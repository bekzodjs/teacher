import type { Plan } from '../content'
import type { Lang, Text } from '../i18n'

/** Matnning qatorlari. Tarjimasi yetishmagan qator o‘zbekcha chiqadi, kun raqami har tilda bir xil qoladi. */
export function linesOf(text: Text, lang: Lang) {
  const translated = text[lang].split('\n')
  return text.uz
    .split('\n')
    .map((line, index) => translated[index]?.trim() || line.trim())
    .filter(Boolean)
}

export const planDays = (plan?: Plan) => (plan?.weeks ?? []).reduce((sum, { days }) => sum + linesOf(days, 'uz').length, 0)

/** Haftalar kunlari bilan. Kun raqami haftadan haftaga davom etadi. */
export function planWeeks({ weeks }: Plan, lang: Lang) {
  let last = 0
  return weeks.map((week) => {
    const days = linesOf(week.days, lang)
    const first = last + 1
    last += days.length
    return { ...week, days, first, last }
  })
}

const plural = new Intl.PluralRules('ru')
const ru = (count: number, one: string, few: string, many: string) =>
  `${count} ${{ one, few }[plural.select(count) as string] ?? many}`
const en = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/** Rejaning uzunligi bilan bog‘liq yozuvlar. */
export function planTexts(days: number, weeks: number) {
  const ruDays = ru(days, 'день', 'дня', 'дней')
  return {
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
