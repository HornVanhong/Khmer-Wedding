export const WEDDING_TIME_ZONE = 'Asia/Phnom_Penh'
export function formatWeddingDate(value: Date | string, locale: string = 'en'): string {
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) throw new RangeError('Invalid wedding date')
  return new Intl.DateTimeFormat(locale === 'km' ? 'km-KH' : 'en', { dateStyle: 'long', timeZone: WEDDING_TIME_ZONE }).format(date)
}
export function formatWeddingDateTime(value: Date | string, locale: string = 'en'): string {
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) throw new RangeError('Invalid wedding date')
  return new Intl.DateTimeFormat(locale === 'km' ? 'km-KH' : 'en', { dateStyle: 'medium', timeStyle: 'short', timeZone: WEDDING_TIME_ZONE }).format(date)
}
