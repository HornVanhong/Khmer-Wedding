<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import type { Locale } from '@/types/locale'

const props = defineProps<{
  active: boolean
  locale: Locale
}>()

const emit = defineEmits<{
  done: []
}>()

const isKhmer = computed(() => props.locale === 'km')

const stageRef = ref<HTMLElement | null>(null)
const glowRef = ref<HTMLElement | null>(null)
const pillRef = ref<HTMLElement | null>(null)
const leftDevataRef = ref<HTMLElement | null>(null)
const rightDevataRef = ref<HTMLElement | null>(null)
const petalRefs = ref<HTMLElement[]>([])

interface ShowerPetal {
  id: number
  isLeft: boolean
  originX: string
  originY: string
  driftPx: number
  peakPx: number
  endPx: number
  size: number
  delay: number
  duration: number
  rotate: number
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

const showerPetals = computed<ShowerPetal[]>(() => {
  const items: ShowerPetal[] = []
  for (let i = 0; i < 56; i++) {
    const isLeft = i % 2 === 0
    const wave = Math.floor(i / 2)
    const isInitialBurst = wave < 16
    const delay = isInitialBurst ? wave * 0.035 : 0.75 + (wave - 16) * 0.24
    const duration = 3.6 + (wave % 5) * 0.45

    const spreadPx = 65 + ((wave * 29) % 240)
    const driftPx = isLeft ? spreadPx : -spreadPx
    const peakPx = -(55 + (wave % 5) * 22)
    const endPx = 560 + (wave % 4) * 65
    const rotate = (isLeft ? 1 : -1) * (190 + ((wave * 37) % 220))

    items.push({
      id: i + 1,
      isLeft,
      originX: isLeft ? '18%' : '82%',
      originY: `${130 + (wave % 3) * 14}px`,
      driftPx,
      peakPx,
      endPx,
      size: 16 + (wave % 4) * 3,
      delay,
      duration,
      rotate,
      color: PALETTE[i % PALETTE.length]!,
      kind: KINDS[i % KINDS.length]!,
    })
  }
  return items
})

let devataCtx: gsap.Context | undefined

watch(
  () => props.active,
  async (isActive) => {
    devataCtx?.revert()
    if (!isActive) return
    await nextTick()
    if (!stageRef.value) return

    devataCtx = gsap.context(() => {
      const master = gsap.timeline({
        onComplete: () => emit('done'),
      })

      if (glowRef.value) {
        master.fromTo(
          glowRef.value,
          { autoAlpha: 0, scale: 0.85 },
          { autoAlpha: 1, scale: 1.05, duration: 1.1, ease: 'power2.out' },
          0,
        )
        master.to(glowRef.value, { autoAlpha: 0, duration: 1.4, ease: 'power2.in' }, 9.0)
      }

      if (pillRef.value) {
        master.fromTo(
          pillRef.value,
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.1,
        )
        master.to(pillRef.value, { autoAlpha: 0, y: -10, duration: 0.8, ease: 'power2.in' }, 9.4)
      }

      // Left Flying Devata GSAP Soaring Flight Path
      if (leftDevataRef.value) {
        const flyLeft = gsap.timeline()
        flyLeft
          .fromTo(
            leftDevataRef.value,
            { x: -130, y: -42, rotation: -10, scale: 0.85, autoAlpha: 0 },
            { x: 10, y: 12, rotation: 4, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power3.out' },
          )
          .to(leftDevataRef.value, { x: 64, y: -16, rotation: -3, scale: 1.04, duration: 2.3, ease: 'sine.inOut' })
          .to(leftDevataRef.value, { x: 24, y: 20, rotation: 5, scale: 1, duration: 2.4, ease: 'sine.inOut' })
          .to(leftDevataRef.value, { x: 72, y: -10, rotation: -2, scale: 1.03, duration: 2.4, ease: 'sine.inOut' })
          .to(leftDevataRef.value, {
            x: -90,
            y: -65,
            rotation: -12,
            scale: 0.9,
            autoAlpha: 0,
            duration: 1.6,
            ease: 'power2.in',
          })
        master.add(flyLeft, 0)
      }

      // Right Flying Devata GSAP Mirrored Flight Path
      if (rightDevataRef.value) {
        const flyRight = gsap.timeline()
        flyRight
          .fromTo(
            rightDevataRef.value,
            { x: 130, y: -42, rotation: 10, scale: 0.85, autoAlpha: 0 },
            { x: -10, y: 12, rotation: -4, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power3.out' },
          )
          .to(rightDevataRef.value, { x: -64, y: -16, rotation: 3, scale: 1.04, duration: 2.3, ease: 'sine.inOut' })
          .to(rightDevataRef.value, { x: -24, y: 20, rotation: -5, scale: 1, duration: 2.4, ease: 'sine.inOut' })
          .to(rightDevataRef.value, { x: -72, y: -10, rotation: 2, scale: 1.03, duration: 2.4, ease: 'sine.inOut' })
          .to(rightDevataRef.value, {
            x: 90,
            y: -65,
            rotation: 12,
            scale: 0.9,
            autoAlpha: 0,
            duration: 1.6,
            ease: 'power2.in',
          })
        master.add(flyRight, 0)
      }

      // Continuous Arm Scattering & Ribbon Flutter
      gsap.to('.kw-gsap-arm', {
        rotation: 16,
        transformOrigin: '164px 80px',
        duration: 0.95,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.kw-gsap-ribbon', {
        rotation: 6,
        scaleY: 1.07,
        transformOrigin: '96px 104px',
        duration: 1.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // 56 GSAP Arcing Flowers Shower
      petalRefs.value.forEach((el, index) => {
        const cfg = showerPetals.value[index]
        if (!el || !cfg) return
        const pTl = gsap.timeline({ delay: cfg.delay })
        pTl
          .fromTo(
            el,
            { x: 0, y: 0, rotation: 0, scale: 0.45, autoAlpha: 0 },
            {
              x: cfg.driftPx * 0.42,
              y: cfg.peakPx,
              rotation: cfg.rotate * 0.3,
              scale: 1.1,
              autoAlpha: 1,
              duration: cfg.duration * 0.22,
              ease: 'power2.out',
            },
          )
          .to(el, {
            x: cfg.driftPx,
            y: cfg.endPx,
            rotation: cfg.rotate,
            scale: 0.85,
            autoAlpha: 0,
            duration: cfg.duration * 0.78,
            ease: 'power1.in',
          })
        master.add(pTl, 0)
      })
    }, stageRef.value)
  },
)

onUnmounted(() => {
  devataCtx?.revert()
})
</script>

<template>
  <div
    v-if="props.active"
    ref="stageRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
  >
    <!-- Celestial Golden Aura -->
    <div
      ref="glowRef"
      class="absolute -top-10 left-1/2 h-64 w-[min(96vw,780px)] -translate-x-1/2 rounded-full bg-radial from-[#F7E8C6]/45 via-[#D2AE70]/15 to-transparent blur-2xl"
    />

    <!-- Blessing Ribbon -->
    <div
      ref="pillRef"
      class="fixed top-[62px] left-1/2 z-20 w-max max-w-[92vw] -translate-x-1/2 sm:top-20"
    >
      <div
        class="rounded-full border border-[#D2AE70]/80 bg-[#29201C]/88 px-3.5 py-1 text-center shadow-lg backdrop-blur-md sm:px-4 sm:py-1.5"
      >
        <p class="text-[11px] font-medium text-[#F7E8C6] sm:text-xs">
          {{ isKhmer ? 'សិរីសួស្តី អាពាហ៍ពិពាហ៍ · ពរជ័យទេវតា' : 'Celestial Wedding Blessings' }}
        </p>
      </div>
    </div>

    <!-- LEFT FLYING KHMER DEVATA -->
    <div ref="leftDevataRef" class="fixed top-24 left-0 sm:top-16 sm:left-4">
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

        <g class="kw-gsap-ribbon">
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

        <g transform="rotate(24 148 92)">
          <circle cx="146" cy="48" r="26" stroke="url(#kwFlyGoldL)" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.75" />
          <circle cx="146" cy="48" r="20" fill="#F7E8C6" fill-opacity="0.18" />
          <path d="M146 3L151 22H141L146 3Z" fill="url(#kwFlyGoldL)" />
          <path d="M139 22C141 16 151 16 153 22L157 33H135L139 22Z" fill="url(#kwFlyGoldL)" />
          <path d="M132 34H160L157 39H135L132 34Z" fill="#FFF3D1" stroke="#9E7334" stroke-width="0.9" />
          <path d="M133 39C128 43 128 50 133 54" stroke="url(#kwFlyGoldL)" stroke-width="1.4" stroke-linecap="round" />
          <path d="M159 39C164 43 164 50 159 54" stroke="url(#kwFlyGoldL)" stroke-width="1.4" stroke-linecap="round" />
          <ellipse cx="146" cy="48" rx="10.5" ry="12" fill="url(#kwFlySilkL)" stroke="#B18B5E" stroke-width="0.9" />
          <path d="M142 46C143.5 45 145 45 146 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
          <path d="M149 46C150.5 45 152 45 153 46" stroke="#5A4332" stroke-width="0.9" stroke-linecap="round" />
          <path d="M144.5 53.5C146 55 148 55 149.5 53.5" stroke="#9B5B5B" stroke-width="1" stroke-linecap="round" />
          <path d="M132 65C138 71 154 71 160 65L155 77H137L132 65Z" fill="url(#kwFlyGoldL)" />
          <path d="M134 76L158 76L160 112L130 112Z" fill="url(#kwFlySilkL)" stroke="#D2AE70" stroke-width="1" />
          <path d="M135 74L159 110L150 112L132 82Z" fill="url(#kwFlyGoldL)" fill-opacity="0.88" />
          <path
            d="M130 112C112 132 84 142 54 134C74 152 106 156 138 136C146 130 156 124 160 112Z"
            fill="url(#kwFlySilkL)"
            stroke="url(#kwFlyGoldL)"
            stroke-width="1.2"
          />
          <path d="M68 138C54 134 46 124 42 114" stroke="url(#kwFlySilkL)" stroke-width="6" stroke-linecap="round" />
          <path d="M68 138C54 134 46 124 42 114" stroke="#D2AE70" stroke-width="1" stroke-linecap="round" />
          <circle cx="49" cy="126" r="2.2" fill="url(#kwFlyGoldL)" />
          <path d="M132 82C120 90 120 104 132 106" stroke="url(#kwFlySilkL)" stroke-width="5.5" stroke-linecap="round" />
          <path d="M120 104H144C142 113 122 113 120 104Z" fill="url(#kwFlyGoldL)" stroke="#9E7334" stroke-width="0.8" />
        </g>

        <g class="kw-gsap-arm">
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

    <!-- RIGHT FLYING KHMER DEVATA -->
    <div ref="rightDevataRef" class="fixed top-24 right-0 sm:top-16 sm:right-4">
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

        <g class="kw-gsap-ribbon">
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

        <g class="kw-gsap-arm">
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

    <!-- 56 GSAP Flower Petals -->
    <div
      v-for="(p, idx) in showerPetals"
      :key="p.id"
      :ref="(el) => { if (el) petalRefs[idx] = el as HTMLElement }"
      class="fixed opacity-0"
      :style="{
        left: p.originX,
        top: p.originY,
        width: `${p.size}px`,
        height: `${p.size}px`,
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
</template>
