/** Masalan: 23.12.2026, 14:05 */
export const formatDate = (value: string) =>
  new Date(value).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
