<script setup lang="ts">
import { computed } from 'vue'

interface PetalConfig {
  id: number
  left: string
  size: number
  duration: string
  delay: string
  swayDuration: string
  opacity: number
  variant: 'rose-petal' | 'khmer-blossom' | 'champagne-petal' | 'gold-petal'
  color: string
  blur?: boolean
}

const petals = computed<PetalConfig[]>(() => [
  { id: 1, left: '4%', size: 18, duration: '15s', delay: '-2s', swayDuration: '5.5s', opacity: 0.45, variant: 'rose-petal', color: '#D9A7A0' },
  { id: 2, left: '11%', size: 22, duration: '19s', delay: '-8s', swayDuration: '6.5s', opacity: 0.35, variant: 'khmer-blossom', color: '#C9A46C' },
  { id: 3, left: '18%', size: 14, duration: '14s', delay: '-5s', swayDuration: '4.8s', opacity: 0.5, variant: 'champagne-petal', color: '#E8C9B8' },
  { id: 4, left: '25%', size: 20, duration: '21s', delay: '-13s', swayDuration: '7s', opacity: 0.3, variant: 'rose-petal', color: '#9B7771', blur: true },
  { id: 5, left: '33%', size: 16, duration: '16s', delay: '-4s', swayDuration: '5.2s', opacity: 0.42, variant: 'gold-petal', color: '#B18B5E' },
  { id: 6, left: '41%', size: 24, duration: '22s', delay: '-16s', swayDuration: '6.8s', opacity: 0.32, variant: 'khmer-blossom', color: '#D9B88F' },
  { id: 7, left: '49%', size: 15, duration: '15.5s', delay: '-9s', swayDuration: '5s', opacity: 0.46, variant: 'rose-petal', color: '#E3B8B2' },
  { id: 8, left: '57%', size: 19, duration: '18.5s', delay: '-1s', swayDuration: '6.2s', opacity: 0.36, variant: 'champagne-petal', color: '#DFC3A6' },
  { id: 9, left: '64%', size: 14, duration: '14.5s', delay: '-11s', swayDuration: '4.6s', opacity: 0.48, variant: 'gold-petal', color: '#B18B5E' },
  { id: 10, left: '72%', size: 23, duration: '20s', delay: '-6s', swayDuration: '6.9s', opacity: 0.34, variant: 'khmer-blossom', color: '#C9A46C', blur: true },
  { id: 11, left: '79%', size: 17, duration: '16.5s', delay: '-14s', swayDuration: '5.6s', opacity: 0.44, variant: 'rose-petal', color: '#C48B84' },
  { id: 12, left: '86%', size: 21, duration: '19.5s', delay: '-3s', swayDuration: '6.4s', opacity: 0.38, variant: 'champagne-petal', color: '#E8D1B5' },
  { id: 13, left: '93%', size: 15, duration: '15s', delay: '-10s', swayDuration: '5.1s', opacity: 0.45, variant: 'gold-petal', color: '#B18B5E' },
  { id: 14, left: '15%', size: 13, duration: '17s', delay: '-12s', swayDuration: '5.8s', opacity: 0.32, variant: 'rose-petal', color: '#802D32' },
  { id: 15, left: '53%', size: 13, duration: '18s', delay: '-7s', swayDuration: '5.4s', opacity: 0.3, variant: 'rose-petal', color: '#802D32' },
  { id: 16, left: '88%', size: 16, duration: '17.5s', delay: '-15s', swayDuration: '6s', opacity: 0.35, variant: 'khmer-blossom', color: '#B18B5E' },
])
</script>

<template>
  <div class="kw-petals-layer" aria-hidden="true">
    <div
      v-for="petal in petals"
      :key="petal.id"
      class="kw-petal-fall"
      :style="{
        left: petal.left,
        animationDuration: petal.duration,
        animationDelay: petal.delay,
      }"
    >
      <div
        class="kw-petal-sway"
        :style="{
          width: `${petal.size}px`,
          height: `${petal.size}px`,
          opacity: petal.opacity,
          animationDuration: petal.swayDuration,
          filter: petal.blur ? 'blur(0.8px)' : undefined,
        }"
      >
        <!-- Soft Rose / Wedding Petal -->
        <svg
          v-if="petal.variant === 'rose-petal'"
          viewBox="0 0 32 32"
          fill="none"
          class="size-full"
        >
          <path
            d="M16 3C22.5 5.5 27 12 25.5 19.5C24.2 25.8 18.8 29 14.2 28.4C9.5 27.8 6 22.8 6.8 16.5C7.6 10.2 11.4 5.2 16 3Z"
            :fill="petal.color"
          />
          <path
            d="M15.8 6.5C15.8 13.5 14.8 20.5 14.2 25.5"
            stroke="#FFFFFF"
            stroke-opacity="0.35"
            stroke-width="0.9"
            stroke-linecap="round"
          />
        </svg>

        <!-- Cambodian Jasmine / Romduol-inspired 4-Petal Blossom -->
        <svg
          v-else-if="petal.variant === 'khmer-blossom'"
          viewBox="0 0 36 36"
          fill="none"
          class="size-full"
        >
          <path
            d="M18 3C20.8 7.5 20.8 13.2 18 17C15.2 13.2 15.2 7.5 18 3Z"
            :fill="petal.color"
          />
          <path
            d="M33 18C28.5 20.8 22.8 20.8 19 18C22.8 15.2 28.5 15.2 33 18Z"
            :fill="petal.color"
          />
          <path
            d="M18 33C15.2 28.5 15.2 22.8 18 19C20.8 22.8 20.8 28.5 18 33Z"
            :fill="petal.color"
          />
          <path
            d="M3 18C7.5 15.2 13.2 15.2 17 18C13.2 20.8 7.5 20.8 3 18Z"
            :fill="petal.color"
          />
          <circle cx="18" cy="18" r="2.4" fill="#F8F4EC" />
        </svg>

        <!-- Elongated Champagne Blossom Petal -->
        <svg
          v-else-if="petal.variant === 'champagne-petal'"
          viewBox="0 0 28 28"
          fill="none"
          class="size-full"
        >
          <path
            d="M14 2C19.5 6.8 22.5 14 19.6 20.8C17.8 25 13 26.5 9.8 24.4C6.5 22.3 5.5 16.8 7.8 11.2C9.4 7.4 11.6 4.2 14 2Z"
            :fill="petal.color"
          />
        </svg>

        <!-- Delicate Gold Leaf Petal -->
        <svg v-else viewBox="0 0 28 28" fill="none" class="size-full">
          <path
            d="M14 3C18.8 7.6 20.5 14.5 17.5 20.5C15.8 24 12.2 25.2 10 23.2C7.4 20.8 7.8 14.5 10.6 9.2C11.8 6.8 13 4.8 14 3Z"
            :fill="petal.color"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kw-petals-layer {
  position: fixed;
  inset: 0;
  z-index: 30;
  overflow: hidden;
  pointer-events: none;
}

.kw-petal-fall {
  position: absolute;
  top: -10vh;
  will-change: transform, opacity;
  animation-name: kw-petal-drop;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.kw-petal-sway {
  will-change: transform;
  animation-name: kw-petal-drift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

@keyframes kw-petal-drop {
  0% {
    transform: translate3d(0, -8vh, 0);
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    transform: translate3d(0, 112vh, 0);
    opacity: 0;
  }
}

@keyframes kw-petal-drift {
  0% {
    transform: translate3d(-18px, 0, 0) rotate(-18deg) rotateY(0deg);
  }
  50% {
    transform: translate3d(16px, 0, 0) rotate(22deg) rotateY(35deg);
  }
  100% {
    transform: translate3d(-12px, 0, 0) rotate(48deg) rotateY(-20deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kw-petals-layer {
    display: none;
  }
}
</style>
