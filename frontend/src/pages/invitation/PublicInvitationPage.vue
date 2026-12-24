<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  MoonStar,
  Music,
  Sparkles,
  Sun,
  VolumeX,
  X,
} from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { useWeddingStore } from '@/stores/weddingStore'
import { formatWeddingDate } from '@/utils/dateTime'
import InvitationLuxury from '@/components/templates/InvitationLuxury.vue'
import InvitationKhmerClassic from '@/components/templates/InvitationKhmerClassic.vue'
import InvitationModern from '@/components/templates/InvitationModern.vue'
import InvitationRsvp from '@/components/wedding/InvitationRsvp.vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import KhmerFrame, { type KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'
import WeddingMusicPlayer from '@/components/wedding/WeddingMusicPlayer.vue'
import DevataFlowerShower from '@/components/wedding/DevataFlowerShower.vue'
import WeddingCurtainReveal from '@/components/wedding/WeddingCurtainReveal.vue'

const route = useRoute()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')
const isMusicPlaying = ref(false)
const musicPlayerRef = ref<InstanceType<typeof WeddingMusicPlayer> | null>(null)
const weddingStore = useWeddingStore()
const pageRootRef = ref<HTMLElement | null>(null)
const envelopeBtnRef = ref<HTMLElement | null>(null)
const envelopeFlapRef = ref<HTMLElement | null>(null)
const envelopeWaxRef = ref<HTMLElement | null>(null)
const envelopeLetterRef = ref<HTMLElement | null>(null)
const scheduleSection = ref<HTMLElement | null>(null)
let gsapContext: gsap.Context | undefined
let envelopeFloatTween: gsap.core.Tween | undefined

const slug = computed(() => String(route.params.slug))
const invitation = computed(() => weddingStore.getInvitationBySlug(slug.value))
const opened = ref(false)
const envelopeOpening = ref(false)
const showCurtain = ref(false)
const curtainOpen = ref(false)
const showDevataShower = ref(false)
let openTimer: ReturnType<typeof setTimeout> | undefined
let curtainStartTimer: ReturnType<typeof setTimeout> | undefined
let curtainEndTimer: ReturnType<typeof setTimeout> | undefined
let devataTimer: ReturnType<typeof setTimeout> | undefined

const frameOptions: ReadonlyArray<{ id: KhmerFrameVariant; en: string; km: string }> = [
  { id: 'romduol-floral', en: 'Romduol', km: 'ផ្ការំដួល' },
  { id: 'angkor-royal', en: 'Angkor', km: 'ក្បាច់អង្គរ' },
  { id: 'kbach-diamond', en: 'Lotus', km: 'ត្របកឈូក' },
  { id: 'bayon-modern', en: 'Bayon', km: 'ប្រាសាទទំនើប' },
]

const selectedFrame = computed<KhmerFrameVariant>({
  get: () => weddingStore.getFrameForSlug(slug.value),
  set: (variant) => weddingStore.setFrameForSlug(slug.value, variant),
})

function initScrollAnimations(): void {
  if (!pageRootRef.value) return
  gsapContext?.revert()
  gsap.registerPlugin(ScrollTrigger)

  gsapContext = gsap.context(() => {
    const revealEach = (
      selector: string,
      fromVars: gsap.TweenVars,
      duration = 0.65,
      start = 'top 85%',
      end = 'bottom 10%',
    ): void => {
      const els = pageRootRef.value?.querySelectorAll<HTMLElement>(selector)
      if (!els?.length) return
      els.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, ...fromVars },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration,
            delay: (idx % 3) * 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start,
              end,
              toggleActions: 'play reverse play reverse',
            },
          },
        )
      })
    }

    revealEach('.kw-story-media', { y: 34, scale: 0.96 }, 0.72, 'top 86%', 'bottom 12%')
    revealEach('.kw-story-body', { y: 34 }, 0.72, 'top 84%', 'bottom 12%')

    revealEach('.kw-countdown-heading', { y: 24 }, 0.6, 'top 86%', 'bottom 10%')
    const countdownTiles = pageRootRef.value?.querySelectorAll<HTMLElement>('.kw-countdown-tile')
    if (countdownTiles?.length) {
      gsap.fromTo(
        countdownTiles,
        { autoAlpha: 0, y: 28, scale: 0.93 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#countdown',
            start: 'top 84%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        },
      )
    }

    revealEach('.schedule-heading', { y: 24 }, 0.65, 'top 86%', 'bottom 10%')
    const cards = scheduleSection.value?.querySelectorAll<HTMLElement>('.schedule-card')
    if (cards?.length) {
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 34, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            delay: (idx % 2) * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          },
        )
      })
    }

    revealEach('.kw-venue-copy', { x: -26, y: 14 }, 0.7, 'top 84%', 'bottom 12%')
    revealEach('.kw-venue-art', { x: 26, scale: 0.95 }, 0.72, 'top 84%', 'bottom 12%')

    revealEach('.kw-gallery-heading', { y: 24 }, 0.65, 'top 86%', 'bottom 10%')
    revealEach('.photo-button', { y: 28, scale: 0.94 }, 0.65, 'top 88%', 'bottom 10%')

    revealEach('.kw-wishes-heading', { y: 24 }, 0.65, 'top 86%', 'bottom 10%')
    revealEach('.kw-wish-card', { y: 26 }, 0.6, 'top 88%', 'bottom 8%')
    revealEach('.kw-wish-form', { y: 26 }, 0.65, 'top 88%', 'bottom 8%')

    revealEach('#rsvp', { y: 32 }, 0.7, 'top 85%', 'bottom 10%')
    revealEach('.kw-invite-footer', { y: 24 }, 0.65, 'top 92%', 'bottom 0%')
  }, pageRootRef.value)

  ScrollTrigger.refresh()
}

function openInvitation(): void {
  if (envelopeOpening.value) return
  musicPlayerRef.value?.start()
  envelopeOpening.value = true
  envelopeFloatTween?.kill()

  const envTl = gsap.timeline()
  if (envelopeWaxRef.value) {
    envTl.to(envelopeWaxRef.value, { y: -12, scale: 0.8, autoAlpha: 0, duration: 0.35, ease: 'power2.out' }, 0)
  }
  if (envelopeFlapRef.value) {
    envTl.to(
      envelopeFlapRef.value,
      { rotationX: 175, zIndex: 5, duration: 0.72, ease: 'power3.inOut', transformOrigin: 'top center' },
      0.08,
    )
  }
  if (envelopeLetterRef.value) {
    envTl.fromTo(
      envelopeLetterRef.value,
      { y: 16, scale: 0.95, autoAlpha: 0 },
      { y: -108, scale: 1.02, autoAlpha: 1, zIndex: 25, duration: 0.85, ease: 'power3.out' },
      0.32,
    )
  }

  curtainStartTimer = setTimeout(() => {
    showCurtain.value = true
    curtainOpen.value = false
  }, 1050)

  openTimer = setTimeout(async () => {
    opened.value = true
    await nextTick()
    initScrollAnimations()
    setTimeout(() => {
      curtainOpen.value = true
    }, 180)
  }, 1550)

  devataTimer = setTimeout(() => {
    showDevataShower.value = true
  }, 2450)

  curtainEndTimer = setTimeout(() => {
    showCurtain.value = false
  }, 4600)
}

function toggleMusic(): void {
  musicPlayerRef.value?.toggle()
}
const now = ref(Date.now())
const activePhoto = ref<number | null>(null)
const wishName = ref('')
const wishText = ref('')
const wishError = ref('')

const wishes = ref([
  {
    name: 'Malis & Vannak',
    message: 'Wishing you a lifetime of laughter, kindness, and little adventures.',
  },
  {
    name: 'អ្នកមីង សុភ័ក្ត្រ',
    message: 'សូមជូនពរគូស្វាមីភរិយាថ្មីមានសុភមង្គល និងសុខដុមរមនាជារៀងរហូត។',
  },
])

function isEveningEvent(time: string): boolean {
  const hour = Number.parseInt(time.split(':')[0] ?? '0', 10)
  return !Number.isNaN(hour) && hour >= 16
}

function getPeriodLabel(time: string): string {
  if (isEveningEvent(time)) return isKhmer.value ? 'ពេលល្ងាច' : 'Evening'
  const hour = Number.parseInt(time.split(':')[0] ?? '0', 10)
  if (!Number.isNaN(hour) && hour >= 12) return isKhmer.value ? 'ពេលថ្ងៃត្រង់' : 'Afternoon'
  return isKhmer.value ? 'ពេលព្រឹក' : 'Morning'
}

const countdown = computed(() => {
  if (!invitation.value) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  const delta = Math.max(0, new Date(invitation.value.date).getTime() - now.value)
  return {
    days: Math.floor(delta / 86400000),
    hours: Math.floor((delta % 86400000) / 3600000),
    minutes: Math.floor((delta % 3600000) / 60000),
    seconds: Math.floor((delta % 60000) / 1000),
  }
})

const mapUrl = computed(() => {
  if (!invitation.value) return 'https://maps.google.com'
  const query = encodeURIComponent(`${invitation.value.venue}, ${invitation.value.address}`)
  return `https://www.google.com/maps/search/?api=1&query=${query}`
})

let timer: ReturnType<typeof setInterval> | undefined

function closePhoto(): void {
  activePhoto.value = null
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') closePhoto()
  if (activePhoto.value !== null && event.key === 'ArrowRight' && invitation.value) {
    activePhoto.value = (activePhoto.value + 1) % invitation.value.gallery.length
  }
  if (activePhoto.value !== null && event.key === 'ArrowLeft' && invitation.value) {
    activePhoto.value =
      (activePhoto.value + invitation.value.gallery.length - 1) % invitation.value.gallery.length
  }
}

function addWish(): void {
  if (!wishName.value.trim() || !wishText.value.trim()) {
    wishError.value = isKhmer.value
      ? 'សូមបញ្ចូលឈ្មោះ និងសារជូនពរ។'
      : 'Please enter your name and a warm message.'
    return
  }
  wishes.value.unshift({ name: wishName.value.trim(), message: wishText.value.trim() })
  wishName.value = ''
  wishText.value = ''
  wishError.value = ''
}

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
  window.addEventListener('keydown', onKeydown)

  if (envelopeBtnRef.value) {
    envelopeFloatTween = gsap.to(envelopeBtnRef.value, {
      y: -8,
      duration: 2.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  if (openTimer) clearTimeout(openTimer)
  if (curtainStartTimer) clearTimeout(curtainStartTimer)
  if (curtainEndTimer) clearTimeout(curtainEndTimer)
  if (devataTimer) clearTimeout(devataTimer)
  envelopeFloatTween?.kill()
  gsapContext?.revert()
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <main v-if="invitation" ref="pageRootRef" class="@container invitation-page min-h-screen overflow-x-hidden bg-[#F8F4EC]" :lang="locale">
    <!-- Luxury Envelope Gate -->
    <Transition name="envelope">
      <div
        v-if="!opened"
        class="envelope-gate fixed inset-0 z-50 grid place-items-center px-5"
        role="dialog"
        aria-modal="true"
        :aria-label="isKhmer ? 'បើកធៀបការ' : 'Open wedding invitation'"
      >
        <div class="absolute top-4 right-4 left-4 flex items-center justify-between gap-2 sm:top-5 sm:right-5 sm:left-5">
          <RouterLink
            to="/"
            class="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCCE] bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#29201C] shadow-xs transition hover:border-[#B18B5E] sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <ArrowLeft :size="13" />
            <span>{{ isKhmer ? 'ទំព័រដើម' : 'Back to Home' }}</span>
          </RouterLink>
          <LanguageSwitcher />
        </div>

        <!-- Luxury Tall Portrait Cambodian Wedding Envelope -->
        <div class="flex flex-col items-center pt-10 sm:pt-6">
          <button
            ref="envelopeBtnRef"
            type="button"
            class="kw-envelope-stage group relative h-[450px] w-[min(88vw,346px)] cursor-pointer text-left focus:outline-none sm:h-[485px]"
            @click="openInvitation"
          >
            <!-- 1. Back Interior (Gold-Lined Pocket Inside) -->
            <div
              class="absolute inset-0 overflow-hidden rounded-2xl border shadow-[0_35px_90px_rgba(41,32,28,0.22)]"
              :class="
                invitation.templateKey === 'khmer-classic'
                  ? 'border-[#D2AE70]/60 bg-gradient-to-b from-[#5E1C21] via-[#75252A] to-[#4F161A]'
                  : 'border-[#D4BEA0] bg-gradient-to-b from-[#DFC9A8] via-[#EBDAC2] to-[#F4E9D9]'
              "
            />

            <!-- 2. Inner Invitation Card (Concealed Until Flap Opens, Then Slides Up Smoothly via GSAP) -->
            <div ref="envelopeLetterRef" class="pointer-events-none absolute inset-x-4 top-5 bottom-5 z-10 opacity-0">
              <KhmerFrame
                :variant="selectedFrame"
                :tone="invitation.templateKey === 'khmer-classic' ? 'gold' : 'champagne'"
                :surface="invitation.templateKey === 'khmer-classic' ? 'red' : 'ivory'"
                :show-crest="true"
                class="flex h-full flex-col items-center justify-center rounded-xl px-6 py-10 text-center shadow-lg"
                :class="
                  invitation.templateKey === 'khmer-classic'
                    ? 'bg-[#7A272C] text-[#F8F4EC]'
                    : 'bg-[#FDF9F1] text-[#29201C]'
                "
              >
                <p
                  class="text-[11px] font-medium"
                  :class="invitation.templateKey === 'khmer-classic' ? 'text-[#E6C987]' : 'text-[#B18B5E]'"
                >
                  {{ isKhmer ? 'សិរីសួស្តី អាពាហ៍ពិពាហ៍' : 'WEDDING INVITATION' }}
                </p>
                <p class="mt-3 font-display text-3xl">
                  {{ isKhmer ? invitation.coupleKm.join(' & ') : invitation.couple.join(' & ') }}
                </p>
                <span
                  class="my-4 h-px w-16"
                  :class="invitation.templateKey === 'khmer-classic' ? 'bg-[#D2AE70]/60' : 'bg-[#B18B5E]/55'"
                />
                <p class="text-xs opacity-85">
                  {{ formatWeddingDate(invitation.date, locale) }}
                </p>
              </KhmerFrame>
            </div>

            <!-- 3. Seamless Front Envelope Pocket Body (Cleanly Covers Lower Pocket, Zero Overlapping Gaps) -->
            <div
              class="absolute inset-x-0 top-[96px] bottom-0 z-20 overflow-hidden rounded-b-2xl border-x border-b shadow-[inset_0_12px_24px_rgba(41,32,28,0.06)]"
              :class="
                invitation.templateKey === 'khmer-classic'
                  ? 'border-[#D2AE70]/55 bg-gradient-to-b from-[#802D32] to-[#6E2328] text-[#F8F4EC]'
                  : 'border-[#DCC9B0] bg-gradient-to-b from-[#FAF5EC] to-[#F3E9DA] text-[#29201C]'
              "
            >
              <!-- Subtle Inner Border Hairline -->
              <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-3 rounded-b-xl border"
                :class="
                  invitation.templateKey === 'khmer-classic'
                    ? 'border-[#D2AE70]/35'
                    : 'border-[#B18B5E]/25'
                "
              />

              <!-- Bottom Left & Right Khmer Corner Filigree -->
              <svg
                v-for="corner in ['bottom-4 left-4', 'bottom-4 right-4 -scale-x-100']"
                :key="corner"
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                class="pointer-events-none absolute size-10"
                :class="[
                  corner,
                  invitation.templateKey === 'khmer-classic' ? 'text-[#D2AE70]/65' : 'text-[#B18B5E]/55',
                ]"
              >
                <path d="M4 12V44H36" stroke="currentColor" stroke-width="1.2" />
                <path d="M10 22C10 32 16 38 26 38" stroke="currentColor" stroke-width="0.9" />
                <circle cx="10" cy="38" r="1.8" fill="currentColor" />
              </svg>

              <!-- Clean Envelope Front Details (Well Below Flap & Seal) -->
              <div class="flex h-full flex-col items-center justify-end px-7 pb-12 text-center">
                <p
                  class="text-[11px] font-medium"
                  :class="invitation.templateKey === 'khmer-classic' ? 'text-[#E6C987]' : 'text-[#B18B5E]'"
                >
                  {{ isKhmer ? 'សិរីសួស្តី អាពាហ៍ពិពាហ៍' : 'THE WEDDING OF' }}
                </p>

                <h2
                  class="mt-2.5 font-display text-3xl"
                  :class="isKhmer ? 'leading-[1.45]' : ''"
                >
                  {{ isKhmer ? invitation.coupleKm.join(' & ') : invitation.couple.join(' & ') }}
                </h2>

                <div
                  class="my-3.5 h-px w-14"
                  :class="invitation.templateKey === 'khmer-classic' ? 'bg-[#D2AE70]/50' : 'bg-[#B18B5E]/40'"
                />

                <p class="text-xs font-medium opacity-90">
                  {{ formatWeddingDate(invitation.date, locale) }}
                </p>
                <p class="mt-1 text-[11px] opacity-65">
                  {{ isKhmer ? invitation.venueKm : invitation.venue }}
                </p>
              </div>
            </div>

            <!-- 4. Sculpted Curved Top Envelope Flap (Flips Open in 3D via GSAP) -->
            <div ref="envelopeFlapRef" class="pointer-events-none absolute inset-x-0 top-0 z-30 h-[210px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 346 210"
                preserveAspectRatio="none"
                class="size-full drop-shadow-[0_12px_20px_rgba(41,32,28,0.14)]"
              >
                <path
                  d="M 0,16 Q 0,0 16,0 L 330,0 Q 346,0 346,16 L 346,56 Q 346,84 322,102 L 194,192 Q 173,207 152,192 L 24,102 Q 0,84 0,56 Z"
                  :fill="invitation.templateKey === 'khmer-classic' ? '#8B3238' : '#FDF8F0'"
                  :stroke="invitation.templateKey === 'khmer-classic' ? '#D2AE70' : '#D4BC99'"
                  stroke-width="1.3"
                />
                <path
                  d="M 14,18 Q 14,12 20,12 L 326,12 Q 332,12 332,18 L 332,54 Q 332,76 312,91 L 190,178 Q 173,190 156,178 L 34,91 Q 14,76 14,54 Z"
                  fill="none"
                  :stroke="invitation.templateKey === 'khmer-classic' ? '#E6C987' : '#B18B5E'"
                  stroke-opacity="0.4"
                  stroke-width="0.95"
                />
              </svg>

              <!-- Monogram & Sculpted Wax Seal on Top Flap -->
              <div ref="envelopeWaxRef" class="absolute inset-x-0 top-9 flex flex-col items-center">
                <span
                  class="text-[10px]"
                  :class="[
                    isKhmer ? '' : 'uppercase tracking-[0.22em]',
                    invitation.templateKey === 'khmer-classic' ? 'text-[#E6C987]' : 'text-[#B18B5E]',
                  ]"
                >
                  {{ isKhmer ? 'សូមគោរពអញ្ជើញ' : 'INVITATION' }}
                </span>

                <span
                  class="mt-2 font-display text-3xl"
                  :class="invitation.templateKey === 'khmer-classic' ? 'text-[#F8F4EC]' : 'text-[#29201C]'"
                >
                  {{ invitation.couple[0].slice(0, 1) }}
                  <i :class="invitation.templateKey === 'khmer-classic' ? 'text-[#D2AE70]' : 'text-[#B18B5E]'">&amp;</i>
                  {{ invitation.couple[1].slice(0, 1) }}
                </span>

                <span
                  class="mt-7 grid size-13 place-items-center rounded-full border-2 shadow-[0_6px_18px_rgba(41,32,28,0.28)] transition duration-300 group-hover:scale-105"
                  :class="
                    invitation.templateKey === 'khmer-classic'
                      ? 'border-[#F7E8C6] bg-gradient-to-br from-[#E6C987] to-[#B0843E] text-[#5C1C20]'
                      : 'border-[#E6CFAF] bg-gradient-to-br from-[#B5595E] to-[#802D32] text-[#F8F4EC]'
                  "
                >
                  <Heart :size="19" fill="currentColor" />
                </span>
              </div>
            </div>
          </button>

          <!-- Clean Prompt Below Envelope -->
          <div class="mt-7 text-center">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border border-[#E8DCCE] bg-white px-5 py-2.5 text-xs font-medium text-[#29201C] shadow-xs transition hover:border-[#B18B5E] hover:bg-[#F8F4EC]"
              @click="openInvitation"
            >
              <Sparkles :size="14" class="text-[#B18B5E]" />
              <span>
                {{
                  envelopeOpening
                    ? isKhmer
                      ? 'កំពុងបើកសំបុត្រធៀបការ...'
                      : 'Opening your invitation...'
                    : isKhmer
                      ? 'ចុចលើសំបុត្រដើម្បីបើក និងចាក់ភ្លេង'
                      : 'Tap envelope to open with music'
                }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Floating Minimal Guest Topbar (No SaaS Chrome, Built for Guests) -->
    <header
      class="sticky top-0 z-40 border-b border-[#E8DCCE]/90 bg-[#F8F4EC]/90 backdrop-blur-md"
    >
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div class="flex items-center gap-3">
          <RouterLink
            to="/"
            class="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCCE] bg-white px-3 py-1.5 text-xs font-medium text-[#6B5F59] transition hover:border-[#B18B5E] hover:text-[#29201C]"
          >
            <ArrowLeft :size="13" />
            <span class="hidden sm:inline">{{ isKhmer ? 'ទំព័រដើម' : 'Home' }}</span>
          </RouterLink>
          <a href="#" class="flex items-center gap-2 text-sm font-medium text-[#29201C]">
            <span class="grid size-8 place-items-center rounded-full border border-[#B18B5E]/60 text-[#B18B5E]">
              <Heart :size="14" />
            </span>
            <span class="font-display">
              {{ isKhmer ? invitation.coupleKm.join(' & ') : invitation.couple.join(' & ') }}
            </span>
          </a>
        </div>

        <nav class="hidden items-center gap-6 text-xs text-[#6B5F59] md:flex">
          <a href="#story" class="transition hover:text-[#29201C]">
            {{ isKhmer ? 'រឿងរ៉ាវ' : 'Story' }}
          </a>
          <a href="#schedule" class="transition hover:text-[#29201C]">
            {{ isKhmer ? 'កម្មវិធី' : 'Schedule' }}
          </a>
          <a href="#venue" class="transition hover:text-[#29201C]">
            {{ isKhmer ? 'ទីតាំង' : 'Venue' }}
          </a>
          <a href="#gallery" class="transition hover:text-[#29201C]">
            {{ isKhmer ? 'រូបភាព' : 'Gallery' }}
          </a>
          <a
            href="#rsvp"
            class="rounded-full bg-[#29201C] px-4 py-1.5 font-medium text-white transition hover:bg-[#B18B5E]"
          >
            {{ isKhmer ? 'ឆ្លើយតប' : 'RSVP' }}
          </a>
        </nav>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition"
            :class="
              isMusicPlaying
                ? 'border-[#B18B5E] bg-[#B18B5E]/15 text-[#29201C]'
                : 'border-[#E8DCCE] bg-white text-[#6B5F59] hover:border-[#B18B5E]'
            "
            :aria-pressed="isMusicPlaying"
            :aria-label="isKhmer ? 'បិទ ឬបើកភ្លេងអាពាហ៍ពិពាហ៍' : 'Toggle wedding music'"
            @click="toggleMusic"
          >
            <Music v-if="isMusicPlaying" :size="13" class="animate-pulse text-[#B18B5E]" />
            <VolumeX v-else :size="13" class="text-[#9B7771]" />
            <span class="hidden sm:inline">
              {{
                isMusicPlaying
                  ? isKhmer
                    ? 'កំពុងចាក់ភ្លេង'
                    : 'Music On'
                  : isKhmer
                    ? 'បើកភ្លេង'
                    : 'Music Off'
              }}
            </span>
          </button>
          <LanguageSwitcher />
        </div>
      </div>
    </header>

    <!-- Khmer Frame Style Bar (Single Scrollable Strip on Mobile) -->
    <div class="border-b border-[#E8DCCE] bg-white/85 px-4 py-2">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-2.5">
        <span class="shrink-0 text-[11px] font-medium text-[#6B5F59]">
          {{ isKhmer ? 'ស៊ុមខ្មែរ៖' : 'Frame:' }}
        </span>
        <div class="flex items-center gap-1.5 overflow-x-auto py-0.5">
          <button
            v-for="frame in frameOptions"
            :key="frame.id"
            type="button"
            class="shrink-0 rounded-full border px-3 py-1 text-[11px] transition"
            :class="
              selectedFrame === frame.id
                ? 'border-[#B18B5E] bg-[#29201C] text-white'
                : 'border-[#E8DCCE] bg-[#F8F4EC] text-[#6B5F59] hover:border-[#B18B5E]'
            "
            @click="selectedFrame = frame.id"
          >
            {{ isKhmer ? frame.km : frame.en }}
          </button>
        </div>
      </div>
    </div>

    <!-- Signature Template Hero + Announcement + Story (No Duplicate Hero!) -->
    <component
      :is="
        invitation.templateKey === 'luxury-champagne'
          ? InvitationLuxury
          : invitation.templateKey === 'khmer-classic'
            ? InvitationKhmerClassic
            : InvitationModern
      "
      :invitation="invitation"
      :frame-variant="selectedFrame"
    />

    <!-- Countdown Section -->
    <section id="countdown" class="border-y border-[#E8DCCE] bg-[#F1E8DD] px-5 py-16 text-center sm:py-20">
      <div class="mx-auto max-w-3xl">
        <p
          class="kw-countdown-heading text-[11px] font-semibold text-[#B18B5E]"
          :class="isKhmer ? '' : 'uppercase tracking-[0.25em]'"
        >
          {{ isKhmer ? 'រាប់ថយក្រោយដល់ថ្ងៃពិសេស' : 'COUNTING DOWN TO OUR DAY' }}
        </p>

        <div class="mx-auto mt-7 grid max-w-2xl grid-cols-4 gap-2.5 sm:gap-4">
          <div
            v-for="part in [
              { value: countdown.days, en: 'Days', km: 'ថ្ងៃ' },
              { value: countdown.hours, en: 'Hours', km: 'ម៉ោង' },
              { value: countdown.minutes, en: 'Minutes', km: 'នាទី' },
              { value: countdown.seconds, en: 'Seconds', km: 'វិនាទី' },
            ]"
            :key="part.en"
            class="kw-countdown-tile rounded-xl border border-[#D7C4AA] bg-white/80 px-2 py-4 shadow-xs sm:py-6"
          >
            <strong class="block font-display text-2xl font-medium text-[#29201C] tabular-nums sm:text-4xl">
              {{ String(part.value).padStart(2, '0') }}
            </strong>
            <span class="mt-1.5 block text-[11px] text-[#6B5F59]">
              {{ isKhmer ? part.km : part.en }}
            </span>
          </div>
        </div>

        <p class="mt-6 inline-flex items-center justify-center gap-2 text-sm text-[#6B5F59]">
          <CalendarDays :size="16" class="text-[#B18B5E]" />
          <span>{{ formatWeddingDate(invitation.date, locale) }}</span>
        </p>
      </div>
    </section>

    <!-- Event Schedule: Luxury Alternating Editorial Timeline -->
    <section
      id="schedule"
      ref="scheduleSection"
      class="schedule-section relative overflow-hidden px-4 py-20 sm:px-8 lg:py-28"
      :class="
        invitation.templateKey === 'khmer-classic'
          ? 'bg-[#802D32] text-[#F8F4EC]'
          : invitation.templateKey === 'modern-minimal'
            ? 'bg-white text-[#29201C]'
            : 'bg-[#FAF5EB] text-[#29201C]'
      "
    >
      <div class="mx-auto max-w-5xl">
        <div class="schedule-heading mx-auto max-w-2xl text-center">
          <p
            class="text-[11px] font-semibold"
            :class="[
              isKhmer ? '' : 'uppercase tracking-[0.26em]',
              invitation.templateKey === 'khmer-classic'
                ? 'text-[#E6C987]'
                : invitation.templateKey === 'modern-minimal'
                  ? 'text-[#777C68]'
                  : 'text-[#B18B5E]',
            ]"
          >
            {{ isKhmer ? 'ថ្ងៃដ៏មានន័យរបស់យើង' : 'A DAY TO GATHER AND CELEBRATE' }}
          </p>
          <h2
            class="mt-3 font-display text-3xl sm:text-5xl"
            :class="isKhmer ? 'leading-[1.5]' : ''"
          >
            {{ isKhmer ? 'កម្មវិធីមង្គលការ' : 'The Wedding Itinerary' }}
          </h2>
          <div
            class="mx-auto mt-5 flex items-center justify-center gap-3"
            :class="invitation.templateKey === 'khmer-classic' ? 'text-[#D2AE70]' : 'text-[#B18B5E]'"
            aria-hidden="true"
          >
            <span class="h-px w-12 bg-current/45" />
            <span class="text-sm">◆</span>
            <span class="h-px w-12 bg-current/45" />
          </div>
          <p
            class="mt-4 text-sm opacity-80"
            :class="isKhmer ? 'leading-7' : 'leading-6'"
          >
            {{
              isKhmer
                ? 'សូមចូលរួមជាមួយយើងក្នុងពិធី និងការអបអរដ៏ពិសេសពេញមួយថ្ងៃ។'
                : 'Join us through the sacred traditions, joyful blessings, and evening banquet.'
            }}
          </p>
        </div>

        <!-- Vertical Timeline Spine + Alternating Cards -->
        <div class="schedule-grid relative mt-14">
          <!-- Center Spine (Desktop) / Left Rail (Mobile) -->
          <div
            aria-hidden="true"
            class="pointer-events-none absolute top-4 bottom-4 left-5 w-px md:left-1/2 md:-translate-x-1/2"
            :class="
              invitation.templateKey === 'khmer-classic'
                ? 'bg-gradient-to-b from-transparent via-[#D2AE70]/65 to-transparent'
                : invitation.templateKey === 'modern-minimal'
                  ? 'bg-gradient-to-b from-transparent via-[#29201C]/25 to-transparent'
                  : 'bg-gradient-to-b from-transparent via-[#B18B5E]/55 to-transparent'
            "
          />

          <div class="space-y-8 md:space-y-10">
            <article
              v-for="(event, idx) in invitation.events"
              :key="event.time + idx"
              class="schedule-card relative grid items-center gap-4 pl-12 md:grid-cols-[1fr_44px_1fr] md:gap-6 md:pl-0"
            >
              <!-- Timeline Node (Left Rail on Mobile / Center Spine on Desktop) -->
              <div
                aria-hidden="true"
                class="absolute top-6 left-5 z-10 grid size-7 -translate-x-1/2 place-items-center rounded-full border shadow-sm md:static md:col-start-2 md:row-start-1 md:mx-auto md:translate-x-0"
                :class="
                  invitation.templateKey === 'khmer-classic'
                    ? 'border-[#D2AE70] bg-[#6B2125] text-[#F7E8C6]'
                    : invitation.templateKey === 'modern-minimal'
                      ? 'border-[#29201C] bg-white text-[#29201C]'
                      : 'border-[#B18B5E] bg-[#FFFDF8] text-[#B18B5E]'
                "
              >
                <span class="text-[10px] font-semibold">{{ idx + 1 }}</span>
              </div>

              <!-- Opposite Time Column (Desktop Only) -->
              <div
                class="hidden md:flex md:row-start-1 md:flex-col md:justify-center"
                :class="idx % 2 === 0 ? 'md:col-start-3 md:items-start md:text-left' : 'md:col-start-1 md:items-end md:text-right'"
              >
                <div
                  class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tabular-nums"
                  :class="
                    invitation.templateKey === 'khmer-classic'
                      ? 'border-[#D2AE70]/45 bg-[#6E2328]/80 text-[#F7E8C6]'
                      : invitation.templateKey === 'modern-minimal'
                        ? 'border-[#E8DCCE] bg-[#F8F4EC] text-[#29201C]'
                        : 'border-[#DFCEB6] bg-white/90 text-[#29201C] shadow-xs'
                  "
                >
                  <MoonStar v-if="isEveningEvent(event.time)" :size="14" class="text-[#B18B5E]" />
                  <Sun v-else :size="14" class="text-[#B18B5E]" />
                  <span>{{ event.time }}</span>
                  <span class="text-xs opacity-65">· {{ getPeriodLabel(event.time) }}</span>
                </div>
              </div>

              <!-- Luxury Khmer-Ornamented Ceremony Card (Alternates Left / Right on Desktop) -->
              <KhmerFrame
                :variant="selectedFrame"
                :tone="invitation.templateKey === 'khmer-classic' ? 'gold' : 'champagne'"
                :surface="invitation.templateKey === 'khmer-classic' ? 'red' : 'ivory'"
                :show-crest="false"
                size="sm"
                class="group relative overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 md:row-start-1"
                :class="[
                  idx % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-3 md:text-left',
                  invitation.templateKey === 'khmer-classic'
                    ? 'bg-[#6B2125] shadow-[0_14px_35px_rgba(20,5,7,0.3)]'
                    : invitation.templateKey === 'modern-minimal'
                      ? 'bg-white shadow-xs'
                      : 'bg-gradient-to-br from-[#FFFDF9] to-[#F6EFE2] shadow-[0_14px_35px_rgba(41,32,28,0.08)]',
                ]"
              >
                <div class="p-7 sm:p-8">
                  <!-- Mobile Time Badge -->
                  <div
                    class="mb-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tabular-nums md:hidden"
                    :class="
                      invitation.templateKey === 'khmer-classic'
                        ? 'border-[#D2AE70]/45 bg-[#802D32] text-[#F7E8C6]'
                        : 'border-[#E8DCCE] bg-white text-[#29201C]'
                    "
                  >
                    <Clock :size="12" class="text-[#B18B5E]" />
                    <span>{{ event.time }}</span>
                    <span class="opacity-70">· {{ getPeriodLabel(event.time) }}</span>
                  </div>

                  <p
                    class="relative text-[10px] font-semibold"
                    :class="[
                      isKhmer ? '' : 'uppercase tracking-[0.2em]',
                      invitation.templateKey === 'khmer-classic'
                        ? 'text-[#E6C987]'
                        : invitation.templateKey === 'modern-minimal'
                          ? 'text-[#777C68]'
                          : 'text-[#B18B5E]',
                    ]"
                  >
                    {{ isKhmer ? `កម្មវិធីទី ${idx + 1}` : `Ceremony 0${idx + 1}` }}
                  </p>

                  <h3
                    class="relative mt-2 font-display text-2xl"
                    :class="isKhmer ? 'leading-[1.5]' : ''"
                  >
                    {{ isKhmer ? event.titleKm : event.title }}
                  </h3>

                  <p
                    class="relative mt-2 text-sm opacity-80"
                    :class="isKhmer ? 'leading-7' : 'leading-6'"
                  >
                    {{ isKhmer ? event.descriptionKm : event.description }}
                  </p>
                </div>
              </KhmerFrame>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Venue & Map Preview -->
    <section id="venue" class="border-t border-[#E8DCCE] bg-[#F8F4EC] px-5 py-20 sm:px-8">
      <div class="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-12">
        <div class="kw-venue-copy md:col-span-6">
          <p
            class="text-[11px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.22em]'"
          >
            {{ isKhmer ? 'ទីតាំងប្រារព្ធពិធី' : 'THE VENUE' }}
          </p>
          <h2
            class="mt-2 font-display text-3xl text-[#29201C] sm:text-4xl"
            :class="isKhmer ? 'leading-[1.45]' : ''"
          >
            {{ isKhmer ? invitation.venueKm : invitation.venue }}
          </h2>
          <p class="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[#6B5F59]">
            <MapPin :size="17" class="mt-0.5 shrink-0 text-[#B18B5E]" />
            <span>{{ invitation.address }}</span>
          </p>

          <div class="mt-6 rounded-xl border border-[#E8DCCE] bg-white p-5">
            <p class="text-xs text-[#6B5F59]">
              {{ isKhmer ? 'ពិធីចាប់ផ្តើមនៅម៉ោង' : 'Ceremony begins at' }}
            </p>
            <p class="mt-1 font-display text-xl text-[#29201C]">
              {{ invitation.events[0]?.time }} ·
              {{ isKhmer ? invitation.events[0]?.titleKm : invitation.events[0]?.title }}
            </p>
          </div>

          <a
            :href="mapUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#3A2E29]"
          >
            <MapPin :size="15" />
            <span>{{ isKhmer ? 'បើកមើលទីតាំងលើ Google Maps' : 'Open in Google Maps' }}</span>
            <ExternalLink :size="13" />
          </a>
        </div>

        <div class="kw-venue-art md:col-span-6">
          <div class="venue-art relative grid min-h-[300px] place-items-center overflow-hidden rounded-2xl border border-[#E8DCCE] p-6 text-center shadow-md">
            <div class="rounded-xl border border-white/80 bg-white/92 px-8 py-6 backdrop-blur-xs">
              <MapPin :size="22" class="mx-auto mb-2 text-[#B18B5E]" />
              <p class="font-display text-xl text-[#29201C]">
                {{ isKhmer ? 'ភ្នំពេញ ប្រទេសកម្ពុជា' : 'Phnom Penh, Cambodia' }}
              </p>
              <p class="mt-1 text-xs text-[#6B5F59]">
                {{ isKhmer ? invitation.venueKm : invitation.venue }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Photo Gallery -->
    <section id="gallery" class="bg-white px-5 py-20 sm:px-8">
      <div class="mx-auto max-w-5xl">
        <div class="kw-gallery-heading text-center">
          <p
            class="text-[11px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.22em]'"
          >
            {{ isKhmer ? 'អនុស្សាវរីយ៍ដែលយើងរក្សាទុក' : 'A FEW MOMENTS WE KEEP' }}
          </p>
          <h2
            class="mt-2 font-display text-3xl text-[#29201C] sm:text-4xl"
            :class="isKhmer ? 'leading-[1.45]' : ''"
          >
            {{ isKhmer ? 'រូបភាពអនុស្សាវរីយ៍' : 'Captured with love' }}
          </h2>
        </div>

        <div class="photo-grid mt-9">
          <button
            v-for="(photo, index) in invitation.gallery"
            :key="photo"
            type="button"
            class="photo-button rounded-xl"
            :class="`photo-${index + 1}`"
            :aria-label="`${isKhmer ? 'មើលរូបភាព' : 'View photo'} ${index + 1}`"
            @click="activePhoto = index"
          >
            <img
              :src="photo"
              :alt="`Wedding gallery moment ${index + 1}`"
              loading="lazy"
            />
          </button>
        </div>
      </div>
    </section>

    <!-- Wedding Wishes -->
    <section id="wishes" class="border-t border-[#E8DCCE] bg-white px-5 py-20 sm:px-8">
      <div class="mx-auto max-w-3xl">
        <div class="kw-wishes-heading text-center">
          <Sparkles :size="18" class="mx-auto text-[#B18B5E]" />
          <p
            class="mt-2 text-[11px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.22em]'"
          >
            {{ isKhmer ? 'ពាក្យជូនពរ' : 'WITH WARM WISHES' }}
          </p>
          <h2
            class="mt-2 font-display text-3xl text-[#29201C]"
            :class="isKhmer ? 'leading-[1.45]' : ''"
          >
            {{ isKhmer ? 'សារជូនពរពីមនុស្សជាទីស្រឡាញ់' : 'Words from our loved ones' }}
          </h2>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <KhmerFrame
            v-for="wish in wishes"
            :key="wish.name + wish.message"
            :variant="selectedFrame"
            tone="champagne"
            surface="ivory"
            :show-crest="false"
            size="sm"
            class="kw-wish-card rounded-xl bg-[#FDF9F1]"
          >
            <div class="p-6">
              <Heart :size="14" class="text-[#B18B5E]" />
              <p class="mt-3 font-display text-base leading-relaxed text-[#29201C]">
                “{{ wish.message }}”
              </p>
              <p class="mt-3 text-xs font-medium text-[#6B5F59]">— {{ wish.name }}</p>
            </div>
          </KhmerFrame>
        </div>

        <form class="kw-wish-form mt-8 grid gap-3 rounded-2xl border border-[#E8DCCE] bg-[#F8F4EC]/40 p-5 sm:grid-cols-2" @submit.prevent="addWish">
          <input
            v-model="wishName"
            :placeholder="isKhmer ? 'ឈ្មោះរបស់លោកអ្នក' : 'Your name'"
            class="rounded-lg border border-[#E8DCCE] bg-white px-4 py-3 text-sm outline-none focus:border-[#B18B5E]"
          />
          <input
            v-model="wishText"
            :placeholder="isKhmer ? 'សរសេរសារជូនពរគូស្វាមីភរិយា...' : 'Share a warm wish...'"
            class="rounded-lg border border-[#E8DCCE] bg-white px-4 py-3 text-sm outline-none focus:border-[#B18B5E]"
          />
          <p v-if="wishError" role="alert" class="text-xs text-[#802D32] sm:col-span-2">
            {{ wishError }}
          </p>
          <button
            type="submit"
            class="rounded-lg bg-[#29201C] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#3A2E29] sm:justify-self-start"
          >
            {{ isKhmer ? 'ផ្ញើសារជូនពរ' : 'Leave a wish' }}
          </button>
        </form>
      </div>
    </section>

    <!-- RSVP Form -->
    <InvitationRsvp :mode="invitation.rsvpMode" :locale="locale" :frame-variant="selectedFrame" />

    <!-- Elegant Closing Footer -->
    <footer class="kw-invite-footer bg-[#29201C] px-6 py-16 text-center text-[#F8F4EC]">
      <p
        class="text-[11px] font-medium text-[#B18B5E]"
        :class="isKhmer ? '' : 'uppercase tracking-[0.24em]'"
      >
        {{ isKhmer ? 'ដោយក្តីស្រឡាញ់ និងការគោរពដ៏ខ្ពង់ខ្ពស់' : 'WITH LOVE, ALWAYS' }}
      </p>
      <p class="mt-4 font-display text-4xl text-[#F8F4EC]">
        {{ isKhmer ? invitation.coupleKm.join(' & ') : invitation.couple.join(' & ') }}
      </p>
      <p class="mt-4 text-sm text-[#E8DCCE]/70">
        {{
          isKhmer
            ? 'សូមអរគុណដែលបានជាផ្នែកមួយនៃថ្ងៃដ៏មានន័យរបស់យើង។'
            : 'Thank you for being part of our story.'
        }}
      </p>
      <p class="mt-8 text-[11px] text-[#E8DCCE]/45">
        {{ isKhmer ? 'រៀបចំដោយ ធៀបការ · Khmer Wedding' : 'Crafted with Khmer Wedding' }}
      </p>
    </footer>

    <!-- Lightbox Modal -->
    <div
      v-if="activePhoto !== null"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding photo viewer"
      @click.self="closePhoto"
    >
      <button class="lightbox-close" aria-label="Close photo" @click="closePhoto">
        <X />
      </button>
      <button
        class="lightbox-prev"
        aria-label="Previous photo"
        @click="activePhoto = (activePhoto! + invitation.gallery.length - 1) % invitation.gallery.length"
      >
        <ChevronLeft />
      </button>
      <img
        :src="invitation.gallery[activePhoto]"
        alt="Enlarged wedding gallery photograph"
      />
      <button
        class="lightbox-next"
        aria-label="Next photo"
        @click="activePhoto = (activePhoto! + 1) % invitation.gallery.length"
      >
        <ChevronRight />
      </button>
    </div>

    <!-- YouTube Wedding Song Player (with built-in melody fallback) -->
    <WeddingMusicPlayer
      ref="musicPlayerRef"
      :music-url="invitation.musicUrl"
      :locale="locale"
      :visible="opened"
      @update:playing="isMusicPlaying = $event"
    />

    <!-- Royal Silk Curtains Parting Open Before Devatas Emerge -->
    <WeddingCurtainReveal
      :active="showCurtain"
      :open="curtainOpen"
      :template-key="invitation.templateKey"
    />

    <!-- Celestial Khmer Devata Scattering Blessing Flowers on Open -->
    <DevataFlowerShower
      :active="showDevataShower"
      :locale="locale"
      @done="showDevataShower = false"
    />
  </main>

  <!-- Not Found State -->
  <main v-else class="grid min-h-screen place-items-center bg-[#F8F4EC] px-6 text-center">
    <div class="max-w-md rounded-2xl border border-[#E8DCCE] bg-white p-8 shadow-sm">
      <h1 class="font-display text-3xl text-[#29201C]">
        {{ isKhmer ? 'មិនមានធៀបការនេះទេ' : 'Invitation unavailable' }}
      </h1>
      <p class="mt-3 text-sm text-[#6B5F59]">
        {{
          isKhmer
            ? 'ធៀបការគំរូនេះមិនត្រូវបានរកឃើញ ឬមិនទាន់បានបោះពុម្ពទេ។'
            : 'This invitation could not be found or is not published yet.'
        }}
      </p>
      <RouterLink
        to="/templates"
        class="mt-6 inline-flex rounded-lg bg-[#29201C] px-5 py-3 text-xs font-medium text-white"
      >
        {{ isKhmer ? 'មើលម៉ូដធៀបការ' : 'Browse designs' }}
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.kw-envelope-stage {
  perspective: 1200px;
}
</style>
