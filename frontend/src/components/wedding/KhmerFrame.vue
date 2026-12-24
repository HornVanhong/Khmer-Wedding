<script setup lang="ts">
import { computed } from 'vue'

export type KhmerFrameVariant =
  | 'angkor-royal'
  | 'romduol-floral'
  | 'kbach-diamond'
  | 'bayon-modern'

const props = withDefaults(
  defineProps<{
    variant?: KhmerFrameVariant
    tone?: 'gold' | 'champagne' | 'sage'
    surface?: 'red' | 'ivory' | 'white'
    showCrest?: boolean
    size?: 'sm' | 'md'
  }>(),
  {
    variant: 'angkor-royal',
    tone: 'gold',
    surface: 'red',
    showCrest: true,
    size: 'md',
  },
)

const strokeColor = computed(() => {
  if (props.tone === 'gold') return '#D2AE70'
  if (props.tone === 'sage') return '#777C68'
  return '#B18B5E'
})

const softStroke = computed(() => {
  if (props.tone === 'gold') return 'rgba(210,174,112,0.45)'
  if (props.tone === 'sage') return 'rgba(119,124,104,0.35)'
  return 'rgba(177,139,94,0.38)'
})

const badgeFill = computed(() => {
  if (props.surface === 'ivory') return '#F8F4EC'
  if (props.surface === 'white') return '#FFFFFF'
  return '#75262B'
})

const corners = computed(() =>
  props.size === 'sm'
    ? [
        'top-1 left-1 sm:top-1.5 sm:left-1.5',
        'top-1 right-1 sm:top-1.5 sm:right-1.5 -scale-x-100',
        'bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 -scale-y-100',
        'bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 -scale-100',
      ]
    : [
        'top-2 left-2 sm:top-2.5 sm:left-2.5',
        'top-2 right-2 sm:top-2.5 sm:right-2.5 -scale-x-100',
        'bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 -scale-y-100',
        'bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 -scale-100',
      ],
)
</script>

<template>
  <div class="relative" :style="{ '--kh-frame': strokeColor, '--kh-frame-soft': softStroke }">
    <!-- Variant-Specific Continuous Outer & Inner Borders -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute"
      :class="[
        props.size === 'sm' ? 'inset-1.5 sm:inset-2' : 'inset-2.5 sm:inset-3',
        props.variant === 'romduol-floral' ? 'rounded-2xl border-[1.5px]' : '',
        props.variant === 'angkor-royal' ? 'rounded-sm border-[1.5px]' : '',
        props.variant === 'kbach-diamond' ? 'rounded-md border-[2px]' : '',
        props.variant === 'bayon-modern' ? 'rounded-none border' : '',
      ]"
      :style="{ borderColor: strokeColor }"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute"
      :class="[
        props.size === 'sm' ? 'inset-[10px] sm:inset-[12px]' : 'inset-[16px] sm:inset-[18px]',
        props.variant === 'romduol-floral' ? 'rounded-xl border' : '',
        props.variant === 'angkor-royal' ? 'rounded-sm border' : '',
        props.variant === 'kbach-diamond' ? 'rounded-sm border border-dashed' : '',
        props.variant === 'bayon-modern' ? 'rounded-none border' : '',
      ]"
      :style="{ borderColor: softStroke }"
    />

    <!-- Four Symmetrical Khmer Corner Ornaments -->
    <svg
      v-for="corner in corners"
      :key="corner"
      aria-hidden="true"
      viewBox="0 0 72 72"
      fill="none"
      class="pointer-events-none absolute z-10"
      :class="[corner, props.size === 'sm' ? 'size-8 sm:size-10' : 'size-12 sm:size-16']"
      :style="{ color: strokeColor }"
    >
      <!-- 1. ANGKOR ROYAL (ក្បាច់ភ្ញីទេសអង្គរ) -->
      <template v-if="props.variant === 'angkor-royal'">
        <path d="M4 54V14C4 8.5 8.5 4 14 4H54" stroke="currentColor" stroke-width="1.6" />
        <path d="M10 50V17C10 13.1 13.1 10 17 10H50" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7" />
        <path
          d="M12 12C20 12 24 16 24 24C16 24 12 20 12 12Z"
          fill="currentColor"
          fill-opacity="0.22"
          stroke="currentColor"
          stroke-width="1.1"
        />
        <path
          d="M24 12C31 12 37 15.5 40 21C33 21 27.5 17.5 24 12Z"
          fill="currentColor"
          fill-opacity="0.16"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          d="M12 24C12 31 15.5 37 21 40C21 33 17.5 27.5 12 24Z"
          fill="currentColor"
          fill-opacity="0.16"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          d="M22 22C29 18 36 20 40 26C42 29 40 32 37 31C35 30 35 27 37 26"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
        />
        <path
          d="M22 22C18 29 20 36 26 40C29 42 32 40 31 37C30 35 27 35 26 37"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
        />
        <circle cx="17.5" cy="17.5" r="2.1" fill="currentColor" />
        <circle cx="48" cy="7" r="1.4" fill="currentColor" />
        <circle cx="7" cy="48" r="1.4" fill="currentColor" />
      </template>

      <!-- 2. ROMDUOL FLORAL (ក្បាច់ផ្ការំដួល) -->
      <template v-else-if="props.variant === 'romduol-floral'">
        <!-- Curved jasmine vine -->
        <path d="M5 48C5 25 25 5 48 5" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.7" />
        <!-- Romduol 3-outer + 3-inner petal rosette -->
        <g transform="translate(18 18)">
          <path d="M0 -10C3 -5 3 -2 0 0C-3 -2 -3 -5 0 -10Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1" />
          <path d="M8.6 5C3.5 4.8 1.4 2.5 0 0C2.6 -0.8 5.5 0.5 8.6 5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1" />
          <path d="M-8.6 5C-5.5 0.5 -2.6 -0.8 0 0C-1.4 2.5 -3.5 4.8 -8.6 5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1" />
          <path d="M6 -6C4.5 -2 2.5 -0.8 0 0C0.8 -2.5 2.5 -4.5 6 -6Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="0.9" />
          <path d="M-6 -6C-2.5 -4.5 -0.8 -2.5 0 0C-2.5 -0.8 -4.5 -2 -6 -6Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="0.9" />
          <path d="M0 9C-2.2 5 -2.2 2 0 0C2.2 2 2.2 5 0 9Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="0.9" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
        </g>
        <!-- Leaf buds along borders -->
        <path d="M36 9C40 7 45 8 48 12C43 13 39 12 36 9Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="0.9" />
        <path d="M9 36C7 40 8 45 12 48C13 43 12 39 9 36Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="0.9" />
        <circle cx="54" cy="11" r="1.4" fill="currentColor" />
        <circle cx="11" cy="54" r="1.4" fill="currentColor" />
      </template>

      <!-- 3. KBACH DIAMOND / TRABEK CHHOUK (ក្បាច់ត្របកឈូក) -->
      <template v-else-if="props.variant === 'kbach-diamond'">
        <!-- Layered lotus fan -->
        <path d="M6 6L34 12L12 34L6 6Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.2" />
        <path d="M10 10L26 14L14 26L10 10Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1" />
        <!-- Trabek Chhouk scalloped lotus petals along edges -->
        <path d="M22 6C26 10 30 10 34 6C38 10 42 10 46 6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <path d="M6 22C10 26 10 30 6 34C10 38 10 42 6 46" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <!-- Diamond studs -->
        <path d="M52 8L56 12L52 16L48 12L52 8Z" fill="currentColor" fill-opacity="0.4" />
        <path d="M8 52L12 56L16 52L12 48L8 52Z" fill="currentColor" fill-opacity="0.4" />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
      </template>

      <!-- 4. BAYON MODERN (ក្បាច់ប្រាសាទទំនើប) -->
      <template v-else>
        <!-- Stepped Angkor temple architectural corner -->
        <path d="M4 46V18H12V10H20V4H46" stroke="currentColor" stroke-width="1.35" />
        <path d="M10 40V22H18V14H26V10H40" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.65" />
        <rect x="7" y="7" width="6" height="6" stroke="currentColor" stroke-width="1" />
        <circle cx="10" cy="10" r="1.4" fill="currentColor" />
        <path d="M50 7H58" stroke="currentColor" stroke-width="1.2" />
        <path d="M7 50V58" stroke="currentColor" stroke-width="1.2" />
      </template>
    </svg>

    <!-- Top Variant-Specific Khmer Crest -->
    <div
      v-if="showCrest"
      aria-hidden="true"
      class="pointer-events-none absolute -top-1 left-1/2 z-10 -translate-x-1/2 px-3"
      :style="{ backgroundColor: badgeFill, color: strokeColor }"
    >
      <!-- Angkor Royal Lotus Crown -->
      <svg v-if="props.variant === 'angkor-royal'" viewBox="0 0 180 42" fill="none" class="h-8 w-36 sm:h-9 sm:w-44">
        <path d="M8 22C24 22 34 14 48 16C56 17 62 21 68 23" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        <path d="M172 22C156 22 146 14 132 16C124 17 118 21 112 23" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        <path d="M24 26C36 26 44 22 56 24" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7" stroke-linecap="round" />
        <path d="M156 26C144 26 136 22 124 24" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7" stroke-linecap="round" />
        <path d="M90 4C95 12 95 20 90 27C85 20 85 12 90 4Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.2" />
        <path d="M78 12C84 15 87 21 86 27C80 25 76 19 78 12Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.1" />
        <path d="M102 12C104 19 100 25 94 27C93 21 96 15 102 12Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.1" />
        <path d="M68 18C74 19 79 23 81 28C74 28 70 24 68 18Z" stroke="currentColor" stroke-width="1" />
        <path d="M112 18C110 24 106 28 99 28C101 23 106 19 112 18Z" stroke="currentColor" stroke-width="1" />
        <path d="M72 32H108" stroke="currentColor" stroke-width="1" stroke-opacity="0.65" />
        <circle cx="90" cy="35" r="2" fill="currentColor" />
      </svg>

      <!-- Romduol Floral Garland Crest -->
      <svg v-else-if="props.variant === 'romduol-floral'" viewBox="0 0 180 40" fill="none" class="h-7 w-36 sm:h-8 sm:w-44">
        <path d="M14 22C34 26 52 16 74 20" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <path d="M166 22C146 26 128 16 106 20" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <g transform="translate(90 19)">
          <path d="M0 -11C3.2 -5.5 3.2 -2 0 0C-3.2 -2 -3.2 -5.5 0 -11Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.1" />
          <path d="M9.5 5.5C3.8 5.2 1.5 2.7 0 0C2.8 -0.9 6 0.6 9.5 5.5Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.1" />
          <path d="M-9.5 5.5C-6 0.6 -2.8 -0.9 0 0C-1.5 2.7 -3.8 5.2 -9.5 5.5Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.1" />
          <circle cx="0" cy="0" r="2.2" fill="currentColor" />
        </g>
        <circle cx="58" cy="19" r="1.8" fill="currentColor" />
        <circle cx="122" cy="19" r="1.8" fill="currentColor" />
        <circle cx="38" cy="22" r="1.3" fill="currentColor" fill-opacity="0.7" />
        <circle cx="142" cy="22" r="1.3" fill="currentColor" fill-opacity="0.7" />
      </svg>

      <!-- Kbach Diamond Trabek Chhouk Crest -->
      <svg v-else-if="props.variant === 'kbach-diamond'" viewBox="0 0 180 40" fill="none" class="h-7 w-36 sm:h-8 sm:w-44">
        <path d="M16 22H62M118 22H164" stroke="currentColor" stroke-width="1.1" />
        <path d="M90 5L99 20L90 35L81 20L90 5Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.2" />
        <path d="M72 12L79 20L72 28L65 20L72 12Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1" />
        <path d="M108 12L115 20L108 28L101 20L108 12Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1" />
        <circle cx="90" cy="20" r="2.2" fill="currentColor" />
      </svg>

      <!-- Bayon Modern Architectural Crest -->
      <svg v-else viewBox="0 0 160 32" fill="none" class="h-6 w-32 sm:h-7 sm:w-36">
        <path d="M10 16H60M100 16H150" stroke="currentColor" stroke-width="1" stroke-opacity="0.65" />
        <path d="M80 4L84 12L92 16L84 20L80 28L76 20L68 16L76 12L80 4Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.1" />
        <circle cx="80" cy="16" r="1.8" fill="currentColor" />
      </svg>
    </div>

    <!-- Bottom Matching Ornamental Medallion -->
    <div
      v-if="showCrest"
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-1 left-1/2 z-10 -translate-x-1/2 px-3"
      :style="{ backgroundColor: badgeFill, color: strokeColor }"
    >
      <svg viewBox="0 0 120 28" fill="none" class="h-5 w-24 sm:h-6 sm:w-28">
        <path d="M6 14H42M78 14H114" stroke="currentColor" stroke-width="1" stroke-opacity="0.65" />
        <path
          v-if="props.variant === 'romduol-floral'"
          d="M60 6C63 10 63 14 60 17C57 14 57 10 60 6ZM53 16C56 14 59 15 60 18C57 20 54 19 53 16ZM67 16C66 19 63 20 60 18C61 15 64 14 67 16Z"
          fill="currentColor"
          fill-opacity="0.35"
          stroke="currentColor"
          stroke-width="1"
        />
        <path
          v-else
          d="M60 4L66 14L60 24L54 14L60 4Z"
          fill="currentColor"
          fill-opacity="0.25"
          stroke="currentColor"
          stroke-width="1.1"
        />
        <circle cx="48" cy="14" r="1.6" fill="currentColor" />
        <circle cx="72" cy="14" r="1.6" fill="currentColor" />
      </svg>
    </div>

    <div class="relative z-10">
      <slot />
    </div>
  </div>
</template>
