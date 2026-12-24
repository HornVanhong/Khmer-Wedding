<script setup lang="ts">
import { computed } from 'vue'
import type { TemplateKey } from '@/types/template'

const props = defineProps<{
  active: boolean
  open: boolean
  templateKey?: TemplateKey
}>()

const isRed = computed(() => props.templateKey === 'khmer-classic')
</script>

<template>
  <Transition name="curtain-fade">
    <div
      v-if="props.active"
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
    >
      <!-- Warm Stage Backlight Glow Behind Parting Curtains -->
      <div
        class="fixed inset-0 bg-radial from-[#FFF6DC]/50 via-transparent to-transparent transition-opacity duration-1000"
        :class="props.open ? 'opacity-0' : 'opacity-100'"
      />

      <!-- LEFT GATHERED SILK CURTAIN -->
      <div
        class="kw-curtain kw-curtain-left fixed -top-6 -bottom-6 left-0 w-[53%]"
        :class="[
          props.open ? 'is-open' : '',
          isRed ? 'kw-drape-red' : 'kw-drape-champagne',
        ]"
      >
        <!-- Inner Gold Khmer Brocade Seam & Tassel Fringe -->
        <div
          class="absolute inset-y-0 right-0 w-4 border-l border-[#FFF3D1]/60 shadow-[-8px_0_24px_rgba(41,32,28,0.22)] sm:w-6"
          :style="{
            background:
              'linear-gradient(90deg, #9E7334 0%, #E6C987 48%, #FFF2CC 70%, #B18B5E 100%)',
          }"
        >
          <div
            class="h-full w-full opacity-45"
            style="
              background-image: repeating-linear-gradient(
                180deg,
                transparent 0px,
                transparent 10px,
                rgba(41, 32, 28, 0.35) 11px,
                transparent 12px
              );
            "
          />
        </div>

        <!-- Curved Gold Tie-Back Rope & Tassel -->
        <div
          class="absolute top-[46%] right-2 flex items-center transition-all duration-1000"
          :class="props.open ? 'translate-x-2 opacity-100' : 'opacity-70'"
        >
          <span
            class="h-2.5 w-16 rounded-full border border-[#FFF2CC]/50 shadow-md sm:w-24"
            style="background: linear-gradient(180deg, #FFF2CC, #B18B5E)"
          />
        </div>
      </div>

      <!-- RIGHT GATHERED SILK CURTAIN -->
      <div
        class="kw-curtain kw-curtain-right fixed -top-6 -bottom-6 right-0 w-[53%]"
        :class="[
          props.open ? 'is-open' : '',
          isRed ? 'kw-drape-red' : 'kw-drape-champagne',
        ]"
      >
        <!-- Inner Gold Khmer Brocade Seam & Tassel Fringe -->
        <div
          class="absolute inset-y-0 left-0 w-4 border-r border-[#FFF3D1]/60 shadow-[8px_0_24px_rgba(41,32,28,0.22)] sm:w-6"
          :style="{
            background:
              'linear-gradient(270deg, #9E7334 0%, #E6C987 48%, #FFF2CC 70%, #B18B5E 100%)',
          }"
        >
          <div
            class="h-full w-full opacity-45"
            style="
              background-image: repeating-linear-gradient(
                180deg,
                transparent 0px,
                transparent 10px,
                rgba(41, 32, 28, 0.35) 11px,
                transparent 12px
              );
            "
          />
        </div>

        <!-- Curved Gold Tie-Back Rope & Tassel -->
        <div
          class="absolute top-[46%] left-2 flex items-center transition-all duration-1000"
          :class="props.open ? '-translate-x-2 opacity-100' : 'opacity-70'"
        >
          <span
            class="h-2.5 w-16 rounded-full border border-[#FFF2CC]/50 shadow-md sm:w-24"
            style="background: linear-gradient(180deg, #FFF2CC, #B18B5E)"
          />
        </div>
      </div>

      <!-- Royal Scalloped Silk Valance / Swag Pelmet Across Top -->
      <div
        class="fixed inset-x-0 top-0 z-10 transition-all duration-[1800ms] ease-out"
        :class="props.open ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'"
      >
        <svg
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          class="h-16 w-full drop-shadow-[0_10px_20px_rgba(41,32,28,0.26)] sm:h-24"
        >
          <defs>
            <linearGradient id="kwValanceSilk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" :stop-color="isRed ? '#5A191E' : '#8D6B41'" />
              <stop offset="100%" :stop-color="isRed ? '#802D32' : '#C39F6E'" />
            </linearGradient>
            <linearGradient id="kwValanceGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#B18B5E" />
              <stop offset="50%" stop-color="#FFF2CC" />
              <stop offset="100%" stop-color="#B18B5E" />
            </linearGradient>
          </defs>

          <!-- Scalloped Swag Arches -->
          <path
            d="M0,0 L1200,0 L1200,56 Q1050,104 900,56 Q750,108 600,60 Q450,108 300,56 Q150,104 0,56 Z"
            fill="url(#kwValanceSilk)"
          />
          <!-- Gleaming Gold Fringe Rim -->
          <path
            d="M0,56 Q150,104 300,56 Q450,108 600,60 Q750,108 900,56 Q1050,104 1200,56"
            fill="none"
            stroke="url(#kwValanceGold)"
            stroke-width="5"
          />
          <!-- Center Royal Lotus Medallion on Valance -->
          <circle cx="600" cy="48" r="18" fill="#29201C" stroke="#E6C987" stroke-width="2" />
          <path
            d="M600 34C604 41 604 49 600 56C596 49 596 41 600 34Z"
            fill="#E6C987"
          />
        </svg>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Natural Multi-Frequency Silk Drape Folds (No Flat Uniform Stripes) */
.kw-drape-champagne {
  background-color: #eadbc6;
  background-image:
    radial-gradient(ellipse at 85% 45%, rgba(255, 252, 245, 0.55), transparent 60%),
    linear-gradient(
      90deg,
      rgba(133, 98, 57, 0.25) 0%,
      rgba(255, 250, 242, 0.85) 14%,
      rgba(221, 198, 168, 0.9) 27%,
      rgba(154, 118, 74, 0.24) 38%,
      rgba(253, 248, 240, 0.85) 52%,
      rgba(219, 195, 164, 0.92) 66%,
      rgba(148, 112, 68, 0.25) 79%,
      rgba(255, 250, 242, 0.88) 91%,
      rgba(177, 139, 94, 0.35) 100%
    );
}

.kw-drape-red {
  background-color: #7c262b;
  background-image:
    radial-gradient(ellipse at 85% 45%, rgba(230, 201, 135, 0.16), transparent 60%),
    linear-gradient(
      90deg,
      rgba(38, 8, 10, 0.55) 0%,
      rgba(164, 62, 68, 0.72) 14%,
      rgba(122, 39, 44, 0.92) 27%,
      rgba(48, 11, 14, 0.5) 38%,
      rgba(158, 58, 64, 0.75) 52%,
      rgba(116, 36, 41, 0.92) 66%,
      rgba(44, 10, 12, 0.55) 79%,
      rgba(162, 60, 66, 0.76) 91%,
      rgba(68, 18, 21, 0.65) 100%
    );
}

/* Real Gathered Fabric Sweep — Slow, Regal Stage Reveal */
.kw-curtain {
  will-change: transform, opacity;
  transition:
    transform 2.6s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.75s ease 1.9s;
}

.kw-curtain-left {
  transform-origin: left center;
  transform: translate3d(0, 0, 0) scaleX(1);
}

.kw-curtain-right {
  transform-origin: right center;
  transform: translate3d(0, 0, 0) scaleX(1);
}

.kw-curtain-left.is-open {
  opacity: 0;
  transform: translate3d(-48%, -2%, 0) scaleX(0.24) skewY(-2deg);
}

.kw-curtain-right.is-open {
  opacity: 0;
  transform: translate3d(48%, -2%, 0) scaleX(0.24) skewY(2deg);
}

.curtain-fade-enter-active {
  transition: opacity 0.65s ease;
}

.curtain-fade-leave-active {
  transition: opacity 0.5s ease;
}

.curtain-fade-enter-from,
.curtain-fade-leave-to {
  opacity: 0;
}
</style>
