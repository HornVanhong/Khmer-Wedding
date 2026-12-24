<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown, MapPin } from 'lucide-vue-next'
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
    frameVariant: 'angkor-royal',
  },
)
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')
</script>

<template>
  <article class="overflow-hidden bg-[#802D32] text-[#F8F4EC]" :lang="locale">
    <!-- Hero Section: Royal Khmer Red & Gold Kbach Frame -->
    <section class="relative flex min-h-[82vh] items-center justify-center px-4 py-12 @xl:px-8 @xl:py-20">
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-cover bg-center opacity-20"
        :style="{
          backgroundImage: `url(${props.invitation.gallery[0]})`,
        }"
      />
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-gradient-to-b from-[#692126]/85 via-[#802D32]/90 to-[#5C1C20]/95"
      />

      <!-- Royal Khmer Kbach Ceremonial Card -->
      <KhmerFrame
        :variant="props.frameVariant"
        tone="gold"
        surface="red"
        class="relative z-10 w-full max-w-2xl bg-[#75262B]/95 px-7 py-14 text-center shadow-[0_30px_80px_rgba(25,8,10,0.45)] @xl:px-16 @xl:py-16"
      >
        <p class="font-khmer text-lg text-[#E6C987] sm:text-xl">សិរីសួស្តី អាពាហ៍ពិពាហ៍</p>

        <p
          class="mt-2 text-xs text-[#F7E8C6]/85"
          :class="isKhmer ? 'leading-relaxed' : 'uppercase tracking-[0.24em]'"
        >
          {{ isKhmer ? 'ពិធីមង្គលការប្រពៃណីខ្មែរ' : 'A TRADITIONAL CAMBODIAN WEDDING' }}
        </p>

        <!-- Formal Two-Family Invitation Blessing -->
        <div class="mx-auto mt-6 grid max-w-md grid-cols-1 gap-3 border-y border-[#D2AE70]/30 py-3.5 text-xs text-[#F8F4EC]/85 @sm:grid-cols-2 @sm:gap-4">
          <div>
            <p class="text-[11px] text-[#E6C987]">
              {{ isKhmer ? 'មាតាបិតាខាងកូនប្រុស' : 'Groom’s Parents' }}
            </p>
            <p class="mt-0.5">{{ isKhmer ? 'លោក និងលោកស្រី ចាន់' : 'Mr. & Mrs. Chan' }}</p>
          </div>
          <div>
            <p class="text-[11px] text-[#E6C987]">
              {{ isKhmer ? 'មាតាបិតាខាងកូនស្រី' : 'Bride’s Parents' }}
            </p>
            <p class="mt-0.5">{{ isKhmer ? 'លោក និងលោកស្រី សុខ' : 'Mr. & Mrs. Sok' }}</p>
          </div>
        </div>

        <!-- Ornamental Gold Lotus Divider -->
        <svg
          aria-hidden="true"
          viewBox="0 0 120 32"
          class="mx-auto my-6 h-7 w-28 text-[#D2AE70]"
          fill="none"
        >
          <path d="M6 16H44M76 16H114" stroke="currentColor" stroke-width="1" stroke-opacity="0.5" />
          <path
            d="M60 4C64 11 64 17 60 22C56 17 56 11 60 4ZM51 11C56 14 58 19 57 23C52 21 49 16 51 11ZM69 11C71 16 68 21 63 23C62 19 64 14 69 11Z"
            fill="currentColor"
          />
          <circle cx="60" cy="26" r="1.8" fill="currentColor" />
        </svg>

        <h1
          class="font-display text-3xl text-[#F7E8C6] @xl:text-5xl @2xl:text-6xl"
          :class="isKhmer ? 'font-khmer leading-[1.5]' : 'leading-tight'"
        >
          {{ isKhmer ? props.invitation.coupleKm.join(' & ') : props.invitation.couple.join(' & ') }}
        </h1>

        <p class="mt-6 text-base text-[#F7E8C6] sm:text-lg">
          {{ formatWeddingDate(props.invitation.date, locale) }}
        </p>

        <p class="mt-2 inline-flex items-center justify-center gap-1.5 text-xs text-[#E6C987] sm:text-sm">
          <MapPin :size="14" class="shrink-0" />
          <span>{{ isKhmer ? props.invitation.venueKm : props.invitation.venue }}</span>
        </p>

        <div class="mt-8">
          <a
            href="#story"
            class="inline-flex items-center gap-2 border border-[#D2AE70] bg-[#D2AE70]/15 px-6 py-3 text-xs font-medium text-[#F7E8C6] transition hover:bg-[#D2AE70] hover:text-[#29201C]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.18em]'"
          >
            <span>{{ isKhmer ? 'អានលិខិតអញ្ជើញ' : 'View Celebration' }}</span>
            <ArrowDown :size="14" />
          </a>
        </div>
      </KhmerFrame>
    </section>

    <!-- Story Section on Warm Parchment Inner Card -->
    <section id="story" class="bg-[#F8F4EC] px-5 py-16 text-[#29201C] @xl:px-8 @xl:py-20">
      <div class="mx-auto grid max-w-5xl items-center gap-8 @2xl:grid-cols-12">
        <div class="kw-story-media @2xl:col-span-5">
          <div class="rounded-xl border-2 border-[#D2AE70]/60 bg-white p-2.5 shadow-lg">
            <img
              :src="props.invitation.gallery[1] ?? props.invitation.gallery[0]"
              alt="Cambodian wedding couple portrait"
              class="h-[300px] w-full rounded-lg object-cover object-top @xl:h-[360px]"
              loading="lazy"
            />
          </div>
        </div>

        <div class="kw-story-body @2xl:col-span-7">
          <p
            class="text-xs font-semibold text-[#802D32]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.22em]'"
          >
            {{ isKhmer ? 'រឿងរ៉ាវ និងការគោរពអញ្ជើញ' : 'OUR HERITAGE & STORY' }}
          </p>
          <h2
            class="mt-3 font-display text-2xl text-[#29201C] @xl:text-4xl"
            :class="isKhmer ? 'font-khmer leading-[1.45]' : ''"
          >
            {{ isKhmer ? 'ដំណើរស្នេហ៍ក្រោមម្លប់គ្រួសារ' : 'Rooted in family and tradition' }}
          </h2>
          <p
            class="mt-5 text-sm text-[#6B5F59]"
            :class="isKhmer ? 'leading-[1.9]' : 'leading-7'"
          >
            {{ isKhmer ? props.invitation.storyKm : props.invitation.story }}
          </p>
        </div>
      </div>
    </section>
  </article>
</template>
