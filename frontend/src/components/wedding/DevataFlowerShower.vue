<script setup lang="ts">
import { computed, watch } from 'vue'
import type { Locale } from '@/types/locale'

const props = defineProps<{
  active: boolean
  locale: Locale
}>()

const emit = defineEmits<{
  done: []
}>()

const isKhmer = computed(() => props.locale === 'km')

interface ShowerPetal {
  id: number
  originX: string
  originY: string
  driftX: string
  peakY: string
  endY: string
  size: number
  delay: string
  duration: string
  rotate: string
  color: string
  kind: 'lotus' | 'jasmine' | 'petal' | 'sparkle'
}

const COLORS = {
  gold: '#E6C987',
  antiqueGold: '#D2AE70',
  jasmine: '#FFFDF7',
  white: '#FFFFFF',
  blush: '#F5D0D3',
  rose: '#E3A4A8',
  khmerPink: '#D98F95',
  creamGold: '#F7E8C6',
}

const KINDS: readonly ShowerPetal['kind'][] = ['lotus', 'jasmine', 'petal', 'sparkle', 'jasmine', 'petal']
const PALETTE = [
  COLORS.gold,
  COLORS.jasmine,
  COLORS.blush,
  COLORS.antiqueGold,
  COLORS.white,
  COLORS.rose,
  COLORS.creamGold,
  COLORS.khmerPink,
]

// 56 flowers bursting immediately and cascading while the Devatas fly across the sky
const showerPetals = computed<ShowerPetal[]>(() => {
  const items: ShowerPetal[] = []
  for (let i = 0; i < 56; i++) {
    const isLeft = i % 2 === 0
    const wave = Math.floor(i / 2)
    const isInitialBurst = wave < 16
    const delaySec = isInitialBurst ? (wave * 0.03).toFixed(2) : (0.7 + (wave - 16) * 0.25).toFixed(2)
    const durationSec = (3.4 + (wave % 5) * 0.45).toFixed(2)

    const spreadVw = 10 + ((wave * 7) % 45)
    const driftX = isLeft ? `${spreadVw}vw` : `-${spreadVw}vw`
    const peakY = `-${10 + (wave % 5) * 4}vh`
    const endY = `${76 + (wave % 4) * 6}vh`
    const rotate = `${isLeft ? '' : '-'}${200 + (wave * 37) % 240}deg`

    items.push({
      id: i + 1,
      originX: isLeft ? '20%' : '80%',
      originY: `${120 + (wave % 3) * 16}px`,
      driftX,
      peakY,
      endY,
      size: 16 + (wave % 4) * 3,
      delay: `${delaySec}s`,
      duration: `${durationSec}s`,
      rotate,
      color: PALETTE[i % PALETTE.length]!,
      kind: KINDS[i % KINDS.length]!,
    })
  }
  return items
})

let doneTimer: ReturnType<typeof setTimeout> | undefined

watch(
  () => props.active,
  (isActive) => {
    if (doneTimer) clearTimeout(doneTimer)
    if (isActive) {
      doneTimer = setTimeout(() => {
        emit('done')
      }, 10800)
    }
  },
)
</script>

<template>
  <Transition name="devata-fade">
    <div
      v-if="props.active"
      aria-hidden="true"
      class="kw-devata-stage pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <!-- Celestial Golden Aura -->
      <div
        class="kw-devata-glow absolute -top-10 left-1/2 h-64 w-[min(96vw,780px)] -translate-x-1/2 rounded-full bg-radial from-[#F7E8C6]/45 via-[#D2AE70]/15 to-transparent blur-2xl"
      />

      <!-- Blessing Ribbon (Compact & Centered on Mobile, Zero Overflow) -->
      <div class="kw-blessing-pill fixed top-[62px] left-1/2 z-20 w-max max-w-[92vw] -translate-x-1/2 sm:top-20">
        <div
          class="rounded-full border border-[#D2AE70]/80 bg-[#29201C]/88 px-3.5 py-1 text-center shadow-lg backdrop-blur-md sm:px-4 sm:py-1.5"
        >
          <p class="text-[11px] font-medium text-[#F7E8C6] sm:text-xs">
            {{ isKhmer ? 'សិរីសួស្តី អាពាហ៍ពិពាហ៍ · ពរជ័យទេវតា' : 'Celestial Wedding Blessings' }}
          </p>
        </div>
      </div>

      <!-- LEFT FLYING KHMER DEVATA (Positioned Below Header & Pill on Mobile) -->
      <div class="kw-devata-fly-left fixed top-24 left-0 sm:top-16 sm:left-4">
        <div class="kw-devata-bob">
          <svg
            viewBox="0 0 260 200"
            fill="none"
            class="h-24 w-32 drop-shadow-[0_14px_26px_rgba(41,32,28,0.3)] sm:h-44 sm:w-60 md:h-48 md:w-68"
          >
            <defs>
              <linearGradient id="kwFlyGoldL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFF2CC" />
                <stop offset="50%" stop-color="#D2AE70" />
                <stop offset="100%" stop-color="#9E7334" />
              </linearGradient>
              <linearGradient id="kwFlySilkL" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FFFDF8" />
                <stop offset="100%" stop-color="#EEDEC5" />
              </linearGradient>
            </defs>

            <!-- Trailing Celestial Wind Ribbons Streaming & Rippling -->
            <g class="kw-ribbon-flutter">
              <path
                d="M96 96C62 84 36 52 8 64C26 86 58 104 94 108"
                stroke="url(#kwFlyGoldL)"
                stroke-width="2.1"
                stroke-linecap="round"
                fill="#FFFDF8"
                fill-opacity="0.26"
              />
              <path
                d="M98 112C66 118 38 108 14 126C42 132 70 128 100 120"
                stroke="url(#kwFlyGoldL)"
                stroke-width="1.6"
                stroke-linecap="round"
                fill="#FFFDF8"
                fill-opacity="0.2"
              />
            </g>

            <!-- Diagonal Flying Khmer Devata Body Posture -->
            <g transform="rotate(24 148 92)">
              <circle cx="146" cy="48" r="26" stroke="url(#kwFlyGoldL)" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.75" />
              <circle cx="146" cy="48" r="20" fill="#F7E8C6" fill-opacity="0.18" />

              <!-- Khmer Mokot Spire Crown -->
              <path d="M146 3L151 22H141L146 3Z" fill="url(#kwFlyGoldL)" />
              <path d="M139 22C141 16 151 16 153 22L157 33H135L139 22Z" fill="url(#kwFlyGoldL)" />
              <path d="M132 34H160L157 39H135L132 34Z" fill="#FFF3D1" stroke="#9E7334" stroke-width="0.9" />

              <!-- Face & Ear Ornaments -->
              <path d="M133 39C128 43 128 50 133 54" stroke="url(#kwFlyGoldL)" stroke-width="1.4" stroke-linecap="round" />
              <path d="M159 39C164 43 164 50 159 54" stroke="url(#kwFlyGoldL)" stroke-width="1.4" stroke-linecap="round" />
              <ellipse cx="146" cy="48" rx="10.5" ry="12" fill="url(#kwFlySilkL)" stroke="#B18B5E" stroke-width="0.9" />
              <path d="M142 46C143.5 45 145 45 146 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
              <path d="M149 46C150.5 45 152 45 153 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
              <path d="M144.5 53.5C146 55 148 55 149.5 53.5" stroke="#9B5B5B" stroke-width="1" stroke-linecap="round" />

              <!-- Gold Collar & Sbai Torso -->
              <path d="M132 65C138 71 154 71 160 65L155 77H137L132 65Z" fill="url(#kwFlyGoldL)" />
              <path d="M134 76L158 76L160 112L130 112Z" fill="url(#kwFlySilkL)" stroke="#D2AE70" stroke-width="1" />
              <path d="M135 74L159 110L150 112L132 82Z" fill="url(#kwFlyGoldL)" fill-opacity="0.88" />

              <!-- Trailing Curved Flying Sampot & Bent Back Leg -->
              <path
                d="M130 112C112 132 84 142 54 134C74 152 106 156 138 136C146 130 156 124 160 112Z"
                fill="url(#kwFlySilkL)"
                stroke="url(#kwFlyGoldL)"
                stroke-width="1.2"
              />
              <path d="M68 138C54 134 46 124 42 114" stroke="url(#kwFlySilkL)" stroke-width="6" stroke-linecap="round" />
              <path d="M68 138C54 134 46 124 42 114" stroke="#D2AE70" stroke-width="1" stroke-linecap="round" />
              <circle cx="49" cy="126" r="2.2" fill="url(#kwFlyGoldL)" />

              <!-- Left Hand Cradling Golden Lotus Bowl -->
              <path d="M132 82C120 90 120 104 132 106" stroke="url(#kwFlySilkL)" stroke-width="5.5" stroke-linecap="round" />
              <path d="M120 104H144C142 113 122 113 120 104Z" fill="url(#kwFlyGoldL)" stroke="#9E7334" stroke-width="0.8" />
            </g>

            <!-- Animated Scattering Arm Waving Gently as She Showers Flowers -->
            <g class="kw-arm-scatter">
              <path d="M164 80C190 74 214 68 236 62" stroke="url(#kwFlySilkL)" stroke-width="6" stroke-linecap="round" />
              <path d="M164 80C190 74 214 68 236 62" stroke="#D2AE70" stroke-width="1.1" stroke-linecap="round" />
              <circle cx="238" cy="61" r="4.5" fill="url(#kwFlySilkL)" stroke="#B18B5E" stroke-width="0.9" />
            </g>

            <path
              d="M28 164C58 152 94 156 124 146C148 138 172 142 194 136"
              stroke="url(#kwFlyGoldL)"
              stroke-width="1.3"
              stroke-opacity="0.7"
              stroke-linecap="round"
              stroke-dasharray="6 4"
            />
          </svg>
        </div>
      </div>

      <!-- RIGHT FLYING KHMER DEVATA (Positioned Below Header & Pill on Mobile) -->
      <div class="kw-devata-fly-right fixed top-24 right-0 sm:top-16 sm:right-4">
        <div class="kw-devata-bob-delayed">
          <svg
            viewBox="0 0 260 200"
            fill="none"
            class="h-24 w-32 -scale-x-100 drop-shadow-[0_14px_26px_rgba(41,32,28,0.3)] sm:h-44 sm:w-60 md:h-48 md:w-68"
          >
            <defs>
              <linearGradient id="kwFlyGoldR" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFF2CC" />
                <stop offset="50%" stop-color="#D2AE70" />
                <stop offset="100%" stop-color="#9E7334" />
              </linearGradient>
              <linearGradient id="kwFlySilkR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FFFDF8" />
                <stop offset="100%" stop-color="#EEDEC5" />
              </linearGradient>
            </defs>

            <g class="kw-ribbon-flutter">
              <path
                d="M96 96C62 84 36 52 8 64C26 86 58 104 94 108"
                stroke="url(#kwFlyGoldR)"
                stroke-width="2.1"
                stroke-linecap="round"
                fill="#FFFDF8"
                fill-opacity="0.26"
              />
              <path
                d="M98 112C66 118 38 108 14 126C42 132 70 128 100 120"
                stroke="url(#kwFlyGoldR)"
                stroke-width="1.6"
                stroke-linecap="round"
                fill="#FFFDF8"
                fill-opacity="0.2"
              />
            </g>

            <g transform="rotate(24 148 92)">
              <circle cx="146" cy="48" r="26" stroke="url(#kwFlyGoldR)" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.75" />
              <circle cx="146" cy="48" r="20" fill="#F7E8C6" fill-opacity="0.18" />

              <path d="M146 3L151 22H141L146 3Z" fill="url(#kwFlyGoldR)" />
              <path d="M139 22C141 16 151 16 153 22L157 33H135L139 22Z" fill="url(#kwFlyGoldR)" />
              <path d="M132 34H160L157 39H135L132 34Z" fill="#FFF3D1" stroke="#9E7334" stroke-width="0.9" />

              <path d="M133 39C128 43 128 50 133 54" stroke="url(#kwFlyGoldR)" stroke-width="1.4" stroke-linecap="round" />
              <path d="M159 39C164 43 164 50 159 54" stroke="url(#kwFlyGoldR)" stroke-width="1.4" stroke-linecap="round" />
              <ellipse cx="146" cy="48" rx="10.5" ry="12" fill="url(#kwFlySilkR)" stroke="#B18B5E" stroke-width="0.9" />
              <path d="M142 46C143.5 45 145 45 146 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
              <path d="M149 46C150.5 45 152 45 153 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
              <path d="M144.5 53.5C146 55 148 55 149.5 53.5" stroke="#9B5B5B" stroke-width="1" stroke-linecap="round" />

              <path d="M132 65C138 71 154 71 160 65L155 77H137L132 65Z" fill="url(#kwFlyGoldR)" />
              <path d="M134 76L158 76L160 112L130 112Z" fill="url(#kwFlySilkR)" stroke="#D2AE70" stroke-width="1" />
              <path d="M135 74L159 110L150 112L132 82Z" fill="url(#kwFlyGoldR)" fill-opacity="0.88" />

              <path
                d="M130 112C112 132 84 142 54 134C74 152 106 156 138 136C146 130 156 124 160 112Z"
                fill="url(#kwFlySilkR)"
                stroke="url(#kwFlyGoldR)"
                stroke-width="1.2"
              />
              <path d="M68 138C54 134 46 124 42 114" stroke="url(#kwFlySilkR)" stroke-width="6" stroke-linecap="round" />
              <path d="M68 138C54 134 46 124 42 114" stroke="#D2AE70" stroke-width="1" stroke-linecap="round" />
              <circle cx="49" cy="126" r="2.2" fill="url(#kwFlyGoldR)" />

              <path d="M132 82C120 90 120 104 132 106" stroke="url(#kwFlySilkR)" stroke-width="5.5" stroke-linecap="round" />
              <path d="M120 104H144C142 113 122 113 120 104Z" fill="url(#kwFlyGoldR)" stroke="#9E7334" stroke-width="0.8" />
            </g>

            <g class="kw-arm-scatter">
              <path d="M164 80C190 74 214 68 236 62" stroke="url(#kwFlySilkR)" stroke-width="6" stroke-linecap="round" />
              <path d="M164 80C190 74 214 68 236 62" stroke="#D2AE70" stroke-width="1.1" stroke-linecap="round" />
              <circle cx="238" cy="61" r="4.5" fill="url(#kwFlySilkR)" stroke="#B18B5E" stroke-width="0.9" />
            </g>

            <path
              d="M28 164C58 152 94 156 124 146C148 138 172 142 194 136"
              stroke="url(#kwFlyGoldR)"
              stroke-width="1.3"
              stroke-opacity="0.7"
              stroke-linecap="round"
              stroke-dasharray="6 4"
            />
          </svg>
        </div>
      </div>

      <!-- Abundant Two-Sided Flower & Jasmine Shower -->
      <div
        v-for="p in showerPetals"
        :key="p.id"
        class="kw-shower-petal fixed"
        :style="{
          left: p.originX,
          top: p.originY,
          width: `${p.size}px`,
          height: `${p.size}px`,
          animationDelay: p.delay,
          animationDuration: p.duration,
          '--dx': p.driftX,
          '--py': p.peakY,
          '--ey': p.endY,
          '--rot': p.rotate,
        }"
      >
        <svg v-if="p.kind === 'lotus'" viewBox="0 0 32 32" fill="none" class="size-full">
          <path d="M16 2C22 8 24 17 16 29C8 17 10 8 16 2Z" :fill="p.color" />
          <path d="M16 6V24" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="0.9" stroke-linecap="round" />
        </svg>

        <svg v-else-if="p.kind === 'jasmine'" viewBox="0 0 32 32" fill="none" class="size-full">
          <path d="M16 3C18.5 7 18.5 12 16 15C13.5 12 13.5 7 16 3Z" :fill="p.color" />
          <path d="M29 16C25 18.5 20 18.5 17 16C20 13.5 25 13.5 29 16Z" :fill="p.color" />
          <path d="M16 29C13.5 25 13.5 20 16 17C18.5 20 18.5 25 16 29Z" :fill="p.color" />
          <path d="M3 16C7 13.5 12 13.5 15 16C12 18.5 7 18.5 3 16Z" :fill="p.color" />
          <circle cx="16" cy="16" r="2.1" fill="#D2AE70" />
        </svg>

        <svg v-else-if="p.kind === 'sparkle'" viewBox="0 0 24 24" fill="none" class="size-full">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" :fill="p.color" />
        </svg>

        <svg v-else viewBox="0 0 28 28" fill="none" class="size-full">
          <path
            d="M14 3C20 6 23 13 20 20C18 24 13 26 9.5 23.5C6.5 21 6 15 8.5 10C10.5 6.5 12.2 4.5 14 3Z"
            :fill="p.color"
          />
        </svg>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Wide, sweeping soaring flight paths across sky */
.kw-devata-fly-left {
  animation: kw-fly-left 10.6s ease-in-out forwards;
}

.kw-devata-fly-right {
  animation: kw-fly-right 10.6s ease-in-out forwards;
}

/* Continuous buoyant flight bobbing */
.kw-devata-bob {
  animation: kw-bob 2.2s ease-in-out infinite alternate;
}

.kw-devata-bob-delayed {
  animation: kw-bob 2.2s ease-in-out -1.1s infinite alternate;
}

/* Scattering arm waving gracefully */
.kw-arm-scatter {
  transform-origin: 164px 80px;
  animation: kw-scatter-wave 1.1s ease-in-out infinite alternate;
}

/* Flowing ribbons fluttering in mid-air */
.kw-ribbon-flutter {
  transform-origin: 96px 104px;
  animation: kw-ribbon-wave 1.3s ease-in-out infinite alternate;
}

.kw-blessing-pill {
  animation: kw-pill-linger 10.2s ease-out forwards;
}

.kw-devata-glow {
  animation: kw-glow-pulse 10.4s ease-out forwards;
}

.kw-shower-petal {
  opacity: 0;
  will-change: transform, opacity;
  animation-name: kw-petal-scatter;
  animation-timing-function: cubic-bezier(0.16, 0.72, 0.32, 1);
  animation-fill-mode: forwards;
}

@keyframes kw-fly-left {
  0% {
    opacity: 0;
    transform: translate3d(-140px, -45px, 0) rotate(-10deg) scale(0.84);
  }
  10% {
    opacity: 1;
    transform: translate3d(8px, 12px, 0) rotate(4deg) scale(1);
  }
  30% {
    opacity: 1;
    transform: translate3d(12vw, -16px, 0) rotate(-3deg) scale(1.04);
  }
  55% {
    opacity: 1;
    transform: translate3d(4vw, 22px, 0) rotate(5deg) scale(1);
  }
  80% {
    opacity: 1;
    transform: translate3d(14vw, -10px, 0) rotate(-2deg) scale(1.03);
  }
  92% {
    opacity: 0.9;
    transform: translate3d(8vw, -22px, 0) rotate(-5deg) scale(0.98);
  }
  100% {
    opacity: 0;
    transform: translate3d(-90px, -70px, 0) rotate(-12deg) scale(0.88);
  }
}

@keyframes kw-fly-right {
  0% {
    opacity: 0;
    transform: translate3d(140px, -45px, 0) rotate(10deg) scale(0.84);
  }
  10% {
    opacity: 1;
    transform: translate3d(-8px, 12px, 0) rotate(-4deg) scale(1);
  }
  30% {
    opacity: 1;
    transform: translate3d(-12vw, -16px, 0) rotate(3deg) scale(1.04);
  }
  55% {
    opacity: 1;
    transform: translate3d(-4vw, 22px, 0) rotate(-5deg) scale(1);
  }
  80% {
    opacity: 1;
    transform: translate3d(-14vw, -10px, 0) rotate(2deg) scale(1.03);
  }
  92% {
    opacity: 0.9;
    transform: translate3d(-8vw, -22px, 0) rotate(5deg) scale(0.98);
  }
  100% {
    opacity: 0;
    transform: translate3d(90px, -70px, 0) rotate(12deg) scale(0.88);
  }
}

@keyframes kw-bob {
  0% {
    transform: translate3d(0, -12px, 0) rotate(-2deg);
  }
  100% {
    transform: translate3d(0, 14px, 0) rotate(2.5deg);
  }
}

@keyframes kw-scatter-wave {
  0% {
    transform: rotate(-12deg);
  }
  100% {
    transform: rotate(15deg);
  }
}

@keyframes kw-ribbon-wave {
  0% {
    transform: rotate(-5deg) scaleY(0.92);
  }
  100% {
    transform: rotate(6deg) scaleY(1.08);
  }
}

@keyframes kw-pill-linger {
  0% {
    opacity: 0;
    transform: translate(-50%, -10px);
  }
  10% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  88% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -8px);
  }
}

@keyframes kw-glow-pulse {
  0% {
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  85% {
    opacity: 0.85;
  }
  100% {
    opacity: 0;
  }
}

@keyframes kw-petal-scatter {
  0% {
    opacity: 0;
    transform: translate3d(0, 0, 0) rotate(0deg) scale(0.45);
  }
  10% {
    opacity: 1;
    transform: translate3d(calc(var(--dx) * 0.42), var(--py), 0) rotate(calc(var(--rot) * 0.3)) scale(1.1);
  }
  85% {
    opacity: 0.95;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), var(--ey), 0) rotate(var(--rot)) scale(0.85);
  }
}

.devata-fade-enter-active,
.devata-fade-leave-active {
  transition: opacity 0.6s ease;
}

.devata-fade-enter-from,
.devata-fade-leave-to {
  opacity: 0;
}
</style>
