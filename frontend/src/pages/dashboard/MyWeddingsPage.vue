<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search } from 'lucide-vue-next'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import WeddingCard from '@/components/wedding/WeddingCard.vue'
import { useWeddingStore } from '@/stores/weddingStore'
import { useTemplateStore } from '@/stores/templateStore'
import { useLocale } from '@/composables/useLocale'
import type { TemplateKey } from '@/types/template'
import { createSlug } from '@/utils/slug'
import cambodianCoupleImg from '@/assets/cambodian-couple.jpg'

const router = useRouter()
const weddingStore = useWeddingStore()
const templateStore = useTemplateStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const search = ref('')
const statusFilter = ref<'all' | 'published' | 'draft'>('all')
const showCreate = ref(false)

const newGroom = ref('')
const newBride = ref('')
const newGroomKm = ref('')
const newBrideKm = ref('')
const newVenue = ref('Sofitel Phnom Penh Phokeethra')
const newDate = ref('2027-06-12')
const newTemplate = ref<TemplateKey>('luxury-champagne')

const filtered = computed(() =>
  weddingStore.weddings.filter((item) => {
    const matchesStatus = statusFilter.value === 'all' || item.status === statusFilter.value
    const q = search.value.trim().toLowerCase()
    const matchesQuery =
      !q ||
      item.coupleNames.join(' ').toLowerCase().includes(q) ||
      item.coupleNamesKm.join(' ').includes(q) ||
      item.slug.includes(q)
    return matchesStatus && matchesQuery
  }),
)

function createWedding(): void {
  const g = newGroom.value.trim() || 'Sokha'
  const b = newBride.value.trim() || 'Chenda'
  const gKm = newGroomKm.value.trim() || 'សុខា'
  const bKm = newBrideKm.value.trim() || 'ចិន្តា'
  const baseSlug = createSlug(`${g}-${b}`) || `wedding-${Date.now()}`
  const slug = weddingStore.findBySlug(baseSlug) ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug
  const id = `wed-${Date.now().toString().slice(-4)}`

  weddingStore.add({
    id,
    slug,
    templateKey: newTemplate.value,
    status: 'draft',
    locale: locale.value,
    coupleNames: [g, b],
    coupleNamesKm: [gKm, bKm],
    eventDate: `${newDate.value}T09:00:00+07:00`,
    venue: newVenue.value.trim() || 'Phnom Penh, Cambodia',
    venueKm: newVenue.value.trim() || 'ភ្នំពេញ ប្រទេសកម្ពុជា',
    guestCount: 0,
    rsvpCount: 0,
    coverImage: cambodianCoupleImg,
  })

  showCreate.value = false
  void router.push(`/dashboard/weddings/${id}/editor`)
}
</script>

<template>
  <DashboardLayout>
    <div class="space-y-7" :lang="locale">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl text-[#29201C]">
            {{ isKhmer ? 'ធៀបការរបស់ខ្ញុំ' : 'My Wedding Invitations' }}
          </h1>
          <p class="mt-1 text-sm text-[#6B5F59]">
            {{ isKhmer ? 'ជ្រើសរើសធៀបការដើម្បីកែប្រែព័ត៌មាន ឬបង្កើតថ្មី។' : 'Select an invitation to edit details or create a new wedding project.' }}
          </p>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#B18B5E]"
          @click="showCreate = !showCreate"
        >
          <Plus :size="16" />
          <span>{{ isKhmer ? 'បង្កើតធៀបការថ្មី' : 'Create Wedding' }}</span>
        </button>
      </div>

      <!-- Inline Create Wedding Card -->
      <form
        v-if="showCreate"
        class="grid gap-4 rounded-2xl border border-[#B18B5E]/40 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-3"
        @submit.prevent="createWedding"
      >
        <h2 class="font-display text-xl text-[#29201C] sm:col-span-2 lg:col-span-3">
          {{ isKhmer ? 'ព័ត៌មានដំបូងសម្រាប់ធៀបការថ្មី' : 'New Wedding Project' }}
        </h2>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ឈ្មោះកូនប្រុស (EN)' : 'Partner 1 (EN)' }}
          <input v-model="newGroom" placeholder="Sokha" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ឈ្មោះកូនស្រី (EN)' : 'Partner 2 (EN)' }}
          <input v-model="newBride" placeholder="Chenda" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ឈ្មោះកូនប្រុស (ខ្មែរ)' : 'Partner 1 (Khmer)' }}
          <input v-model="newGroomKm" placeholder="សុខា" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ឈ្មោះកូនស្រី (ខ្មែរ)' : 'Partner 2 (Khmer)' }}
          <input v-model="newBrideKm" placeholder="ចិន្តា" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'កាលបរិច្ឆេទ' : 'Wedding Date' }}
          <input v-model="newDate" type="date" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ម៉ូដធៀបការ' : 'Template Style' }}
          <select v-model="newTemplate" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] bg-white px-3 py-2.5 text-sm">
            <option v-for="tpl in templateStore.templates" :key="tpl.key" :value="tpl.key">
              {{ isKhmer ? tpl.nameKm : tpl.name }}
            </option>
          </select>
        </label>
        <div class="flex gap-3 sm:col-span-2 lg:col-span-3">
          <button type="submit" class="rounded-lg bg-[#29201C] px-5 py-2.5 text-sm font-medium text-white">
            {{ isKhmer ? 'បង្កើត និងកែប្រែ' : 'Create & Open Editor' }}
          </button>
          <button type="button" class="rounded-lg border border-[#E8DCCE] px-4 py-2.5 text-sm" @click="showCreate = false">
            {{ isKhmer ? 'បោះបង់' : 'Cancel' }}
          </button>
        </div>
      </form>

      <!-- Filters -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex gap-2">
          <button
            v-for="tab in [
              { id: 'all', en: 'All', km: 'ទាំងអស់' },
              { id: 'published', en: 'Published', km: 'បានបោះពុម្ព' },
              { id: 'draft', en: 'Draft', km: 'ព្រាងទុក' },
            ] as const"
            :key="tab.id"
            type="button"
            class="rounded-full border px-4 py-1.5 text-xs font-medium transition"
            :class="
              statusFilter === tab.id
                ? 'border-[#29201C] bg-[#29201C] text-white'
                : 'border-[#E8DCCE] bg-white text-[#6B5F59]'
            "
            @click="statusFilter = tab.id"
          >
            {{ isKhmer ? tab.km : tab.en }}
          </button>
        </div>

        <div class="relative w-full sm:w-64">
          <Search :size="15" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9B7771]" />
          <input
            v-model="search"
            :placeholder="isKhmer ? 'ស្វែងរកឈ្មោះ...' : 'Search weddings...'"
            class="w-full rounded-lg border border-[#E8DCCE] bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-[#B18B5E]"
          />
        </div>
      </div>

      <!-- Cards -->
      <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <WeddingCard
          v-for="wedding in filtered"
          :key="wedding.id"
          :wedding="wedding"
          :template="templateStore.find(wedding.templateKey)"
        />
      </div>
    </div>
  </DashboardLayout>
</template>
