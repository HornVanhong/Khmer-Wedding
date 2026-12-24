<script setup lang="ts">
import { computed, ref } from 'vue'
import { Download, Plus, Search } from 'lucide-vue-next'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { useGuestStore } from '@/stores/guestStore'
import { useLocale } from '@/composables/useLocale'
import type { RsvpStatus } from '@/types/guest'

const guestStore = useGuestStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const search = ref('')
const filterStatus = ref<'all' | RsvpStatus>('all')
const showAdd = ref(false)
const newName = ref('')
const newPhone = ref('')
const newParty = ref(1)
const newStatus = ref<RsvpStatus>('pending')

const filteredGuests = computed(() =>
  guestStore.guests.filter((g) => {
    const matchStatus = filterStatus.value === 'all' || g.rsvpStatus === filterStatus.value
    const q = search.value.trim().toLowerCase()
    const matchQuery = !q || g.name.toLowerCase().includes(q) || (g.phone ?? '').includes(q)
    return matchStatus && matchQuery
  }),
)

function addGuest(): void {
  if (!newName.value.trim()) return
  guestStore.add({
    id: `guest-${Date.now()}`,
    weddingId: 'wed-001',
    name: newName.value.trim(),
    phone: newPhone.value.trim() || undefined,
    rsvpStatus: newStatus.value,
    partySize: newParty.value,
  })
  newName.value = ''
  newPhone.value = ''
  newParty.value = 1
  showAdd.value = false
}

function exportCsv(): void {
  const rows = [
    ['Name', 'Phone', 'RSVP Status', 'Party Size'],
    ...filteredGuests.value.map((g) => [g.name, g.phone ?? '', g.rsvpStatus, String(g.partySize ?? 1)]),
  ]
  const csv = rows.map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'khmer-wedding-guests.csv'
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <DashboardLayout>
    <div class="space-y-6" :lang="locale">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl text-[#29201C]">
            {{ isKhmer ? 'បញ្ជីភ្ញៀវ និងការឆ្លើយតប' : 'Guests & RSVP' }}
          </h1>
          <p class="mt-1 text-sm text-[#6B5F59]">
            {{ isKhmer ? 'បន្ថែម ស្វែងរក និងតាមដានការចូលរួមរបស់ភ្ញៀវ។' : 'Track guest responses and export your list locally.' }}
          </p>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-[#E8DCCE] bg-white px-4 py-2.5 text-xs font-medium text-[#29201C] hover:border-[#B18B5E]"
            @click="exportCsv"
          >
            <Download :size="15" />
            <span>{{ isKhmer ? 'ទាញយក CSV' : 'Export CSV' }}</span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#B18B5E]"
            @click="showAdd = !showAdd"
          >
            <Plus :size="15" />
            <span>{{ isKhmer ? 'បន្ថែមភ្ញៀវ' : 'Add Guest' }}</span>
          </button>
        </div>
      </div>

      <form
        v-if="showAdd"
        class="grid gap-3 rounded-xl border border-[#E8DCCE] bg-white p-5 sm:grid-cols-4"
        @submit.prevent="addGuest"
      >
        <input
          v-model="newName"
          required
          :placeholder="isKhmer ? 'ឈ្មោះភ្ញៀវ' : 'Guest name'"
          class="rounded-lg border border-[#E8DCCE] px-3 py-2 text-sm"
        />
        <input
          v-model="newPhone"
          :placeholder="isKhmer ? 'លេខទូរស័ព្ទ' : 'Phone number'"
          class="rounded-lg border border-[#E8DCCE] px-3 py-2 text-sm"
        />
        <select v-model="newStatus" class="rounded-lg border border-[#E8DCCE] bg-white px-3 py-2 text-sm">
          <option value="pending">{{ isKhmer ? 'រង់ចាំ' : 'Pending' }}</option>
          <option value="attending">{{ isKhmer ? 'ចូលរួម' : 'Attending' }}</option>
          <option value="maybe">{{ isKhmer ? 'ប្រហែល' : 'Maybe' }}</option>
          <option value="not-attending">{{ isKhmer ? 'មិនចូលរួម' : 'Declined' }}</option>
        </select>
        <button type="submit" class="rounded-lg bg-[#29201C] px-4 py-2 text-xs font-medium text-white">
          {{ isKhmer ? 'រក្សាទុកភ្ញៀវ' : 'Save Guest' }}
        </button>
      </form>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="s in ['all', 'attending', 'pending', 'maybe', 'not-attending'] as const"
            :key="s"
            type="button"
            class="rounded-full border px-3.5 py-1 text-xs capitalize transition"
            :class="filterStatus === s ? 'border-[#29201C] bg-[#29201C] text-white' : 'border-[#E8DCCE] bg-white text-[#6B5F59]'"
            @click="filterStatus = s"
          >
            {{ s }}
          </button>
        </div>

        <div class="relative w-full sm:w-64">
          <Search :size="15" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9B7771]" />
          <input
            v-model="search"
            :placeholder="isKhmer ? 'ស្វែងរកភ្ញៀវ...' : 'Search guests...'"
            class="w-full rounded-lg border border-[#E8DCCE] bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-[#B18B5E]"
          />
        </div>
      </div>

      <!-- Mobile Stacked Guest Cards -->
      <div class="space-y-3 sm:hidden">
        <article
          v-for="guest in filteredGuests"
          :key="guest.id"
          class="rounded-xl border border-[#E8DCCE] bg-white p-4 shadow-xs"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="font-medium text-[#29201C]">{{ guest.name }}</p>
              <p class="mt-0.5 text-xs text-[#6B5F59]">{{ guest.phone ?? '—' }}</p>
            </div>
            <span class="rounded-full bg-[#F8F4EC] px-2.5 py-1 text-[11px] text-[#6B5F59]">
              {{ isKhmer ? `ចំនួន ${guest.partySize ?? 1}` : `Party: ${guest.partySize ?? 1}` }}
            </span>
          </div>
          <div class="mt-3 flex items-center justify-between border-t border-[#E8DCCE]/60 pt-3">
            <span class="text-xs text-[#6B5F59]">{{ isKhmer ? 'ស្ថានភាព' : 'Status' }}</span>
            <select
              :value="guest.rsvpStatus"
              class="min-h-9 rounded-md border border-[#E8DCCE] bg-white px-2.5 py-1 text-xs capitalize"
              @change="guestStore.update(guest.id, { rsvpStatus: ($event.target as HTMLSelectElement).value as RsvpStatus })"
            >
              <option value="attending">attending</option>
              <option value="pending">pending</option>
              <option value="maybe">maybe</option>
              <option value="not-attending">not-attending</option>
            </select>
          </div>
        </article>
      </div>

      <!-- Desktop & Tablet Table -->
      <div class="hidden overflow-hidden rounded-xl border border-[#E8DCCE] bg-white sm:block">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-[#E8DCCE] bg-[#F8F4EC]/70 text-xs text-[#6B5F59]">
            <tr>
              <th class="px-5 py-3.5">{{ isKhmer ? 'ឈ្មោះ' : 'Name' }}</th>
              <th class="px-5 py-3.5">{{ isKhmer ? 'លេខទូរស័ព្ទ' : 'Phone' }}</th>
              <th class="px-5 py-3.5">{{ isKhmer ? 'ស្ថានភាព RSVP' : 'RSVP Status' }}</th>
              <th class="px-5 py-3.5">{{ isKhmer ? 'ចំនួន' : 'Party' }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#E8DCCE]/60">
            <tr v-for="guest in filteredGuests" :key="guest.id" class="hover:bg-[#F8F4EC]/40">
              <td class="px-5 py-3.5 font-medium text-[#29201C]">{{ guest.name }}</td>
              <td class="px-5 py-3.5 text-xs text-[#6B5F59]">{{ guest.phone ?? '—' }}</td>
              <td class="px-5 py-3.5">
                <select
                  :value="guest.rsvpStatus"
                  class="rounded-md border border-[#E8DCCE] bg-white px-2.5 py-1 text-xs capitalize"
                  @change="guestStore.update(guest.id, { rsvpStatus: ($event.target as HTMLSelectElement).value as RsvpStatus })"
                >
                  <option value="attending">attending</option>
                  <option value="pending">pending</option>
                  <option value="maybe">maybe</option>
                  <option value="not-attending">not-attending</option>
                </select>
              </td>
              <td class="px-5 py-3.5 text-xs text-[#6B5F59]">{{ guest.partySize ?? 1 }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </DashboardLayout>
</template>
