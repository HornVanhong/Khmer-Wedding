import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Locale } from '@/types/locale'
const STORAGE_KEY = 'khmer-wedding-locale'
export const useLocaleStore = defineStore('locale', () => {
  const locale = ref<Locale>('en')
  function setLocale(next: Locale): void { locale.value = next }
  function initialize(): void {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === 'en' || stored === 'km') locale.value = stored
    }
    watch(locale, (value) => {
      if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, value)
      if (typeof document !== 'undefined') document.documentElement.lang = value
    }, { immediate: true })
  }
  return { locale, setLocale, initialize }
})
