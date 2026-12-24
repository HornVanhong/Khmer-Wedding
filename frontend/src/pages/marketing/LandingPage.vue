<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, CalendarDays, Heart, MapPin, QrCode, Sparkles } from 'lucide-vue-next'
import TemplateCard from '@/components/wedding/TemplateCard.vue'
import KhmerFrame from '@/components/wedding/KhmerFrame.vue'
import { useTemplateStore } from '@/stores/templateStore'
import { useLocale } from '@/composables/useLocale'
import cambodianCoupleImg from '@/assets/cambodian-couple.jpg'
import weddingCeremonyImg from '@/assets/wedding-ceremony.jpg'

const { locale } = useLocale()
const templates = useTemplateStore().templates
const openFaq = ref(0)
const kh = computed(() => locale.value === 'km')
const pageRef = ref<HTMLElement | null>(null)
let gsapCtx: gsap.Context | undefined

onMounted(() => {
  if (!pageRef.value) return
  gsap.registerPlugin(ScrollTrigger)

  gsapCtx = gsap.context(() => {
    // Hero entrance on initial load
    gsap.fromTo(
      '.kw-home-hero-copy',
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 0.78, ease: 'power3.out' },
    )
    gsap.fromTo(
      '.kw-home-hero-art',
      { autoAlpha: 0, y: 32, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, delay: 0.14, ease: 'power3.out' },
    )

    const revealEach = (
      selector: string,
      fromVars: gsap.TweenVars,
      duration = 0.68,
      start = 'top 86%',
      end = 'bottom 10%',
    ): void => {
      const els = pageRef.value?.querySelectorAll<HTMLElement>(selector)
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
            delay: (idx % 3) * 0.08,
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

    revealEach('.kw-home-trust', { y: 18 }, 0.55, 'top 90%', 'bottom 8%')
    revealEach('.kw-home-how-head', { y: 24 }, 0.65, 'top 86%', 'bottom 10%')
    revealEach('.kw-home-step', { y: 34, scale: 0.96 }, 0.68, 'top 86%', 'bottom 10%')

    revealEach('.kw-home-tpl-head', { y: 24 }, 0.65, 'top 86%', 'bottom 10%')
    revealEach('.kw-home-tpl-card', { y: 34, scale: 0.96 }, 0.72, 'top 86%', 'bottom 10%')

    revealEach('.kw-home-lang-copy', { x: -28, y: 14 }, 0.7, 'top 85%', 'bottom 10%')
    revealEach('.kw-home-lang-card', { y: 30, scale: 0.95 }, 0.68, 'top 86%', 'bottom 10%')

    revealEach('.kw-home-quote', { y: 28, scale: 0.96 }, 0.75, 'top 85%', 'bottom 10%')
    revealEach('.kw-home-plan-head', { y: 22 }, 0.6, 'top 86%', 'bottom 10%')
    revealEach('.kw-home-plan-card', { y: 32, scale: 0.96 }, 0.7, 'top 86%', 'bottom 10%')

    revealEach('.kw-home-faq-box', { y: 30 }, 0.7, 'top 86%', 'bottom 10%')
    revealEach('.kw-home-cta', { y: 32, scale: 0.96 }, 0.75, 'top 90%', 'bottom 0%')
  }, pageRef.value)

  ScrollTrigger.refresh()
})

onUnmounted(() => {
  gsapCtx?.revert()
})

const faqs = computed(() =>
  kh.value
    ? [
        'តើខ្មែរ និងអង់គ្លេសអាចប្ដូរភាសាបានទេ?',
        'តើភ្ញៀវអាចឆ្លើយតបការអញ្ជើញ (RSVP) តាមអនឡាញបានទេ?',
        'តើធៀបការអាចបើកមើលបានស្អាតនៅលើទូរស័ព្ទដៃទេ?',
      ]
    : [
        'Can I switch between Khmer and English?',
        'Can guests RSVP online?',
        'Will the invitation work cleanly on mobile phones?',
      ],
)
</script>

<template>
  <div ref="pageRef" :lang="locale">
    <!-- Hero Section: Transparent Over Whole-Site Wedding Background + Couple Arch Showcase -->
    <section class="landing-hero relative overflow-hidden">
      <div
        class="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-12 md:px-10 md:py-20"
      >
        <!-- Left Copy inside Soft Frosted Editorial Card with Khmer Royal Kbach Frame -->
        <KhmerFrame
          variant="angkor-royal"
          tone="champagne"
          surface="ivory"
          class="kw-home-hero-copy rounded-2xl border border-[#DFCEB6] bg-[#F8F4EC]/90 px-7 pt-11 pb-10 shadow-[0_24px_60px_rgba(41,32,28,0.10)] backdrop-blur-md sm:px-12 sm:pt-12 sm:pb-11 md:col-span-6 lg:col-span-7"
        >
          <p
            class="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8DCCE] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#B18B5E]"
            :class="kh ? '' : 'uppercase tracking-[0.2em]'"
          >
            <Sparkles :size="14" />
            <span>{{ kh ? 'វិធីថ្មីក្នុងការចែករំលែកថ្ងៃពិសេស' : 'A new way to celebrate together' }}</span>
          </p>

          <h1
            class="max-w-xl font-display text-3xl font-medium text-[#29201C] sm:text-5xl lg:text-[54px]"
            :class="kh ? 'leading-[1.42]' : 'leading-[1.12]'"
          >
            {{ kh ? 'រឿងរ៉ាវស្នេហារបស់អ្នក' : 'Your love story,' }}
            <em class="block font-display text-[#B18B5E] sm:inline">
              {{ kh ? 'ក្នុងធៀបការដ៏ស្រស់ស្អាត។' : 'beautifully invited.' }}
            </em>
          </h1>

          <p
            class="mt-5 max-w-lg text-sm text-[#4F433B] sm:text-base"
            :class="kh ? 'leading-[1.85]' : 'leading-7'"
          >
            {{
              kh
                ? 'បង្កើតធៀបការឌីជីថលដែលបង្ហាញពីអត្តសញ្ញាណរបស់អ្នក ហើយចែករំលែកព័ត៌មានថ្ងៃពិសេសទៅកាន់មនុស្សជាទីស្រឡាញ់។'
                : 'Create a luxury Cambodian digital wedding invitation that feels like you. Share ceremonies, maps, and moments with everyone who matters.'
            }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <RouterLink
              to="/templates"
              class="inline-flex items-center gap-3 rounded-lg bg-[#29201C] px-6 py-4 text-sm font-medium text-white shadow-md transition hover:bg-[#B18B5E]"
            >
              <span>{{ kh ? 'មើលម៉ូដធៀបការ' : 'Explore templates' }}</span>
              <ArrowRight :size="16" />
            </RouterLink>
            <RouterLink
              to="/w/sophea-vicheka"
              class="inline-flex items-center gap-2 rounded-lg border border-[#D8C7AE] bg-white/95 px-5 py-4 text-sm font-medium text-[#29201C] transition hover:border-[#B18B5E]"
            >
              <span>{{ kh ? 'មើលធៀបការគំរូ' : 'View sample invite' }}</span>
            </RouterLink>
          </div>

          <p class="mt-8 flex items-center gap-2 text-xs font-medium text-[#802D32]">
            <Heart :size="14" class="text-[#B18B5E]" />
            <span>{{ kh ? 'រចនាឡើងសម្រាប់ថ្ងៃដ៏មានន័យ' : 'Crafted for Cambodian weddings · Khmer & English' }}</span>
          </p>
        </KhmerFrame>

        <!-- Right Visual: Cambodian Couple Portrait in Gold Arch + Floating Invite Card Below Faces -->
        <div class="kw-home-hero-art relative mx-auto w-full max-w-[430px] md:col-span-6 lg:col-span-5">
          <div
            class="relative overflow-hidden rounded-t-[150px] rounded-b-3xl border border-[#DFCEB6] bg-white/90 p-3 shadow-[0_30px_80px_rgba(41,32,28,0.18)] backdrop-blur-sm"
          >
            <div class="relative aspect-[3/4] overflow-hidden rounded-t-[140px] rounded-b-2xl">
              <img
                :src="cambodianCoupleImg"
                alt="Cambodian bride and groom in traditional gold and champagne wedding attire"
                class="size-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                class="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#29201C]/75 via-[#29201C]/25 to-transparent"
              />

              <!-- Mini Invitation Badge Positioned Cleanly at Bottom So Couple Faces Shine -->
              <div class="absolute inset-x-4 bottom-4 flex justify-center">
                <KhmerFrame
                  variant="romduol-floral"
                  tone="champagne"
                  surface="ivory"
                  :show-crest="false"
                  class="landing-card-float w-full max-w-[260px] rounded-xl bg-[#FBF8F1]/94 px-4 py-4 text-center text-[#29201C] shadow-[0_20px_50px_rgba(20,14,10,0.32)] backdrop-blur-sm transition duration-500 hover:-translate-y-1"
                >
                  <p
                    class="text-[9px] font-medium text-[#B18B5E]"
                    :class="kh ? '' : 'uppercase tracking-[0.2em]'"
                  >
                    {{ kh ? 'សិរីសួស្តី អាពាហ៍ពិពាហ៍' : 'WITH LOVE & BLESSINGS' }}
                  </p>
                  <h2 class="mt-1 font-display text-xl leading-tight text-[#29201C]">
                    {{ kh ? 'វ៉ាន់ហុង & ទៀង' : 'Vanhong & Teang' }}
                  </h2>
                  <p class="mt-1 flex items-center justify-center gap-1.5 text-[10px] text-[#6B5F59]">
                    <span>{{ kh ? '១៨ មេសា ២០២៧' : '18 April 2027' }}</span>
                    <span>·</span>
                    <MapPin :size="10" class="shrink-0 text-[#B18B5E]" />
                    <span>Phnom Penh</span>
                  </p>
                </KhmerFrame>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Strip -->
    <div class="kw-home-trust flex flex-col items-center gap-2 border-y border-[#E8DCCE]/80 bg-white/70 px-6 py-4 text-center text-[10px] text-[#6B5F59] backdrop-blur-sm sm:flex-row sm:gap-4 sm:px-8 sm:py-5">
      <span class="flex-1" :class="kh ? '' : 'tracking-[0.17em] uppercase'">
        {{ kh ? 'រចនាសម្រាប់ថ្ងៃដ៏មានន័យបំផុត' : 'DESIGNED FOR YOUR MOST MEANINGFUL DAY' }}
      </span>
      <span class="hidden h-px flex-1 bg-[#E8DCCE] sm:block" />
      <span class="flex-1 tracking-[0.17em] uppercase">KHMER · ENGLISH · YOUR STORY</span>
    </div>

    <!-- How It Works -->
    <section id="how" class="bg-[#F8F4EC]/55 px-6 py-20 text-center backdrop-blur-[1px]">
      <div class="kw-home-how-head">
        <p
          class="text-[11px] font-semibold text-[#B18B5E]"
          :class="kh ? '' : 'uppercase tracking-[0.2em]'"
        >
          {{ kh ? 'របៀបប្រើប្រាស់' : 'A SIMPLE WAY TO BEGIN' }}
        </p>
        <h2
          class="mx-auto mt-3 max-w-2xl font-display text-3xl text-[#29201C] md:text-4xl"
          :class="kh ? 'leading-[1.45]' : ''"
        >
          {{ kh ? 'ព័ត៌មានសំខាន់ៗសម្រាប់ភ្ញៀវនៅក្នុងកន្លែងតែមួយ។' : 'Everything your guests need, in one lovely place.' }}
        </h2>
      </div>
      <div class="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
        <article
          v-for="(icon, i) in [Heart, CalendarDays, QrCode]"
          :key="i"
          class="kw-home-step rounded-2xl border border-white/80 bg-white/86 px-6 py-8 shadow-sm backdrop-blur-md"
        >
          <div class="mx-auto grid size-14 place-items-center rounded-full border border-[#E8DCCE] bg-[#F8F4EC] text-[#B18B5E]">
            <component :is="icon" />
          </div>
          <h3 class="mt-5 font-display text-xl text-[#29201C]">
            {{
              kh
                ? ['ជ្រើសរើសរចនាបថរបស់អ្នក', 'ចែករំលែកព័ត៌មានគ្រប់យ៉ាង', 'ទទួលការឆ្លើយតបយ៉ាងងាយ'][i]
                : ['Choose a look that feels like you', 'Share every thoughtful detail', 'Gather guest responses'][i]
            }}
          </h3>
          <p class="mt-3 text-sm text-[#6B5F59]" :class="kh ? 'leading-[1.8]' : 'leading-6'">
            {{
              kh
                ? 'ធ្វើឱ្យថ្ងៃដ៏ពិសេសរបស់អ្នកមានភាពងាយស្រួល និងមានន័យ។'
                : 'A considered experience for your celebration, from the first detail to the final RSVP.'
            }}
          </p>
        </article>
      </div>
    </section>

    <!-- Templates Showcase -->
    <section id="templates" class="bg-[#EEE6DA]/65 px-6 py-20 backdrop-blur-xs md:px-10">
      <div class="mx-auto max-w-7xl">
        <div class="kw-home-tpl-head">
          <p
            class="text-[11px] font-semibold text-[#B18B5E]"
            :class="kh ? '' : 'uppercase tracking-[0.2em]'"
          >
            {{ kh ? 'ជ្រើសរើសរចនាបថ' : 'A FIRST LOOK' }}
          </p>
          <div class="mb-9 flex flex-wrap items-end justify-between gap-4">
            <h2 class="mt-2 font-display text-3xl text-[#29201C] md:text-4xl">
              {{ kh ? 'រចនាបថដែលត្រូវនឹងអ្នក' : 'Find the style that feels like you.' }}
            </h2>
            <RouterLink to="/templates" class="text-sm font-medium text-[#B18B5E] hover:underline">
              {{ kh ? 'មើលគ្រប់ម៉ូដ →' : 'View all templates →' }}
            </RouterLink>
          </div>
        </div>
        <div class="grid gap-6 md:grid-cols-3">
          <div v-for="template in templates" :key="template.key" class="kw-home-tpl-card">
            <TemplateCard :template="template" />
          </div>
        </div>
      </div>
    </section>

    <!-- Bilingual Spotlight -->
    <section id="features" class="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
      <div class="kw-home-lang-copy rounded-3xl border border-white/75 bg-white/78 p-7 shadow-xs backdrop-blur-md sm:p-9">
        <p
          class="text-[11px] font-semibold text-[#B18B5E]"
          :class="kh ? '' : 'uppercase tracking-[0.2em]'"
        >
          {{ kh ? 'គ្រប់ភាសា គ្រប់ឧបករណ៍' : 'MADE FOR YOUR COMMUNITY' }}
        </p>
        <h2
          class="mt-3 font-display text-3xl text-[#29201C] md:text-4xl"
          :class="kh ? 'leading-[1.45]' : ''"
        >
          {{ kh ? 'ភាសាខ្មែរ និងអង់គ្លេស រួមគ្នាយ៉ាងស្រស់ស្អាត។' : 'Khmer and English, beautifully together.' }}
        </h2>
        <p
          class="mt-4 max-w-xl text-sm text-[#6B5F59]"
          :class="kh ? 'leading-[1.85]' : 'leading-7'"
        >
          {{
            kh
              ? 'ធៀបការរបស់អ្នកបង្ហាញបានយ៉ាងច្បាស់លើទូរស័ព្ទ និងកុំព្យូទ័រ ជាមួយពុម្ពអក្សរប្រណីត។'
              : 'Thoughtful typography and responsive layouts make every invitation easy to read for elders and friends alike.'
          }}
        </p>
      </div>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="kw-home-lang-card grid min-h-48 place-items-center rounded-2xl border border-[#E8DCCE] bg-white/90 p-6 text-center font-khmer text-2xl text-[#802D32] shadow-sm backdrop-blur-sm">
          <div>
            សិរីមង្គល
            <small class="mt-2 block font-sans text-xs text-[#6B5F59]">Noto Serif Khmer</small>
          </div>
        </div>
        <div class="kw-home-lang-card grid min-h-48 place-items-center rounded-2xl bg-[#29201C]/95 p-6 text-center font-display text-3xl text-[#F8F4EC] shadow-sm">
          <div>
            With love
            <small class="mt-2 block font-sans text-xs text-[#B18B5E]">Made in Cambodia</small>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial with Ceremony Stage Background -->
    <section class="relative overflow-hidden border-y border-[#E8DCCE] px-6 py-20 text-center">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        :style="{ backgroundImage: `url(${weddingCeremonyImg})` }"
      />
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#F8F4EC]/78" />
      <div class="kw-home-quote relative z-10 mx-auto max-w-2xl rounded-2xl border border-white/80 bg-white/80 p-8 shadow-sm backdrop-blur-md">
        <p class="text-[11px] font-semibold tracking-[0.2em] text-[#B18B5E]">KIND WORDS</p>
        <blockquote
          class="mt-5 font-display text-2xl text-[#29201C]"
          :class="kh ? 'leading-[1.7]' : 'leading-relaxed'"
        >
          “{{
            kh
              ? 'ធៀបការរបស់យើងមានភាពស្រស់ស្អាត និងងាយស្រួលចែករំលែកជាមួយគ្រួសារ។'
              : 'Our invitation felt personal, elegant, and so easy to share with everyone we love.'
          }}”
        </blockquote>
        <p class="mt-5 text-xs font-medium text-[#6B5F59]">
          {{ kh ? 'វ៉ាន់ហុង & ទៀង · ភ្នំពេញ' : 'Vanhong & Teang · Phnom Penh' }}
        </p>
      </div>
    </section>

    <!-- Starter Plan Preview -->
    <section class="bg-[#F8F4EC]/50 px-6 py-20 text-center">
      <div class="kw-home-plan-head">
        <p class="text-[11px] font-semibold tracking-[0.2em] text-[#B18B5E]">A LOVELY PLACE TO START</p>
        <h2 class="mt-3 font-display text-3xl text-[#29201C] md:text-4xl">
          {{ kh ? 'ជ្រើសរើសគម្រោងដែលសមនឹងអ្នក' : 'A plan for every celebration' }}
        </h2>
      </div>
      <div class="kw-home-plan-card mx-auto mt-9 max-w-sm rounded-2xl border border-[#E8DCCE] bg-white/92 p-8 text-left shadow-sm backdrop-blur-md">
        <p class="text-xs font-medium uppercase tracking-widest text-[#B18B5E]">
          {{ kh ? 'ចាប់ផ្តើម' : 'STARTER' }}
        </p>
        <h3 class="mt-3 font-display text-3xl text-[#29201C]">
          {{ kh ? 'ឥតគិតថ្លៃ' : 'Free to begin' }}
        </h3>
        <p class="mt-3 text-sm text-[#6B5F59]">
          {{ kh ? 'បង្កើតគម្រោងធៀបការរបស់អ្នក' : 'Explore the templates and shape your invitation.' }}
        </p>
        <RouterLink
          to="/register"
          class="mt-6 inline-flex w-full justify-center rounded-lg bg-[#29201C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3A2E29]"
        >
          {{ kh ? 'ចាប់ផ្តើម' : 'Get started' }}
        </RouterLink>
      </div>
    </section>

    <!-- FAQ -->
    <section class="bg-[#EEE6DA]/70 px-6 py-20 backdrop-blur-xs">
      <div class="kw-home-faq-box mx-auto max-w-2xl rounded-2xl border border-white/75 bg-white/80 p-7 shadow-xs backdrop-blur-md sm:p-10">
        <h2 class="text-center font-display text-3xl text-[#29201C]">
          {{ kh ? 'សំណួរដែលសួរញឹកញាប់' : 'Frequently asked questions' }}
        </h2>
        <article v-for="(faq, i) in faqs" :key="faq" class="mt-4 border-b border-[#D9CBBB] last:border-b-0">
          <button
            type="button"
            class="flex w-full items-center justify-between py-5 text-left text-sm font-medium text-[#29201C]"
            @click="openFaq = openFaq === i ? -1 : i"
          >
            <span>{{ faq }}</span>
            <span class="text-lg text-[#B18B5E]">{{ openFaq === i ? '−' : '+' }}</span>
          </button>
          <p v-if="openFaq === i" class="pb-5 text-sm leading-7 text-[#6B5F59]">
            {{
              kh
                ? 'បាទ/ចាស អ្នកអាចប្រើមុខងារនេះក្នុងបទពិសោធន៍ធៀបការឌីជីថលរបស់អ្នកបានយ៉ាងងាយស្រួល។'
                : 'Yes. The invitation experience is designed to support this seamlessly across mobile and desktop.'
            }}
          </p>
        </article>
      </div>
    </section>

    <!-- Closing CTA -->
    <section class="relative overflow-hidden px-6 py-24 text-center">
      <div class="kw-home-cta relative z-10 mx-auto max-w-2xl rounded-3xl border border-white/80 bg-white/82 px-7 py-12 shadow-md backdrop-blur-md">
        <Heart class="mx-auto text-[#B18B5E]" />
        <h2
          class="mx-auto mt-4 font-display text-3xl text-[#29201C] md:text-4xl"
          :class="kh ? 'leading-[1.45]' : ''"
        >
          {{ kh ? 'ធៀបការស្រស់ស្អាត ចែករំលែកបានយ៉ាងងាយស្រួល។' : 'Celebrate beautifully. Share effortlessly.' }}
        </h2>
        <p class="mt-4 text-sm text-[#6B5F59]">
          {{ kh ? 'ធៀបការមួយដ៏មានន័យ សម្រាប់អនុស្សាវរីយ៍មួយជីវិត។' : 'One thoughtful invitation. A lifetime of memories.' }}
        </p>
        <RouterLink
          to="/register"
          class="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#B18B5E]"
        >
          <span>{{ kh ? 'ចាប់ផ្តើមបង្កើត' : 'Start creating' }}</span>
          <ArrowRight :size="16" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>
