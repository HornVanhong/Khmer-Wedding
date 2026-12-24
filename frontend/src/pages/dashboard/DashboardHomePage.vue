<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, PencilLine, Plus, Users } from 'lucide-vue-next'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import StatCard from '@/components/common/StatCard.vue'
import WeddingCard from '@/components/wedding/WeddingCard.vue'
import { useAuthStore } from '@/stores/authStore'
import { useWeddingStore } from '@/stores/weddingStore'
import { useGuestStore } from '@/stores/guestStore'
import { useTemplateStore } from '@/stores/templateStore'
import { useLocale } from '@/composables/useLocale'
import { formatWeddingDateTime } from '@/utils/dateTime'

const authStore = useAuthStore()
const weddingStore = useWeddingStore()
const guestStore = useGuestStore()
const templateStore = useTemplateStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const primaryWedding = computed(() => weddingStore.weddings[0])
const attendingCount = computed(() => guestStore.attending.length)
const pendingCount = computed(
  () => guestStore.guests.filter((g) => g.rsvpStatus === 'pending').length,
)
</script>

<template>
  <DashboardLayout>
    <div class="space-y-8" :lang="locale">
      <!-- Welcome Header -->
      <section
        class="flex flex-col justify-between gap-5 rounded-2xl border border-[#E8DCCE] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8"
      >
        <div>
          <p class="text-[11px] font-semibold text-[#B18B5E]">
            {{ isKhmer ? 'សូមស្វាគមន៍ការត្រឡប់មកវិញ' : 'COUPLE WORKSPACE' }}
          </p>
          <h1 class="mt-1.5 font-display text-3xl text-[#29201C]">
            {{ isKhmer ? `សួស្តី ${authStore.user?.name ?? ''}` : `Welcome, ${authStore.user?.name ?? 'Couple'}` }}
          </h1>
          <p class="mt-2 text-sm text-[#6B5F59]">
            {{
              isKhmer
                ? 'អ្នកអាចកែប្រែព័ត៌មានធៀបការ មើលគំរូផ្ទាល់ និងគ្រប់គ្រងបញ្ជីភ្ញៀវនៅទីនេះ។'
                : 'Edit your invitation details in real time, preview designs, and manage guest responses.'
            }}
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <RouterLink
            v-if="primaryWedding"
            :to="`/dashboard/weddings/${primaryWedding.id}/editor`"
            class="inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#B18B5E]"
          >
            <PencilLine :size="16" />
            <span>{{ isKhmer ? 'កែប្រែទិន្នន័យធៀប' : 'Edit Invitation' }}</span>
          </RouterLink>
          <RouterLink
            to="/dashboard/weddings"
            class="inline-flex items-center gap-2 rounded-lg border border-[#E8DCCE] bg-[#F8F4EC] px-4 py-3 text-sm font-medium text-[#29201C] transition hover:border-[#B18B5E]"
          >
            <Plus :size="16" />
            <span>{{ isKhmer ? 'បង្កើតធៀបថ្មី' : 'New Wedding' }}</span>
          </RouterLink>
        </div>
      </section>

      <!-- Stats Row -->
      <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          :label="isKhmer ? 'ធៀបការសរុប' : 'Wedding Invitations'"
          :value="weddingStore.weddings.length"
          :detail="isKhmer ? `${weddingStore.published.length} បានបោះពុម្ព` : `${weddingStore.published.length} published`"
        />
        <StatCard
          :label="isKhmer ? 'ភ្ញៀវក្នុងបញ្ជី' : 'Invited Guests'"
          :value="guestStore.guests.length"
          :detail="isKhmer ? 'ទិន្នន័យគំរូ' : 'Demo guest list'"
        />
        <StatCard
          :label="isKhmer ? 'ភ្ញៀវបញ្ជាក់ចូលរួម' : 'Confirmed Attending'"
          :value="attendingCount"
          :detail="isKhmer ? 'បានឆ្លើយតបយល់ព្រម' : 'RSVP accepted'"
        />
        <StatCard
          :label="isKhmer ? 'រង់ចាំការឆ្លើយតប' : 'Pending Responses'"
          :value="pendingCount"
          :detail="isKhmer ? 'មិនទាន់ឆ្លើយតប' : 'Awaiting reply'"
        />
      </section>

      <!-- My Weddings + Quick Activity -->
      <div class="grid gap-8 lg:grid-cols-12">
        <section class="space-y-4 lg:col-span-8">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-2xl text-[#29201C]">
              {{ isKhmer ? 'ធៀបការរបស់អ្នក' : 'Your Invitations' }}
            </h2>
            <RouterLink to="/dashboard/weddings" class="text-xs font-medium text-[#B18B5E] hover:underline">
              {{ isKhmer ? 'មើលទាំងអស់ →' : 'View all →' }}
            </RouterLink>
          </div>
          <div class="grid gap-5 md:grid-cols-2">
            <WeddingCard
              v-for="wedding in weddingStore.weddings"
              :key="wedding.id"
              :wedding="wedding"
              :template="templateStore.find(wedding.templateKey)"
            />
          </div>
        </section>

        <aside class="space-y-5 lg:col-span-4">
          <div class="rounded-2xl border border-[#E8DCCE] bg-white p-6">
            <h2 class="font-display text-xl text-[#29201C]">
              {{ isKhmer ? 'សកម្មភាពថ្មីៗ' : 'Recent Activity' }}
            </h2>
            <ul class="mt-4 space-y-3.5">
              <li
                v-for="act in weddingStore.activities.slice(0, 5)"
                :key="act.id"
                class="border-b border-[#E8DCCE]/60 pb-3 last:border-b-0 last:pb-0"
              >
                <p class="text-sm font-medium text-[#29201C]">
                  {{ isKhmer ? act.labelKm : act.label }}
                </p>
                <p class="mt-0.5 text-[11px] text-[#6B5F59]">
                  {{ formatWeddingDateTime(act.occurredAt, locale) }}
                </p>
              </li>
            </ul>
          </div>

          <div class="rounded-2xl border border-[#E8DCCE] bg-white p-6">
            <h3 class="font-display text-lg text-[#29201C]">
              {{ isKhmer ? 'ផ្លូវកាត់រហ័ស' : 'Quick Links' }}
            </h3>
            <div class="mt-4 space-y-2.5 text-xs">
              <RouterLink
                v-if="primaryWedding"
                :to="`/w/${primaryWedding.slug}`"
                class="flex items-center justify-between rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/50 px-4 py-3 font-medium text-[#29201C] transition hover:border-[#B18B5E]"
              >
                <span>{{ isKhmer ? 'បើកមើលធៀបការសាធារណៈ' : 'Open Public Invitation' }}</span>
                <ArrowUpRight :size="14" class="text-[#B18B5E]" />
              </RouterLink>
              <RouterLink
                to="/dashboard/guests"
                class="flex items-center justify-between rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/50 px-4 py-3 font-medium text-[#29201C] transition hover:border-[#B18B5E]"
              >
                <span>{{ isKhmer ? 'គ្រប់គ្រងបញ្ជីភ្ញៀវ' : 'Manage Guest List' }}</span>
                <Users :size="14" class="text-[#B18B5E]" />
              </RouterLink>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </DashboardLayout>
</template>
