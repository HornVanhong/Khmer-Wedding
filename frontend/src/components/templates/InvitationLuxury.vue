<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown, MapPin, Sparkles } from 'lucide-vue-next'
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
    frameVariant: 'romduol-floral',
  },
)
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')
</script>

<template>
  <article class="bg-[#F8F4EC] text-[#29201C]" :lang="locale">
    <!-- Hero Section: Luxury Photographic Backdrop + Framed Editorial Card -->
    <section
      class="relative flex min-h-[78vh] items-center justify-center overflow-hidden px-3.5 pt-8 pb-16 @xl:px-8 @xl:py-24"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-cover bg-center"
        :style="{
          backgroundImage: `url(${props.invitation.gallery[0]})`,
        }"
      />
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-gradient-to-b from-[#29201C]/60 via-[#29201C]/45 to-[#29201C]/75"
      />

      <!-- Floating Editorial Khmer-Champagne Invite Frame -->
      <KhmerFrame
        :variant="props.frameVariant"
        tone="champagne"
        surface="ivory"
        class="relative z-10 w-full max-w-2xl rounded-xl bg-[#F8F4EC]/95 px-5 py-11 text-center shadow-[0_32px_90px_rgba(20,14,10,0.38)] backdrop-blur-md @xl:px-14 @xl:py-16"
      >
        <p
          class="mt-1 text-[11px] font-medium text-[#B18B5E] @xl:text-xs"
          :class="isKhmer ? 'leading-relaxed' : 'uppercase tracking-[0.26em]'"
        >
          {{ isKhmer ? 'ដោយមានការគាំទ្រពីមាតាបិតាទាំងសងខាង' : 'TOGETHER WITH OUR FAMILIES' }}
        </p>

        <p
          class="mt-2.5 text-xs text-[#6B5F59] @xl:text-sm"
          :class="isKhmer ? 'leading-[1.75]' : 'tracking-wide'"
        >
          {{
            isKhmer
              ? 'សូមគោរពអញ្ជើញភ្ញៀវកិត្តិយសចូលរួមក្នុងពិធីមង្គលការ'
              : 'Joyfully invite you to celebrate the wedding of'
          }}
        </p>

        <!-- Couple Names (Compact Inline on Mobile for Clean Framing) -->
        <h1
          class="mt-5 font-display text-3xl font-medium text-[#29201C] @xl:mt-6 @xl:text-5xl @2xl:text-6xl"
          :class="isKhmer ? 'leading-[1.45]' : 'leading-[1.12]'"
        >
          <span>
            {{ isKhmer ? props.invitation.coupleKm[0] : props.invitation.couple[0] }}
          </span>
          <span class="mx-2 inline-block font-display italic text-[#B18B5E]"> &amp; </span>
          <span>
            {{ isKhmer ? props.invitation.coupleKm[1] : props.invitation.couple[1] }}
          </span>
        </h1>

        <div class="mx-auto my-6 flex items-center justify-center gap-3">
          <span class="h-px w-12 bg-[#B18B5E]/55" />
          <Sparkles :size="14" class="text-[#B18B5E]" />
          <span class="h-px w-12 bg-[#B18B5E]/55" />
        </div>

        <p class="font-display text-lg text-[#29201C] sm:text-xl">
          {{ formatWeddingDate(props.invitation.date, locale) }}
        </p>

        <p class="mt-2 inline-flex items-center justify-center gap-1.5 text-xs text-[#6B5F59] sm:text-sm">
          <MapPin :size="14" class="shrink-0 text-[#B18B5E]" />
          <span>{{ isKhmer ? props.invitation.venueKm : props.invitation.venue }}</span>
        </p>

        <div class="mt-8">
          <a
            href="#story"
            class="inline-flex items-center gap-2 rounded-full border border-[#B18B5E]/60 bg-[#29201C] px-6 py-3 text-xs font-medium text-[#F8F4EC] transition hover:bg-[#B18B5E] hover:text-white"
            :class="isKhmer ? '' : 'uppercase tracking-[0.16em]'"
          >
            <span>{{ isKhmer ? 'បើកមើលព័ត៌មានលម្អិត' : 'Explore Our Day' }}</span>
            <ArrowDown :size="14" />
          </a>
        </div>
      </KhmerFrame>
    </section>

    <!-- Couple Story & Editorial Introduction -->
    <section id="story" class="bg-white px-5 py-16 @xl:px-8 @xl:py-20">
      <div class="mx-auto grid max-w-5xl items-center gap-8 @2xl:grid-cols-12 @2xl:gap-12">
        <div class="kw-story-media relative @2xl:col-span-6">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -inset-2 rounded-2xl border border-[#E8DCCE] @xl:-inset-3"
          />
          <img
            :src="props.invitation.gallery[1] ?? props.invitation.gallery[0]"
            alt="Couple portrait"
            class="relative h-[300px] w-full rounded-xl object-cover object-top shadow-[0_20px_50px_rgba(41,32,28,0.14)] @xl:h-[400px]"
            loading="lazy"
          />
        </div>

        <div class="kw-story-body @2xl:col-span-6">
          <p
            class="text-[11px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.22em]'"
          >
            {{ isKhmer ? 'ដំណើររឿងរ៉ាវស្នេហារបស់យើង' : 'HOW OUR STORY UNFOLDED' }}
          </p>

          <h2
            class="mt-3 font-display text-2xl text-[#29201C] @xl:text-4xl"
            :class="isKhmer ? 'leading-[1.45]' : 'leading-tight'"
          >
            {{ isKhmer ? 'រឿងរ៉ាវដែលសរសេររួមគ្នា' : 'A story written together' }}
          </h2>

          <p
            class="mt-4 text-sm text-[#6B5F59]"
            :class="isKhmer ? 'leading-[1.85]' : 'leading-7'"
          >
            {{ isKhmer ? props.invitation.storyKm : props.invitation.story }}
          </p>

          <div class="mt-7 grid gap-4 border-t border-[#E8DCCE] pt-5 @xl:grid-cols-2">
            <div>
              <p class="font-display text-lg text-[#29201C]">
                {{ isKhmer ? 'ការចាប់ផ្តើម' : 'First Chapter' }}
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#6B5F59]">
                {{
                  isKhmer
                    ? 'ការជួបគ្នាដ៏សាមញ្ញ បានក្លាយជាចំណងស្នេហ៍ដ៏ជ្រាលជ្រៅ។'
                    : 'One warm conversation became a lifetime of choosing each other.'
                }}
              </p>
            </div>
            <div>
              <p class="font-display text-lg text-[#29201C]">
                {{ isKhmer ? 'ជំពូកថ្មី' : 'Forever Ahead' }}
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#6B5F59]">
                {{
                  isKhmer
                    ? 'រីករាយដែលបានអញ្ជើញលោកអ្នកជាសាក្សីនៃថ្ងៃពិសេសនេះ។'
                    : 'Honored to share this milestone surrounded by family and friends.'
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </article>
</template>
