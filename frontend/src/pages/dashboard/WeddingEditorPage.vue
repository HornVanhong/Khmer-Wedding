<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Heart,
  Monitor,
  Palette,
  Plus,
  ShieldCheck,
  Smartphone,
  Trash2,
  Users,
} from 'lucide-vue-next'
import { useWeddingStore } from '@/stores/weddingStore'
import { useTemplateStore } from '@/stores/templateStore'
import { useLocale } from '@/composables/useLocale'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import InvitationLuxury from '@/components/templates/InvitationLuxury.vue'
import InvitationKhmerClassic from '@/components/templates/InvitationKhmerClassic.vue'
import InvitationModern from '@/components/templates/InvitationModern.vue'
import type { KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'
import type { InvitationEvent, PublicWeddingInvitation } from '@/types/invitation'
import type { TemplateKey } from '@/types/template'
import { formatWeddingDate } from '@/utils/dateTime'

type EditorSection = 'couple' | 'venue' | 'story' | 'events' | 'theme' | 'rsvp'

const route = useRoute()
const weddingStore = useWeddingStore()
const templateStore = useTemplateStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const wedding = computed(() => weddingStore.findById(String(route.params.id)) ?? weddingStore.weddings[0])
const invitation = computed(() =>
  wedding.value ? weddingStore.getInvitationBySlug(wedding.value.slug) : undefined,
)

const activeSection = ref<EditorSection>('couple')
const previewDevice = ref<'desktop' | 'mobile'>('desktop')
const mobileTab = ref<'edit' | 'preview'>('edit')
const saveState = ref<'saved' | 'saving'>('saved')
const publishToast = ref(false)

let saveTimer: ReturnType<typeof setTimeout> | undefined

const sections: ReadonlyArray<{ id: EditorSection; icon: unknown; en: string; km: string }> = [
  { id: 'couple', icon: Heart, en: 'Couple Info', km: 'ព័ត៌មានគូស្វាមីភរិយា' },
  { id: 'venue', icon: CalendarDays, en: 'Date & Venue', km: 'ថ្ងៃខែ និងទីតាំង' },
  { id: 'story', icon: BookOpen, en: 'Love Story', km: 'រឿងរ៉ាវស្នេហា' },
  { id: 'events', icon: Clock, en: 'Wedding Schedule', km: 'កម្មវិធីមង្គលការ' },
  { id: 'theme', icon: Palette, en: 'Theme & Frame', km: 'ម៉ូដ និងស៊ុមខ្មែរ' },
  { id: 'rsvp', icon: Users, en: 'RSVP Settings', km: 'ការកំណត់ RSVP' },
]

const ceremonyPresets = [
  { title: 'Morning program', titleKm: 'កម្មវិធីពេលព្រឹក' },
  { title: 'Evening program', titleKm: 'កម្មវិធីពេលល្ងាច' },
  { title: 'Buddhist blessing ceremony', titleKm: 'ពិធីសូត្រមន្ត' },
  { title: 'Wedding procession', titleKm: 'ពិធីហែជំនូន' },
  { title: 'Hair-cutting ceremony', titleKm: 'ពិធីកាត់សក់' },
  { title: 'Wedding reception', titleKm: 'ពិធីជប់លៀង' },
] as const

const frameOptions: ReadonlyArray<{ id: KhmerFrameVariant; en: string; km: string }> = [
  { id: 'romduol-floral', en: 'Romduol Floral', km: 'ក្បាច់ផ្ការំដួល' },
  { id: 'angkor-royal', en: 'Angkor Royal', km: 'ក្បាច់អង្គរភ្ញីទេស' },
  { id: 'kbach-diamond', en: 'Lotus Diamond', km: 'ក្បាច់ត្របកឈូក' },
  { id: 'bayon-modern', en: 'Bayon Minimal', km: 'ក្បាច់ប្រាសាទទំនើប' },
]

const selectedFrame = computed<KhmerFrameVariant>({
  get: () => (wedding.value ? weddingStore.getFrameForSlug(wedding.value.slug) : 'romduol-floral'),
  set: (val) => {
    if (wedding.value) {
      weddingStore.setFrameForSlug(wedding.value.slug, val)
      markSaved()
    }
  },
})

function markSaved(): void {
  saveState.value = 'saving'
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveState.value = 'saved'
  }, 350)
}

function patchInvitation(patch: Partial<PublicWeddingInvitation>): void {
  if (!wedding.value) return
  weddingStore.updateInvitation(wedding.value.slug, patch)
  markSaved()
}

function updateCoupleEn(index: 0 | 1, value: string): void {
  if (!invitation.value) return
  const next: [string, string] = [invitation.value.couple[0], invitation.value.couple[1]]
  next[index] = value
  patchInvitation({ couple: next })
}

function updateCoupleKm(index: 0 | 1, value: string): void {
  if (!invitation.value) return
  const next: [string, string] = [invitation.value.coupleKm[0], invitation.value.coupleKm[1]]
  next[index] = value
  patchInvitation({ coupleKm: next })
}

const dateInputValue = computed({
  get: () => (invitation.value?.date ? invitation.value.date.slice(0, 16) : '2027-04-18T09:00'),
  set: (val: string) => {
    if (!val) return
    patchInvitation({ date: `${val}:00+07:00` })
  },
})

function updateEvent(index: number, patch: Partial<InvitationEvent>): void {
  if (!invitation.value) return
  const next = invitation.value.events.map((ev, i) => (i === index ? { ...ev, ...patch } : ev))
  patchInvitation({ events: next })
}

function addEvent(): void {
  if (!invitation.value) return
  const next: InvitationEvent[] = [
    ...invitation.value.events,
    {
      time: '11:00',
      title: 'Morning program',
      titleKm: 'កម្មវិធីពេលព្រឹក',
      description: 'Traditional ceremonies with family and guests',
      descriptionKm: 'ពិធីប្រពៃណីជាមួយក្រុមគ្រួសារ និងភ្ញៀវកិត្តិយស',
    },
  ]
  patchInvitation({ events: next })
}

function removeEvent(index: number): void {
  if (!invitation.value || invitation.value.events.length <= 1) return
  const next = invitation.value.events.filter((_, i) => i !== index)
  patchInvitation({ events: next })
}

function selectTemplate(key: TemplateKey): void {
  patchInvitation({ templateKey: key })
}

function publishWedding(): void {
  if (!wedding.value) return
  weddingStore.update(wedding.value.id, { status: 'published' })
  weddingStore.logActivity(
    wedding.value.id,
    `Updated & published ${wedding.value.coupleNames.join(' & ')}`,
    `បានកែប្រែ និងបោះពុម្ពធៀប ${wedding.value.coupleNamesKm.join(' & ')}`,
    'published',
  )
  publishToast.value = true
  setTimeout(() => {
    publishToast.value = false
  }, 3000)
}

const activeTemplateComponent = computed(() => {
  const key = invitation.value?.templateKey
  if (key === 'khmer-classic') return InvitationKhmerClassic
  if (key === 'modern-minimal') return InvitationModern
  return InvitationLuxury
})

watch(
  () => route.query.section,
  (sec) => {
    if (typeof sec === 'string' && sections.some((s) => s.id === sec)) {
      activeSection.value = sec as EditorSection
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="wedding && invitation" class="flex min-h-screen flex-col bg-[#F8F4EC]" :lang="locale">
    <!-- Top Editor Header Bar -->
    <header class="sticky top-0 z-40 border-b border-[#E8DCCE] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div class="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <RouterLink
            to="/dashboard"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCCE] bg-[#F8F4EC] px-3 py-2 text-xs font-medium text-[#29201C] transition hover:border-[#B18B5E]"
          >
            <ArrowLeft :size="14" />
            <span class="hidden sm:inline">{{ isKhmer ? 'ត្រឡប់' : 'Dashboard' }}</span>
          </RouterLink>

          <div>
            <div class="flex items-center gap-2">
              <h1 class="font-display text-lg text-[#29201C] sm:text-xl">
                {{ isKhmer ? invitation.coupleKm.join(' & ') : invitation.couple.join(' & ') }}
              </h1>
              <StatusBadge :status="wedding.status" />
            </div>
            <p class="text-[11px] text-[#6B5F59]">
              /w/{{ invitation.slug }} ·
              <span class="text-[#777C68]">
                {{
                  saveState === 'saving'
                    ? isKhmer
                      ? 'កំពុងរក្សាទុក...'
                      : 'Saving...'
                    : isKhmer
                      ? 'បានរក្សាទុកក្នុងគំរូ'
                      : 'Saved locally'
                }}
              </span>
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <!-- Device Toggle -->
          <div class="hidden rounded-lg border border-[#E8DCCE] bg-[#F8F4EC] p-0.5 md:inline-flex">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition"
              :class="previewDevice === 'desktop' ? 'bg-white text-[#29201C] shadow-xs' : 'text-[#6B5F59]'"
              @click="previewDevice = 'desktop'"
            >
              <Monitor :size="13" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition"
              :class="previewDevice === 'mobile' ? 'bg-white text-[#29201C] shadow-xs' : 'text-[#6B5F59]'"
              @click="previewDevice = 'mobile'"
            >
              <Smartphone :size="13" />
              <span>Mobile</span>
            </button>
          </div>

          <LanguageSwitcher />

          <RouterLink
            :to="`/w/${invitation.slug}`"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DCCE] bg-white px-3.5 py-2 text-xs font-medium text-[#29201C] transition hover:border-[#B18B5E]"
          >
            <span>{{ isKhmer ? 'មើលទំព័រពិត' : 'Live View' }}</span>
            <ArrowUpRight :size="13" />
          </RouterLink>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg bg-[#29201C] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#B18B5E]"
            @click="publishWedding"
          >
            <Check v-if="publishToast" :size="14" />
            <span>
              {{
                publishToast
                  ? isKhmer
                    ? 'បានបោះពុម្ព!'
                    : 'Published!'
                  : isKhmer
                    ? 'បោះពុម្ពធៀបការ'
                    : 'Publish'
              }}
            </span>
          </button>
        </div>
      </div>

      <!-- Mobile Edit / Preview Switcher -->
      <div class="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-[#E8DCCE] bg-[#F8F4EC] p-1 xl:hidden">
        <button
          type="button"
          class="rounded-md py-1.5 text-xs font-medium transition"
          :class="mobileTab === 'edit' ? 'bg-white text-[#29201C] shadow-xs' : 'text-[#6B5F59]'"
          @click="mobileTab = 'edit'"
        >
          {{ isKhmer ? 'កែប្រែទិន្នន័យ' : 'Edit Content' }}
        </button>
        <button
          type="button"
          class="rounded-md py-1.5 text-xs font-medium transition"
          :class="mobileTab === 'preview' ? 'bg-white text-[#29201C] shadow-xs' : 'text-[#6B5F59]'"
          @click="mobileTab = 'preview'"
        >
          {{ isKhmer ? 'មើលធៀបការផ្ទាល់' : 'Live Preview' }}
        </button>
      </div>
    </header>

    <!-- 3-Pane Studio Workspace -->
    <div class="mx-auto grid w-full max-w-[1600px] flex-1 xl:grid-cols-[230px_1fr_390px]">
      <!-- Left Section Navigation (Desktop) -->
      <aside class="hidden border-r border-[#E8DCCE] bg-white p-4 xl:block">
        <p class="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B18B5E]">
          {{ isKhmer ? 'ផ្នែកធៀបការ' : 'Invitation Sections' }}
        </p>
        <nav class="space-y-1.5">
          <button
            v-for="sec in sections"
            :key="sec.id"
            type="button"
            class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition"
            :class="
              activeSection === sec.id
                ? 'bg-[#29201C] text-white shadow-xs'
                : 'text-[#6B5F59] hover:bg-[#F8F4EC] hover:text-[#29201C]'
            "
            @click="activeSection = sec.id"
          >
            <component :is="sec.icon" :size="15" />
            <span>{{ isKhmer ? sec.km : sec.en }}</span>
          </button>
        </nav>
      </aside>

      <!-- Center Live Preview Stage -->
      <main
        class="overflow-y-auto bg-[#EFE8DC] p-3 sm:p-6"
        :class="mobileTab === 'preview' ? 'block' : 'hidden xl:block'"
      >
        <div
          class="mx-auto transition-all duration-300"
          :class="
            previewDevice === 'mobile'
              ? 'w-full max-w-[360px] overflow-hidden rounded-[34px] border-[8px] border-[#29201C] bg-[#29201C] shadow-2xl sm:rounded-[38px] sm:border-[10px]'
              : 'max-w-4xl overflow-hidden rounded-xl border border-[#D8CBB8] bg-white shadow-xl'
          "
        >
          <div
            class="@container overflow-x-hidden overflow-y-auto"
            :class="previewDevice === 'mobile' ? 'h-[620px] rounded-b-[26px]' : 'max-h-[760px]'"
            :lang="locale"
          >
            <component
              :is="activeTemplateComponent"
              :invitation="invitation"
              :frame-variant="selectedFrame"
            />

            <!-- Live Schedule Preview -->
            <section class="border-t border-[#E8DCCE] bg-white px-5 py-10 @xl:px-8">
              <p class="text-center text-[10px] font-semibold text-[#B18B5E]">
                {{ isKhmer ? 'កម្មវិធីមង្គលការ' : 'WEDDING SCHEDULE' }}
              </p>
              <p class="mt-1 text-center text-xs text-[#6B5F59]">
                {{ formatWeddingDate(invitation.date, locale) }}
              </p>
              <div class="mx-auto mt-6 max-w-xl space-y-3">
                <article
                  v-for="ev in invitation.events"
                  :key="ev.time + ev.title"
                  class="flex items-start gap-3 rounded-xl border border-[#E8DCCE] bg-[#F8F4EC]/50 p-4"
                >
                  <span class="rounded bg-[#29201C] px-2.5 py-1 text-xs font-medium text-white">
                    {{ ev.time }}
                  </span>
                  <div>
                    <h4 class="font-display text-base text-[#29201C]">
                      {{ isKhmer ? ev.titleKm : ev.title }}
                    </h4>
                    <p class="mt-1 text-xs text-[#6B5F59]">
                      {{ isKhmer ? ev.descriptionKm : ev.description }}
                    </p>
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>
      </main>

      <!-- Right Editable Form Controls -->
      <aside
        class="border-l border-[#E8DCCE] bg-white p-5 sm:p-6"
        :class="mobileTab === 'edit' ? 'block' : 'hidden xl:block'"
      >
        <!-- Mobile / Tablet Section Tabs -->
        <div class="mb-5 flex gap-1.5 overflow-x-auto pb-2 xl:hidden">
          <button
            v-for="sec in sections"
            :key="sec.id"
            type="button"
            class="shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium"
            :class="
              activeSection === sec.id
                ? 'border-[#29201C] bg-[#29201C] text-white'
                : 'border-[#E8DCCE] bg-[#F8F4EC] text-[#6B5F59]'
            "
            @click="activeSection = sec.id"
          >
            {{ isKhmer ? sec.km : sec.en }}
          </button>
        </div>

        <!-- 1. Couple Info -->
        <div v-if="activeSection === 'couple'" class="space-y-4">
          <h2 class="font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះគូស្វាមីភរិយា' : 'Couple Information' }}
          </h2>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទី ១ (English)' : 'Partner 1 (English)' }}
            <input
              :value="invitation.couple[0]"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="updateCoupleEn(0, ($event.target as HTMLInputElement).value)"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទី ២ (English)' : 'Partner 2 (English)' }}
            <input
              :value="invitation.couple[1]"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="updateCoupleEn(1, ($event.target as HTMLInputElement).value)"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទី ១ (ភាសាខ្មែរ)' : 'Partner 1 (Khmer)' }}
            <input
              :value="invitation.coupleKm[0]"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="updateCoupleKm(0, ($event.target as HTMLInputElement).value)"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទី ២ (ភាសាខ្មែរ)' : 'Partner 2 (Khmer)' }}
            <input
              :value="invitation.coupleKm[1]"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="updateCoupleKm(1, ($event.target as HTMLInputElement).value)"
            />
          </label>
        </div>

        <!-- 2. Date & Venue -->
        <div v-else-if="activeSection === 'venue'" class="space-y-4">
          <h2 class="font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'កាលបរិច្ឆេទ និងទីតាំង' : 'Date & Venue' }}
          </h2>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'កាលបរិច្ឆេទ និងម៉ោង' : 'Event Date & Time' }}
            <input
              v-model="dateInputValue"
              type="datetime-local"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទីតាំង (English)' : 'Venue Name (English)' }}
            <input
              :value="invitation.venue"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="patchInvitation({ venue: ($event.target as HTMLInputElement).value })"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះទីតាំង (ភាសាខ្មែរ)' : 'Venue Name (Khmer)' }}
            <input
              :value="invitation.venueKm"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="patchInvitation({ venueKm: ($event.target as HTMLInputElement).value })"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'អាសយដ្ឋានលម្អិត' : 'Street Address' }}
            <input
              :value="invitation.address"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="patchInvitation({ address: ($event.target as HTMLInputElement).value })"
            />
          </label>
        </div>

        <!-- 3. Love Story -->
        <div v-else-if="activeSection === 'story'" class="space-y-4">
          <h2 class="font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'រឿងរ៉ាវស្នេហា' : 'Couple Story' }}
          </h2>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'រឿងរ៉ាវជាភាសាខ្មែរ' : 'Story (Khmer)' }}
            <textarea
              :value="invitation.storyKm"
              rows="5"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 p-3.5 text-sm leading-relaxed outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="patchInvitation({ storyKm: ($event.target as HTMLTextAreaElement).value })"
            />
          </label>
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'រឿងរ៉ាវជាភាសាអង់គ្លេស' : 'Story (English)' }}
            <textarea
              :value="invitation.story"
              rows="5"
              class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 p-3.5 text-sm leading-relaxed outline-none focus:border-[#B18B5E] focus:bg-white"
              @input="patchInvitation({ story: ($event.target as HTMLTextAreaElement).value })"
            />
          </label>
        </div>

        <!-- 4. Ceremonies & Schedule -->
        <div v-else-if="activeSection === 'events'" class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-2xl text-[#29201C]">
              {{ isKhmer ? 'កម្មវិធីពិធី' : 'Ceremony Schedule' }}
            </h2>
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-lg bg-[#29201C] px-3 py-1.5 text-xs font-medium text-white"
              @click="addEvent"
            >
              <Plus :size="13" />
              <span>{{ isKhmer ? 'បន្ថែម' : 'Add' }}</span>
            </button>
          </div>

          <div
            v-for="(ev, idx) in invitation.events"
            :key="idx"
            class="space-y-2.5 rounded-xl border border-[#E8DCCE] bg-[#F8F4EC]/50 p-4"
          >
            <div class="flex items-center justify-between gap-2">
              <input
                :value="ev.time"
                placeholder="08:00"
                class="w-24 rounded-md border border-[#E8DCCE] bg-white px-2.5 py-1.5 text-xs font-medium"
                @input="updateEvent(idx, { time: ($event.target as HTMLInputElement).value })"
              />
              <button
                v-if="invitation.events.length > 1"
                type="button"
                aria-label="Remove ceremony"
                class="grid size-9 place-items-center rounded-md text-[#802D32] hover:bg-[#802D32]/10"
                @click="removeEvent(idx)"
              >
                <Trash2 :size="15" />
              </button>
            </div>
            <select
              :value="ceremonyPresets.find((preset) => preset.titleKm === ev.titleKm)?.titleKm ?? ''"
              class="w-full rounded-md border border-[#E8DCCE] bg-white px-3 py-2 text-xs"
              :aria-label="isKhmer ? 'ជ្រើសរើសកម្មវិធីមង្គលការ' : 'Choose a wedding schedule item'"
              @change="(() => { const preset = ceremonyPresets.find((item) => item.titleKm === ($event.target as HTMLSelectElement).value); if (preset) updateEvent(idx, { title: preset.title, titleKm: preset.titleKm }) })()"
            >
              <option value="">{{ isKhmer ? 'ជ្រើសរើស ឬបញ្ចូលចំណងជើងដោយខ្លួនឯង' : 'Choose a common item or enter a custom title' }}</option>
              <option v-for="preset in ceremonyPresets" :key="preset.titleKm" :value="preset.titleKm">
                {{ isKhmer ? preset.titleKm : preset.title }}
              </option>
            </select>
            <input
              :value="ev.titleKm"
              placeholder="ចំណងជើងកម្មវិធី (ខ្មែរ)"
              class="w-full rounded-md border border-[#E8DCCE] bg-white px-3 py-1.5 text-xs"
              @input="updateEvent(idx, { titleKm: ($event.target as HTMLInputElement).value })"
            />
            <input
              :value="ev.title"
              placeholder="Ceremony title (EN)"
              class="w-full rounded-md border border-[#E8DCCE] bg-white px-3 py-1.5 text-xs"
              @input="updateEvent(idx, { title: ($event.target as HTMLInputElement).value })"
            />
            <input
              :value="ev.descriptionKm"
              placeholder="ពិពណ៌នា (ខ្មែរ)"
              class="w-full rounded-md border border-[#E8DCCE] bg-white px-3 py-1.5 text-xs"
              @input="updateEvent(idx, { descriptionKm: ($event.target as HTMLInputElement).value })"
            />
            <input
              :value="ev.description"
              placeholder="Description (EN)"
              class="w-full rounded-md border border-[#E8DCCE] bg-white px-3 py-1.5 text-xs"
              @input="updateEvent(idx, { description: ($event.target as HTMLInputElement).value })"
            />
          </div>
        </div>

        <!-- 5. Theme & Khmer Frame -->
        <div v-else-if="activeSection === 'theme'" class="space-y-5">
          <h2 class="font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'ម៉ូដ និងស៊ុមក្បាច់ខ្មែរ' : 'Template & Khmer Frame' }}
          </h2>

          <div class="space-y-2">
            <p class="text-xs font-medium text-[#29201C]">
              {{ isKhmer ? 'រចនាបថធៀបការ' : 'Template Style' }}
            </p>
            <button
              v-for="tpl in templateStore.templates"
              :key="tpl.key"
              type="button"
              class="flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition"
              :class="
                invitation.templateKey === tpl.key
                  ? 'border-[#29201C] bg-[#F8F4EC]'
                  : 'border-[#E8DCCE] bg-white hover:border-[#B18B5E]'
              "
              @click="selectTemplate(tpl.key)"
            >
              <div>
                <p class="text-sm font-medium text-[#29201C]">
                  {{ isKhmer ? tpl.nameKm : tpl.name }}
                </p>
                <p class="text-[11px] text-[#6B5F59]">
                  {{ isKhmer ? tpl.descriptionKm : tpl.description }}
                </p>
              </div>
              <span class="size-4 shrink-0 rounded-full" :style="{ backgroundColor: tpl.accent }" />
            </button>
          </div>

          <div class="space-y-2 border-t border-[#E8DCCE] pt-4">
            <p class="text-xs font-medium text-[#29201C]">
              {{ isKhmer ? 'ស៊ុមក្បាច់ខ្មែរ' : 'Khmer Ornamental Frame' }}
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="frame in frameOptions"
                :key="frame.id"
                type="button"
                class="rounded-lg border px-3 py-2.5 text-left text-xs transition"
                :class="
                  selectedFrame === frame.id
                    ? 'border-[#B18B5E] bg-[#F8F4EC] font-medium text-[#29201C]'
                    : 'border-[#E8DCCE] bg-white text-[#6B5F59]'
                "
                @click="selectedFrame = frame.id"
              >
                {{ isKhmer ? frame.km : frame.en }}
              </button>
            </div>
          </div>

          <div class="space-y-2 border-t border-[#E8DCCE] pt-4">
            <label class="block text-xs font-medium text-[#29201C]">
              {{ isKhmer ? 'ចម្រៀងអាពាហ៍ពិពាហ៍ (YouTube URL)' : 'Wedding Song (YouTube URL)' }}
              <input
                :value="invitation.musicUrl ?? ''"
                type="url"
                placeholder="https://youtu.be/Mn_qLC7_ueA"
                class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-3 py-2 text-xs outline-none focus:border-[#B18B5E] focus:bg-white"
                @input="patchInvitation({ musicUrl: ($event.target as HTMLInputElement).value })"
              />
            </label>
          </div>
        </div>

        <!-- 6. RSVP Settings -->
        <div v-else class="space-y-4">
          <h2 class="font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'ការកំណត់ការឆ្លើយតប (RSVP)' : 'RSVP Mode' }}
          </h2>
          <div class="space-y-2.5">
            <button
              v-for="opt in [
                {
                  id: 'open',
                  en: 'Open RSVP',
                  km: 'បើកចំហសម្រាប់ភ្ញៀវទូទៅ',
                  descEn: 'Any visitor with the wedding link can respond.',
                  descKm: 'ភ្ញៀវដែលមានតំណភ្ជាប់អាចឆ្លើយតបបាន។',
                },
                {
                  id: 'invited-only',
                  en: 'Invited Guests Only',
                  km: 'សម្រាប់តែភ្ញៀវមានលេខកូដអញ្ជើញ',
                  descEn: 'Requires an invitation code to submit RSVP.',
                  descKm: 'ភ្ញៀវត្រូវបញ្ចូលលេខកូដអញ្ជើញដើម្បីឆ្លើយតប។',
                },
              ] as const"
              :key="opt.id"
              type="button"
              class="w-full rounded-xl border p-4 text-left transition"
              :class="
                invitation.rsvpMode === opt.id
                  ? 'border-[#29201C] bg-[#F8F4EC]'
                  : 'border-[#E8DCCE] bg-white'
              "
              @click="patchInvitation({ rsvpMode: opt.id })"
            >
              <div class="flex items-center gap-2 text-sm font-medium text-[#29201C]">
                <ShieldCheck :size="15" class="text-[#B18B5E]" />
                <span>{{ isKhmer ? opt.km : opt.en }}</span>
              </div>
              <p class="mt-1 text-xs text-[#6B5F59]">
                {{ isKhmer ? opt.descKm : opt.descEn }}
              </p>
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
