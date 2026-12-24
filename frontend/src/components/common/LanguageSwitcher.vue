<script setup lang="ts">
import { Languages } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
const { locale, setLocale } = useLocale()
</script>
<template><button class="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] px-3 py-2 text-sm text-[var(--color-espresso)] hover:border-[var(--color-champagne)]" type="button" :aria-label="locale === 'en' ? 'Switch to Khmer' : 'Switch to English'" @click="setLocale(locale === 'en' ? 'km' : 'en')"><Languages :size="16" />{{ locale === 'en' ? 'ខ្មែរ' : 'EN' }}</button></template>
