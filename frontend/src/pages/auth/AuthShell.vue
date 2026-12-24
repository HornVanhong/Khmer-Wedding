<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Sparkles, Check } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import weddingCeremonyImg from '@/assets/wedding-ceremony.jpg'

const props = withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    description: string
    activeTab?: 'login' | 'register' | 'recovery'
  }>(),
  {
    activeTab: 'login',
  },
)

const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const highlights = computed(() =>
  isKhmer.value
    ? [
        'ម៉ូដធៀបការប្រណីត រចនាបថខ្មែរ និងទំនើប',
        'គាំទ្រភាសាខ្មែរ និងអង់គ្លេសយ៉ាងល្អឥតខ្ចោះ',
        'ងាយស្រួលចែករំលែកតាមតំណភ្ជាប់ និង QR Code',
      ]
    : [
        'Luxury, Khmer Traditional & Modern Minimalist templates',
        'Seamless Khmer and English bilingual experience',
        'Effortless guest sharing via link and QR code',
      ],
)
</script>

<template>
  <section class="mx-auto flex min-h-[calc(100vh-148px)] max-w-6xl items-center px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
    <div
      class="grid w-full overflow-hidden rounded-2xl border border-[#E8DCCE] bg-white shadow-[0_24px_60px_-16px_rgba(41,32,28,0.12)] lg:grid-cols-12"
    >
      <!-- Left Editorial Showcase Panel -->
      <aside
        class="relative hidden flex-col justify-between overflow-hidden bg-[#29201C] p-10 text-[#F8F4EC] lg:col-span-5 lg:flex"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
          :style="{ backgroundImage: `url(${weddingCeremonyImg})` }"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#29201C]/80 via-[#29201C]/75 to-[#29201C]/95"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-5 rounded-xl border border-[#B18B5E]/25"
        />

        <!-- Brand Mark -->
        <div class="relative z-10 flex items-center gap-3">
          <span
            class="grid size-9 place-items-center rounded-full border border-[#B18B5E]/60 bg-[#B18B5E]/10 text-[#B18B5E]"
          >
            <Heart :size="16" />
          </span>
          <div>
            <p class="text-sm font-medium tracking-wide text-[#F8F4EC]">
              {{ isKhmer ? 'ធៀបការ ឌីជីថល' : 'Khmer Wedding' }}
            </p>
            <p
              class="text-[10px] text-[#B18B5E]"
              :class="isKhmer ? 'leading-normal' : 'uppercase tracking-[0.22em]'"
            >
              {{ isKhmer ? 'វេទិកាធៀបការប្រណីត' : 'Digital Atelier' }}
            </p>
          </div>
        </div>

        <!-- Editorial Quote & Mini Invite Preview -->
        <div class="relative z-10 my-10 space-y-6">
          <div class="rounded-xl border border-[#B18B5E]/30 bg-[#F8F4EC]/[0.04] p-5 backdrop-blur-sm">
            <div class="flex items-center gap-2 text-[#B18B5E]">
              <Sparkles :size="14" />
              <span
                class="text-[11px]"
                :class="isKhmer ? '' : 'uppercase tracking-[0.18em]'"
              >
                {{ isKhmer ? 'គំរូធៀបការ' : 'Featured Invitation' }}
              </span>
            </div>
            <p
              class="mt-3 font-display text-2xl text-[#F8F4EC]"
              :class="isKhmer ? 'leading-[1.55]' : 'leading-snug'"
            >
              {{ isKhmer ? 'សុភា & វិច្ឆិកា' : 'Sophea & Vicheka' }}
            </p>
            <p class="mt-1.5 text-xs text-[#E8DCCE]/75">
              {{ isKhmer ? 'ថ្ងៃសៅរ៍ ទី១៨ ខែមេសា ឆ្នាំ២០២៧ · ភ្នំពេញ' : 'Saturday, 18 April 2027 · Phnom Penh' }}
            </p>
          </div>

          <h2
            class="font-display text-[30px] text-[#F8F4EC]"
            :class="isKhmer ? 'leading-[1.5]' : 'leading-[1.22]'"
          >
            {{
              isKhmer
                ? 'ការចាប់ផ្តើមដ៏ប្រណីត សម្រាប់ថ្ងៃមង្គលដ៏មានន័យបំផុត។'
                : 'A thoughtful beginning to a day you’ll remember forever.'
            }}
          </h2>

          <ul class="space-y-2.5 text-xs text-[#E8DCCE]/85">
            <li
              v-for="item in highlights"
              :key="item"
              class="flex items-start gap-2.5"
              :class="isKhmer ? 'leading-[1.7]' : 'leading-relaxed'"
            >
              <span class="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#B18B5E]/20 text-[#B18B5E]">
                <Check :size="11" />
              </span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <p class="relative z-10 text-xs text-[#E8DCCE]/55">
          {{ isKhmer ? 'រចនាឡើងដោយយកចិត្តទុកដាក់នៅកម្ពុជា។' : 'Crafted with care in Cambodia.' }}
        </p>
      </aside>

      <!-- Right Form Panel -->
      <div class="flex flex-col justify-center bg-white p-6 sm:p-10 lg:col-span-7 lg:p-12">
        <div class="mx-auto w-full max-w-md">
          <!-- Mobile Brand Header -->
          <div class="mb-6 flex items-center gap-2.5 lg:hidden">
            <span class="grid size-8 place-items-center rounded-full border border-[#B18B5E]/50 text-[#B18B5E]">
              <Heart :size="14" />
            </span>
            <span class="text-xs font-medium text-[#29201C]">
              {{ isKhmer ? 'ធៀបការ · Khmer Wedding' : 'Khmer Wedding Atelier' }}
            </span>
          </div>

          <!-- Auth Mode Switcher Tabs -->
          <div
            v-if="props.activeTab !== 'recovery'"
            class="mb-7 grid grid-cols-2 rounded-xl border border-[#E8DCCE] bg-[#F8F4EC] p-1"
          >
            <RouterLink
              to="/login"
              class="rounded-lg py-2 text-center text-xs font-medium transition"
              :class="
                props.activeTab === 'login'
                  ? 'bg-white text-[#29201C] shadow-xs'
                  : 'text-[#6B5F59] hover:text-[#29201C]'
              "
            >
              {{ isKhmer ? 'ចូលប្រើគណនី' : 'Sign in' }}
            </RouterLink>
            <RouterLink
              to="/register"
              class="rounded-lg py-2 text-center text-xs font-medium transition"
              :class="
                props.activeTab === 'register'
                  ? 'bg-white text-[#29201C] shadow-xs'
                  : 'text-[#6B5F59] hover:text-[#29201C]'
              "
            >
              {{ isKhmer ? 'បង្កើតគណនី' : 'Create account' }}
            </RouterLink>
          </div>

          <p
            class="text-[11px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? 'leading-normal' : 'uppercase tracking-[0.2em]'"
          >
            {{ props.eyebrow }}
          </p>

          <h1
            class="mt-2 font-display text-3xl text-[#29201C] sm:text-[34px]"
            :class="isKhmer ? 'leading-[1.5]' : 'leading-tight'"
          >
            {{ props.title }}
          </h1>

          <p
            class="mt-2.5 text-sm text-[#6B5F59]"
            :class="isKhmer ? 'leading-[1.75]' : 'leading-6'"
          >
            {{ props.description }}
          </p>

          <slot />
        </div>
      </div>
    </div>
  </section>
</template>
