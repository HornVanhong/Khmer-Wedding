<script setup lang="ts">
import { computed, ref } from 'vue'
import TemplateCard from '@/components/wedding/TemplateCard.vue'
import { useTemplateStore } from '@/stores/templateStore'
import { useLocale } from '@/composables/useLocale'
import type { TemplateCategory } from '@/types/template'
import Chip from '@/components/ui/Chip.vue'
import TextField from '@/components/ui/TextField.vue'

const store = useTemplateStore()
const query = ref('')
const category = ref<TemplateCategory | undefined>()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const results = computed(() => store.filter(category.value, query.value))
const options: { key?: TemplateCategory; en: string; km: string }[] = [
  { en: 'All templates', km: 'គ្រប់ម៉ូដ' },
  { key: 'luxury', en: 'Luxury', km: 'ប្រណីត' },
  { key: 'khmer-traditional', en: 'Khmer traditional', km: 'ប្រពៃណីខ្មែរ' },
  { key: 'modern-minimalist', en: 'Modern minimalist', km: 'ទំនើបសាមញ្ញ' },
]
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-10" :lang="locale">
    <p
      class="text-[11px] font-semibold text-[var(--color-champagne)]"
      :class="isKhmer ? '' : 'uppercase tracking-[0.2em]'"
    >
      {{ isKhmer ? 'រចនាបថសម្រាប់ថ្ងៃពិសេស' : 'DESIGNED FOR YOUR DAY' }}
    </p>
    <h1 class="mt-3 font-display text-3xl text-[#29201C] sm:text-4xl md:text-5xl">
      {{ isKhmer ? 'ជ្រើសរើសធៀបការរបស់អ្នក' : 'Find your invitation style' }}
    </h1>
    <p class="mt-4 max-w-2xl text-sm leading-relaxed text-[#5A4E46]">
      {{
        isKhmer
          ? 'រចនាបថប្រណីត ប្រពៃណីខ្មែរ និងទំនើប សម្រាប់រឿងរ៉ាវរបស់អ្នក។'
          : 'Explore three considered directions, each made to celebrate your story with care.'
      }}
    </p>

    <div class="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div class="flex flex-wrap gap-2">
        <Chip
          v-for="option in options"
          :key="option.en"
          :selected="category === option.key"
          @click="category = option.key"
        >
          {{ isKhmer ? option.km : option.en }}
        </Chip>
      </div>
      <TextField
        v-model="query"
        class="w-full md:w-64"
        :label="isKhmer ? 'ស្វែងរករចនាបថ' : 'Search styles'"
        :placeholder="isKhmer ? 'ស្វែងរករចនាបថ' : 'Search styles'"
      />
    </div>

    <div v-if="results.length" class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <TemplateCard v-for="template in results" :key="template.key" :template="template" />
    </div>
    <p v-else class="py-20 text-center text-sm text-[#6B5F59]">
      {{ isKhmer ? 'រកមិនឃើញរចនាបថទេ។' : 'No templates match your search.' }}
    </p>
  </section>
</template>
