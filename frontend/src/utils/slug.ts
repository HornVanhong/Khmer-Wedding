const RESERVED_SLUGS = new Set(['login', 'register', 'dashboard', 'templates', 'api', 'w'])
export function createSlug(value: string): string {
  return value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/g, '')
}
export function isValidSlug(value: string): boolean {
  return value.length >= 3 && value.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !RESERVED_SLUGS.has(value)
}
