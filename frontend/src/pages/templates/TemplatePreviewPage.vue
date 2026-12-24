<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Heart,
  Lock,
  MapPin,
  Monitor,
  Smartphone,
  Sparkles,
} from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import type { TemplateKey } from '@/types/template'
import { useTemplateStore } from '@/stores/templateStore'
import { useWeddingStore } from '@/stores/weddingStore'
import { sampleInvitations } from '@/data/mock/invitations'
import { useLocale } from '@/composables/useLocale'
import { formatWeddingDate } from '@/utils/dateTime'
import Tabs from '@/components/ui/Tabs.vue'
import InvitationLuxury from '@/components/templates/InvitationLuxury.vue'
import InvitationKhmerClassic from '@/components/templates/InvitationKhmerClassic.vue'
import InvitationModern from '@/components/templates/InvitationModern.vue'
import TemplateCard from '@/components/wedding/TemplateCard.vue'
import type { KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'

const route = useRoute()
const store = useTemplateStore()
const weddingStore = useWeddingStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const previewMode = ref<'desktop' | 'mobile'>('desktop')
const isMobileFrame = computed(() => previewMode.value === 'mobile')

const previewTabs = computed(() => [
  { value: 'desktop', label: isKhmer.value ? 'កុំព្យូទ័រ' : 'Desktop' },
  { value: 'mobile', label: isKhmer.value ? 'ទូរស័ព្ទ' : 'Mobile' },
])

const template = computed(() => store.find(String(route.params.slug) as TemplateKey))

const sampleSlug = computed(() => {
  if (template.value?.key === 'khmer-classic') return 'dara-sreypov'
  if (template.value?.key === 'modern-minimal') return 'mina-jonathan'
  return 'sophea-vicheka'
})

const invitation = computed(
  () =>
    weddingStore.getInvitationBySlug(sampleSlug.value) ??
    sampleInvitations[sampleSlug.value] ??
    sampleInvitations['sophea-vicheka'],
)

const activeTemplateComponent = computed(() => {
  if (template.value?.key === 'khmer-classic') return InvitationKhmerClassic
  if (template.value?.key === 'modern-minimal') return InvitationModern
  return InvitationLuxury
})

const frameOptions: ReadonlyArray<{ id: KhmerFrameVariant; en: string; km: string }> = [
  { id: 'romduol-floral', en: 'Romduol Floral', km: 'ក្បាច់ផ្ការំដួល' },
  { id: 'angkor-royal', en: 'Angkor Royal', km: 'ក្បាច់អង្គរភ្ញីទេស' },
  { id: 'kbach-diamond', en: 'Lotus Diamond', km: 'ក្បាច់ត្របកឈូក' },
  { id: 'bayon-modern', en: 'Bayon Minimal', km: 'ក្បាច់ប្រាសាទទំនើប' },
]

const selectedFrame = ref<KhmerFrameVariant>(
  template.value?.key === 'khmer-classic'
    ? 'angkor-royal'
    : template.value?.key === 'modern-minimal'
      ? 'bayon-modern'
      : 'romduol-floral',
)

watch(
  () => template.value?.key,
  (key) => {
    selectedFrame.value =
      key === 'khmer-classic'
        ? 'angkor-royal'
        : key === 'modern-minimal'
          ? 'bayon-modern'
          : 'romduol-floral'
  },
)

const isKhmerClassic = computed(() => template.value?.key === 'khmer-classic')
const isModern = computed(() => template.value?.key === 'modern-minimal')

const themePalette = computed(() => {
  if (isKhmerClassic.value) {
    return [
      { name: 'Khmer Red', hex: '#802D32' },
      { name: 'Antique Gold', hex: '#D2AE70' },
      { name: 'Ivory', hex: '#F8F4EC' },
    ]
  }
  if (isModern.value) {
    return [
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Espresso', hex: '#29201C' },
      { name: 'Sage', hex: '#777C68' },
    ]
  }
  return [
    { name: 'Ivory', hex: '#F8F4EC' },
    { name: 'Champagne', hex: '#B18B5E' },
    { name: 'Muted Rose', hex: '#9B7771' },
  ]
})

const includedSections = computed(() =>
  isKhmer.value
    ? [
        'ផ្ទាំងបើកជាមួយឈ្មោះគូស្វាមីភរិយា',
        'រឿងរ៉ាវស្នេហា និងសារគោរពអញ្ជើញ',
        'កម្មវិធីពិធី និងម៉ោងតាមប្រពៃណី',
        'ទីតាំង និងរូបភាពវិចិត្រសាល',
        'ទម្រង់បញ្ជាក់ការចូលរួម (RSVP)',
      ]
    : [
        'Hero cover & bilingual couple names',
        'Love story & formal family invitation',
        'Chronological ceremony schedule',
        'Venue details & photo gallery',
        'Interactive guest RSVP section',
      ],
)

const relatedTemplates = computed(() =>
  store.templates.filter((item) => item.key !== template.value?.key),
)

const demoAttendance = ref<'attending' | 'maybe' | 'declined'>('attending')
</script>

<template>
  <section v-if="template" class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
    <!-- Breadcrumb -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <RouterLink
        to="/templates"
        class="inline-flex items-center gap-2 text-sm text-[#6B5F59] transition hover:text-[#29201C]"
      >
        <ArrowLeft :size="15" />
        <span>{{ isKhmer ? 'ត្រឡប់ទៅម៉ូដធៀបការទាំងអស់' : 'Back to all templates' }}</span>
      </RouterLink>

      <span class="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCCE] bg-white px-3.5 py-1 text-xs text-[#6B5F59]">
        <Sparkles :size="13" class="text-[#B18B5E]" />
        <span>{{ isKhmer ? 'គំរូមើលផ្ទាល់' : 'Interactive Live Preview' }}</span>
      </span>
    </div>

    <!-- Main Split Layout -->
    <div class="mt-7 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <!-- Left: Realistic Device Preview Studio -->
      <div class="rounded-2xl border border-[#E8DCCE] bg-[#EFE8DC] p-3 sm:p-6 lg:col-span-8 lg:p-8">
        <!-- Studio Toolbar -->
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2 text-xs text-[#6B5F59]">
            <component :is="isMobileFrame ? Smartphone : Monitor" :size="15" class="text-[#B18B5E]" />
            <span>
              {{
                isMobileFrame
                  ? isKhmer
                    ? 'ទិដ្ឋភាពលើទូរស័ព្ទ (360px)'
                    : 'Mobile guest view (360px)'
                  : isKhmer
                    ? 'ទិដ្ឋភាពលើកុំព្យូទ័រ'
                    : 'Desktop guest view'
              }}
            </span>
          </div>

          <Tabs
            v-model="previewMode"
            :items="previewTabs"
            :accessible-label="isKhmer ? 'ទំហំមើលគំរូធៀបការ' : 'Invitation preview size'"
          />
        </div>

        <!-- Realistic Frame Container -->
        <div
          class="mx-auto transition-all duration-300"
          :class="
            isMobileFrame
              ? 'w-full max-w-[360px] overflow-hidden rounded-[34px] border-[8px] border-[#29201C] bg-[#29201C] shadow-[0_28px_70px_-16px_rgba(41,32,28,0.32)] sm:rounded-[40px] sm:border-[10px]'
              : 'w-full overflow-hidden rounded-xl border border-[#D8CBB8] bg-white shadow-[0_24px_60px_-16px_rgba(41,32,28,0.18)]'
          "
        >
          <!-- Mobile Top Notch Bar -->
          <div
            v-if="isMobileFrame"
            class="flex items-center justify-between bg-[#29201C] px-6 pt-2 pb-3 text-[10px] font-medium text-[#F8F4EC]/80"
          >
            <span>9:41</span>
            <span class="h-4 w-20 rounded-full bg-black/70" />
            <span>5G</span>
          </div>

          <!-- Desktop Browser Chrome -->
          <div
            v-else
            class="flex items-center justify-between gap-2 border-b border-[#E8DCCE] bg-[#FAF7F2] px-3 py-2.5 sm:px-4"
          >
            <div class="hidden items-center gap-1.5 sm:flex">
              <span class="size-2.5 rounded-full bg-[#D9B8B4]" />
              <span class="size-2.5 rounded-full bg-[#DFC5A0]" />
              <span class="size-2.5 rounded-full bg-[#B4BDA8]" />
            </div>
            <div class="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E8DCCE] bg-white px-2.5 py-1 text-[11px] text-[#6B5F59] sm:flex-initial">
              <Lock :size="11" class="shrink-0 text-[#777C68]" />
              <span class="truncate">khmerwedding.com/w/{{ invitation.slug }}</span>
            </div>
            <RouterLink
              :to="`/w/${sampleSlug}`"
              class="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#B18B5E] hover:underline"
            >
              <span>{{ isKhmer ? 'បើកពេញ' : 'Full' }}</span>
              <ArrowUpRight :size="12" />
            </RouterLink>
          </div>

          <!-- Scrollable Real Invitation Canvas -->
          <div
            class="@container overflow-x-hidden overflow-y-auto scroll-smooth"
            :class="[
              isMobileFrame ? 'h-[610px] rounded-b-[28px]' : 'h-[620px]',
              isKhmerClassic ? 'bg-[#802D32]' : isModern ? 'bg-white' : 'bg-[#F8F4EC]',
            ]"
            :lang="locale"
          >
            <!-- Real Selected Template Hero & Story -->
            <component
              :is="activeTemplateComponent"
              :invitation="invitation"
              :frame-variant="selectedFrame"
            />

            <!-- Real Countdown Preview Band -->
            <section
              class="px-5 py-12 text-center"
              :class="
                isKhmerClassic
                  ? 'border-y border-[#D2AE70]/25 bg-[#6E2328] text-[#F8F4EC]'
                  : isModern
                    ? 'border-y border-[#E8DCCE] bg-[#F8F4EC]/50 text-[#29201C]'
                    : 'border-y border-[#E8DCCE] bg-[#F1E8DD] text-[#29201C]'
              "
            >
              <p
                class="text-[10px] font-semibold"
                :class="[
                  isKhmer ? '' : 'uppercase tracking-[0.22em]',
                  isKhmerClassic ? 'text-[#E6C987]' : isModern ? 'text-[#777C68]' : 'text-[#B18B5E]',
                ]"
              >
                {{ isKhmer ? 'រាប់ថយក្រោយដល់ថ្ងៃពិសេស' : 'COUNTING DOWN TO OUR DAY' }}
              </p>

              <div class="mx-auto mt-5 grid max-w-md grid-cols-4 gap-2 sm:gap-3">
                <div
                  v-for="tile in [
                    { value: '114', en: 'Days', km: 'ថ្ងៃ' },
                    { value: '08', en: 'Hours', km: 'ម៉ោង' },
                    { value: '32', en: 'Mins', km: 'នាទី' },
                    { value: '45', en: 'Secs', km: 'វិនាទី' },
                  ]"
                  :key="tile.en"
                  class="rounded-lg border px-2 py-3"
                  :class="
                    isKhmerClassic
                      ? 'border-[#D2AE70]/40 bg-[#802D32]/80'
                      : 'border-[#E8DCCE] bg-white/85'
                  "
                >
                  <p class="font-display text-xl sm:text-2xl">{{ tile.value }}</p>
                  <p
                    class="mt-1 text-[10px]"
                    :class="isKhmerClassic ? 'text-[#F8F4EC]/75' : 'text-[#6B5F59]'"
                  >
                    {{ isKhmer ? tile.km : tile.en }}
                  </p>
                </div>
              </div>

              <p
                class="mt-4 inline-flex items-center gap-1.5 text-xs"
                :class="isKhmerClassic ? 'text-[#F7E8C6]/85' : 'text-[#6B5F59]'"
              >
                <CalendarDays :size="14" />
                <span>{{ formatWeddingDate(invitation.date, locale) }}</span>
              </p>
            </section>

            <!-- Real Schedule Preview Section -->
            <section
              class="px-5 py-12 @xl:px-8"
              :class="isKhmerClassic ? 'bg-[#802D32] text-[#F8F4EC]' : 'bg-white text-[#29201C]'"
            >
              <div class="mx-auto max-w-xl text-center">
                <p
                  class="text-[10px] font-semibold"
                  :class="[
                    isKhmer ? '' : 'uppercase tracking-[0.22em]',
                    isKhmerClassic ? 'text-[#E6C987]' : isModern ? 'text-[#777C68]' : 'text-[#B18B5E]',
                  ]"
                >
                  {{ isKhmer ? 'កម្មវិធីពិធីមង្គលការ' : 'WEDDING SCHEDULE' }}
                </p>
                <h3
                  class="mt-2 font-display text-2xl @xl:text-3xl"
                  :class="isKhmer ? 'leading-[1.5]' : ''"
                >
                  {{ isKhmer ? 'លំដាប់កម្មវិធីពេលព្រឹក និងពេលល្ងាច' : 'Ceremonies & Celebration' }}
                </h3>
              </div>

              <div class="mx-auto mt-7 max-w-xl space-y-3">
                <article
                  v-for="event in invitation.events"
                  :key="event.time"
                  class="flex items-start gap-4 rounded-xl border p-4"
                  :class="
                    isKhmerClassic
                      ? 'border-[#D2AE70]/35 bg-[#6E2328]/75'
                      : 'border-[#E8DCCE] bg-[#F8F4EC]/50'
                  "
                >
                  <div
                    class="inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium"
                    :class="
                      isKhmerClassic
                        ? 'bg-[#D2AE70]/20 text-[#F7E8C6]'
                        : isModern
                          ? 'bg-[#29201C] text-white'
                          : 'bg-[#B18B5E]/15 text-[#87663D]'
                    "
                  >
                    <Clock :size="12" />
                    <span>{{ event.time }}</span>
                  </div>
                  <div class="min-w-0">
                    <h4 class="font-display text-lg">
                      {{ isKhmer ? event.titleKm : event.title }}
                    </h4>
                    <p
                      class="mt-1 text-xs"
                      :class="[
                        isKhmer ? 'leading-[1.7]' : 'leading-relaxed',
                        isKhmerClassic ? 'text-[#F8F4EC]/80' : 'text-[#6B5F59]',
                      ]"
                    >
                      {{ isKhmer ? event.descriptionKm : event.description }}
                    </p>
                  </div>
                </article>
              </div>
            </section>

            <!-- Real Venue & Gallery Strip -->
            <section
              class="px-5 py-12 @xl:px-8"
              :class="
                isKhmerClassic
                  ? 'border-t border-[#D2AE70]/25 bg-[#6E2328] text-[#F8F4EC]'
                  : 'border-t border-[#E8DCCE] bg-[#F8F4EC] text-[#29201C]'
              "
            >
              <div class="mx-auto max-w-xl">
                <div
                  class="overflow-hidden rounded-xl border"
                  :class="isKhmerClassic ? 'border-[#D2AE70]/40 bg-[#802D32]' : 'border-[#E8DCCE] bg-white'"
                >
                  <div class="grid @xl:grid-cols-2">
                    <img
                      :src="invitation.gallery[0]"
                      alt="Wedding venue preview"
                      class="h-44 w-full object-cover @xl:h-full"
                    />
                    <div class="p-5">
                      <p
                        class="text-[10px] font-semibold"
                        :class="[
                          isKhmer ? '' : 'uppercase tracking-[0.2em]',
                          isKhmerClassic ? 'text-[#E6C987]' : 'text-[#B18B5E]',
                        ]"
                      >
                        {{ isKhmer ? 'ទីតាំងប្រារព្ធពិធី' : 'THE VENUE' }}
                      </p>
                      <h4 class="mt-2 font-display text-xl">
                        {{ isKhmer ? invitation.venueKm : invitation.venue }}
                      </h4>
                      <p
                        class="mt-2 flex items-start gap-1.5 text-xs"
                        :class="isKhmerClassic ? 'text-[#F8F4EC]/75' : 'text-[#6B5F59]'"
                      >
                        <MapPin :size="14" class="mt-0.5 shrink-0" />
                        <span>{{ invitation.address }}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Mini Photo Gallery -->
                <div class="mt-5 grid grid-cols-3 gap-2.5">
                  <img
                    v-for="(photo, index) in invitation.gallery"
                    :key="photo"
                    :src="photo"
                    :alt="`Sample wedding gallery ${index + 1}`"
                    class="h-24 w-full rounded-lg object-cover sm:h-28"
                  />
                </div>
              </div>
            </section>

            <!-- Real Interactive RSVP Preview Block -->
            <section
              class="px-5 py-12 @xl:px-8"
              :class="isKhmerClassic ? 'bg-[#802D32] text-[#F8F4EC]' : 'bg-white text-[#29201C]'"
            >
              <div
                class="mx-auto max-w-md rounded-2xl border p-6 text-center"
                :class="
                  isKhmerClassic
                    ? 'border-[#D2AE70]/40 bg-[#6E2328]'
                    : 'border-[#E8DCCE] bg-[#F8F4EC]/60'
                "
              >
                <Heart
                  :size="18"
                  class="mx-auto"
                  :class="isKhmerClassic ? 'text-[#E6C987]' : 'text-[#B18B5E]'"
                />
                <h4 class="mt-2 font-display text-2xl">
                  {{ isKhmer ? 'បញ្ជាក់ការចូលរួម (RSVP)' : 'Kindly Reply' }}
                </h4>
                <p
                  class="mt-1.5 text-xs"
                  :class="isKhmerClassic ? 'text-[#F8F4EC]/75' : 'text-[#6B5F59]'"
                >
                  {{
                    isKhmer
                      ? 'តើអ្នកនឹងអញ្ជើញចូលរួមជាមួយយើងដែរឬទេ?'
                      : 'Will you be celebrating with us?'
                  }}
                </p>

                <div class="mt-4 grid grid-cols-3 gap-2">
                  <button
                    v-for="choice in [
                      { id: 'attending', en: 'Attending', km: 'ចូលរួម' },
                      { id: 'maybe', en: 'Maybe', km: 'ប្រហែល' },
                      { id: 'declined', en: 'Unable', km: 'មិនអាច' },
                    ] as const"
                    :key="choice.id"
                    type="button"
                    class="rounded-lg border px-2 py-2 text-xs font-medium transition"
                    :class="
                      demoAttendance === choice.id
                        ? isKhmerClassic
                          ? 'border-[#E6C987] bg-[#E6C987] text-[#29201C]'
                          : 'border-[#29201C] bg-[#29201C] text-white'
                        : isKhmerClassic
                          ? 'border-[#D2AE70]/35 text-[#F8F4EC]'
                          : 'border-[#E8DCCE] bg-white text-[#29201C]'
                    "
                    @click="demoAttendance = choice.id"
                  >
                    {{ isKhmer ? choice.km : choice.en }}
                  </button>
                </div>

                <RouterLink
                  :to="`/w/${sampleSlug}`"
                  class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition"
                  :class="
                    isKhmerClassic
                      ? 'bg-[#F8F4EC] text-[#29201C] hover:bg-white'
                      : 'bg-[#29201C] text-white hover:bg-[#3A2E29]'
                  "
                >
                  <span>{{ isKhmer ? 'បើកមើលទំព័រធៀបការពេញលេញ' : 'Open Full Interactive Invitation' }}</span>
                  <ArrowUpRight :size="14" />
                </RouterLink>
              </div>
            </section>
          </div>
        </div>
      </div>

      <!-- Right: Template Specification & Actions -->
      <aside class="rounded-2xl border border-[#E8DCCE] bg-white p-6 shadow-[0_12px_35px_rgba(41,32,28,0.05)] sm:p-8 lg:col-span-4 lg:sticky lg:top-8">
        <span
          class="inline-block rounded-full border border-[#E8DCCE] bg-[#F8F4EC] px-3 py-1 text-[10px] font-semibold text-[#B18B5E]"
          :class="isKhmer ? '' : 'uppercase tracking-[0.2em]'"
        >
          {{ template.category.replace('-', ' ') }}
        </span>

        <h1
          class="mt-4 font-display text-2xl text-[#29201C] sm:text-[30px]"
          :class="isKhmer ? 'leading-[1.45]' : ''"
        >
          {{ isKhmer ? template.nameKm : template.name }}
        </h1>

        <p
          class="mt-3 text-sm text-[#6B5F59]"
          :class="isKhmer ? 'leading-[1.8]' : 'leading-7'"
        >
          {{ isKhmer ? template.descriptionKm : template.description }}
        </p>

        <!-- Color Palette Swatches -->
        <div class="mt-6 border-t border-[#E8DCCE] pt-5">
          <p class="text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ពណ៌សំខាន់ៗនៃម៉ូដនេះ' : 'Signature Palette' }}
          </p>
          <div class="mt-3 flex flex-wrap gap-3">
            <div
              v-for="swatch in themePalette"
              :key="swatch.hex"
              class="flex items-center gap-2 rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/50 px-2.5 py-1.5"
            >
              <span
                class="size-4 rounded-full border border-black/10"
                :style="{ backgroundColor: swatch.hex }"
              />
              <span class="text-[11px] text-[#29201C]">{{ swatch.name }}</span>
            </div>
          </div>
        </div>

        <!-- Khmer Frame Style Switcher -->
        <div class="mt-6 border-t border-[#E8DCCE] pt-5">
          <p class="text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ជ្រើសរើសស៊ុមក្បាច់ខ្មែរ' : 'Khmer Frame Style' }}
          </p>
          <div class="mt-3 grid grid-cols-2 gap-2">
            <button
              v-for="frame in frameOptions"
              :key="frame.id"
              type="button"
              class="rounded-lg border px-3 py-2 text-left text-xs transition"
              :class="
                selectedFrame === frame.id
                  ? 'border-[#B18B5E] bg-[#F8F4EC] font-medium text-[#29201C]'
                  : 'border-[#E8DCCE] bg-white text-[#6B5F59] hover:border-[#B18B5E]/60'
              "
              @click="selectedFrame = frame.id"
            >
              {{ isKhmer ? frame.km : frame.en }}
            </button>
          </div>
        </div>

        <!-- Included Sections -->
        <div class="mt-6 border-t border-[#E8DCCE] pt-5">
          <p class="text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ផ្នែកដែលមាននៅក្នុងធៀបការ' : 'Included Sections' }}
          </p>
          <ul class="mt-3 space-y-2 text-xs text-[#6B5F59]">
            <li v-for="section in includedSections" :key="section" class="flex items-center gap-2">
              <span class="grid size-4 shrink-0 place-items-center rounded-full bg-[#777C68]/15 text-[#777C68]">
                <Check :size="10" />
              </span>
              <span>{{ section }}</span>
            </li>
          </ul>
        </div>

        <!-- Primary Actions -->
        <div class="mt-7 space-y-3 border-t border-[#E8DCCE] pt-6">
          <RouterLink
            to="/register"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#29201C] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#3A2E29]"
          >
            <span>{{ isKhmer ? 'ប្រើប្រាស់ម៉ូដធៀបការនេះ' : 'Select This Template' }}</span>
            <ArrowUpRight :size="16" />
          </RouterLink>

          <RouterLink
            :to="`/w/${sampleSlug}`"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E8DCCE] bg-white px-5 py-3 text-sm font-medium text-[#29201C] transition hover:border-[#B18B5E] hover:bg-[#F8F4EC]"
          >
            <span>{{ isKhmer ? 'បើកមើលគំរូធៀបការផ្ទាល់' : 'Open Full-Screen Demo' }}</span>
          </RouterLink>
        </div>

        <p class="mt-4 text-[11px] leading-relaxed text-[#6B5F59]">
          {{
            isKhmer
              ? 'អ្នកអាចរំកិលមើលធៀបការនៅខាងឆ្វេង ឬប្ដូររវាងទិដ្ឋភាពកុំព្យូទ័រ និងទូរស័ព្ទបានភ្លាមៗ។'
              : 'Scroll inside the preview frame on the left and switch between Desktop, Mobile, EN, or ខ្មែរ.'
          }}
        </p>
      </aside>
    </div>

    <!-- Related Templates -->
    <div v-if="relatedTemplates.length" class="mt-16 border-t border-[#E8DCCE] pt-12">
      <div class="mb-7 flex items-end justify-between gap-4">
        <div>
          <p
            class="text-[10px] font-semibold text-[#B18B5E]"
            :class="isKhmer ? '' : 'uppercase tracking-[0.2em]'"
          >
            {{ isKhmer ? 'ម៉ូដផ្សេងទៀត' : 'EXPLORE MORE STYLES' }}
          </p>
          <h2 class="mt-2 font-display text-2xl text-[#29201C] sm:text-3xl">
            {{ isKhmer ? 'រចនាបថផ្សេងទៀតសម្រាប់ថ្ងៃពិសេស' : 'Related wedding templates' }}
          </h2>
        </div>
        <RouterLink to="/templates" class="text-xs font-medium text-[#B18B5E] hover:underline">
          {{ isKhmer ? 'មើលទាំងអស់ →' : 'View all →' }}
        </RouterLink>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <TemplateCard v-for="item in relatedTemplates" :key="item.key" :template="item" />
      </div>
    </div>
  </section>

  <!-- Not Found Fallback -->
  <section v-else class="mx-auto max-w-3xl px-6 py-24 text-center">
    <h1 class="font-display text-4xl text-[#29201C]">
      {{ isKhmer ? 'រកមិនឃើញម៉ូដធៀបការទេ' : 'Template not found' }}
    </h1>
    <p class="mt-3 text-sm text-[#6B5F59]">
      {{ isKhmer ? 'សូមជ្រើសរើសម៉ូដធៀបការផ្សេងទៀតពីបញ្ជី។' : 'The template you requested could not be found.' }}
    </p>
    <RouterLink
      to="/templates"
      class="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-5 py-3 text-sm text-white"
    >
      {{ isKhmer ? 'មើលម៉ូដធៀបការទាំងអស់' : 'Browse templates' }}
    </RouterLink>
  </section>
</template>
