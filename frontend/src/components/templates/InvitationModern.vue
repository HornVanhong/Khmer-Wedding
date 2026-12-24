<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown, CalendarDays, MapPin } from 'lucide-vue-next'
import type { PublicWeddingInvitation } from '@/types/invitation'
import { formatWeddingDate } from '@/utils/dateTime'
import { useLocale } from '@/composables/useLocale'
import KhmerFrame, { type KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'

const props = withDefaults(
  defineProps<{
    invitation: PublicWeddingInvitation
    frameVariant?: KhmerFrameVariant
  }>(),
  {
    frameVariant: 'bayon-modern',
  },
)
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')
</script>

<template>
  <article class="bg-white text-[#29201C]" :lang="locale">
    <!-- Asymmetric Editorial Split Hero -->
    <section class="mx-auto max-w-7xl px-4 py-8 @xl:px-8 @2xl:py-12">
      <KhmerFrame
        :variant="props.frameVariant"
        tone="sage"
        surface="white"
        class="bg-white"
      >
        <div class="grid min-h-[76vh] @2xl:grid-cols-12">
          <div class="flex flex-col justify-between px-7 py-12 @xl:px-12 @2xl:col-span-6 @2xl:py-16">
        <div>
          <span
            class="inline-flex items-center gap-2 rounded-full border border-[#E8DCCE] bg-[#F8F4EC] px-3.5 py-1 text-[11px] font-medium text-[#777C68]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.18em]'"
          >
            {{ isKhmer ? 'ជំពូកថ្មីនៃជីវិត' : 'A NEW CHAPTER' }}
          </span>

          <h1
            class="mt-7 font-display text-4xl font-medium text-[#29201C] @xl:text-5xl @2xl:text-6xl"
            :class="isKhmer ? 'leading-[1.45]' : 'leading-[1.08]'"
          >
            <span class="block">{{ isKhmer ? props.invitation.coupleKm[0] : props.invitation.couple[0] }}</span>
            <span class="my-1 block font-display italic text-[#9B7771]">&amp;</span>
            <span class="block">{{ isKhmer ? props.invitation.coupleKm[1] : props.invitation.couple[1] }}</span>
          </h1>

          <p
            class="mt-6 max-w-md text-sm text-[#6B5F59]"
            :class="isKhmer ? 'leading-[1.85]' : 'leading-7'"
          >
            {{
              isKhmer
                ? 'សូមគោរពអញ្ជើញចូលរួមអបអរសាទរថ្ងៃដ៏មានអត្ថន័យបំផុតជាមួយយើងទាំងពីរ។'
                : 'Together with our families, we joyfully invite you to gather and celebrate our marriage.'
            }}
          </p>
        </div>

        <div class="mt-8 space-y-5 border-t border-[#E8DCCE] pt-6">
          <div class="grid gap-4 @xl:grid-cols-2">
            <div class="flex items-start gap-2.5">
              <CalendarDays :size="16" class="mt-0.5 shrink-0 text-[#777C68]" />
              <div>
                <p class="text-[11px] text-[#6B5F59]">
                  {{ isKhmer ? 'កាលបរិច្ឆេទ' : 'Date' }}
                </p>
                <p class="mt-0.5 text-sm font-medium text-[#29201C]">
                  {{ formatWeddingDate(props.invitation.date, locale) }}
                </p>
              </div>
            </div>
            <div class="flex items-start gap-2.5">
              <MapPin :size="16" class="mt-0.5 shrink-0 text-[#777C68]" />
              <div>
                <p class="text-[11px] text-[#6B5F59]">
                  {{ isKhmer ? 'ទីតាំង' : 'Location' }}
                </p>
                <p class="mt-0.5 text-sm font-medium text-[#29201C]">
                  {{ isKhmer ? props.invitation.venueKm : props.invitation.venue }}
                </p>
              </div>
            </div>
          </div>

          <a
            href="#story"
            class="inline-flex items-center gap-2 bg-[#29201C] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#777C68]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.16em]'"
          >
            <span>{{ isKhmer ? 'មើលព័ត៌មានលម្អិត' : 'See Details' }}</span>
            <ArrowDown :size="14" />
          </a>
        </div>
      </div>

          <!-- Clean Full-Bleed Architectural Photo -->
          <div class="relative min-h-[300px] p-4 @2xl:col-span-6 @2xl:min-h-[420px] @2xl:p-6">
            <img
              :src="props.invitation.gallery[0]"
              alt="Modern wedding editorial photograph"
              class="size-full object-cover object-top"
            />
          </div>
        </div>
      </KhmerFrame>
    </section>

    <!-- Editorial Quote Story -->
    <section id="story" class="border-t border-[#E8DCCE] bg-[#F8F4EC]/45 px-6 py-16 @xl:px-12 @2xl:py-20">
      <div class="mx-auto grid max-w-5xl items-center gap-8 @2xl:grid-cols-12">
        <div class="kw-story-media @2xl:col-span-4">
          <p
            class="text-xs font-semibold text-[#777C68]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.2em]'"
          >
            {{ isKhmer ? 'រឿងរ៉ាវរបស់យើង' : 'OUR STORY' }}
          </p>
          <h2 class="mt-3 font-display text-2xl text-[#29201C] @xl:text-3xl">
            {{ isKhmer ? 'ភាពសាមញ្ញដ៏មានន័យ' : 'Quiet joy, shared' }}
          </h2>
        </div>
        <div class="kw-story-body @2xl:col-span-8">
          <p
            class="font-display text-lg text-[#29201C] @xl:text-2xl"
            :class="isKhmer ? 'leading-[1.75]' : 'leading-relaxed'"
          >
            “{{ isKhmer ? props.invitation.storyKm : props.invitation.story }}”
          </p>
        </div>
      </div>
    </section>
  </article>
</template>
