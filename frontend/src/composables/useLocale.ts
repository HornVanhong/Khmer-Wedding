import { computed } from 'vue'
import { useLocaleStore } from '@/stores/localeStore'
import { en } from '@/data/locales/en'
import { km } from '@/data/locales/km'
import type { Locale } from '@/types/locale'
const dictionaries = { en, km }
export function useLocale() {
  const store = useLocaleStore()
  const messages = computed(() => dictionaries[store.locale])
  function setLocale(locale: Locale): void { store.setLocale(locale) }
  return { locale: computed(() => store.locale), messages, setLocale }
}
