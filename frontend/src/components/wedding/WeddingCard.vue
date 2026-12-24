<script setup lang="ts">
import { ArrowUpRight, MapPin, PencilLine } from 'lucide-vue-next'
import type { Wedding } from '@/types/wedding'
import type { WeddingTemplate } from '@/types/template'
import StatusBadge from '@/components/common/StatusBadge.vue'
import { formatWeddingDate } from '@/utils/dateTime'
import { useLocale } from '@/composables/useLocale'

defineProps<{ wedding: Wedding; template?: WeddingTemplate }>()
const { locale } = useLocale()
</script>

<template>
  <article
    class="overflow-hidden rounded-xl border border-[var(--color-sand)] bg-white shadow-xs transition hover:shadow-md"
  >
    <img
      :src="wedding.coverImage"
      :alt="`${wedding.coupleNames.join(' & ')} wedding`"
      class="h-44 w-full object-cover object-top"
      loading="lazy"
    />
    <div class="space-y-3 p-5">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="font-display text-xl text-[#29201C]">
            {{ locale === 'km' ? wedding.coupleNamesKm.join(' & ') : wedding.coupleNames.join(' & ') }}
          </h3>
          <p class="mt-1 text-xs text-[#6B5F59]">
            {{ locale === 'km' ? template?.nameKm ?? wedding.templateKey : template?.name ?? wedding.templateKey }}
          </p>
        </div>
        <StatusBadge :status="wedding.status" />
      </div>

      <p class="flex items-center gap-2 text-xs text-[#6B5F59]">
        <MapPin :size="14" class="shrink-0 text-[#B18B5E]" />
        <span class="truncate">{{ locale === 'km' ? wedding.venueKm : wedding.venue }}</span>
      </p>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DCCE]/60 pt-3 text-xs">
        <span class="text-[#6B5F59]">{{ formatWeddingDate(wedding.eventDate, locale) }}</span>
        <div class="flex items-center gap-3">
          <RouterLink
            :to="`/w/${wedding.slug}`"
            class="inline-flex items-center gap-1 font-medium text-[#6B5F59] hover:text-[#29201C]"
          >
            <span>{{ locale === 'km' ? 'មើលធៀប' : 'Preview' }}</span>
            <ArrowUpRight :size="13" />
          </RouterLink>
          <RouterLink
            :to="`/dashboard/weddings/${wedding.id}/editor`"
            class="inline-flex items-center gap-1 rounded-md bg-[#29201C] px-2.5 py-1 font-medium text-white transition hover:bg-[#B18B5E]"
          >
            <PencilLine :size="12" />
            <span>{{ locale === 'km' ? 'កែប្រែ' : 'Edit' }}</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
