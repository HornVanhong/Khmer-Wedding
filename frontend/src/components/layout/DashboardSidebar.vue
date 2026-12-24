<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  BookHeart,
  LayoutDashboard,
  LogOut,
  PencilLine,
  Settings,
  Users,
} from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/authStore'
import { useWeddingStore } from '@/stores/weddingStore'

const route = useRoute()
const router = useRouter()
const { locale } = useLocale()
const authStore = useAuthStore()
const weddingStore = useWeddingStore()

const firstWeddingId = computed(() => weddingStore.weddings[0]?.id ?? 'wed-001')

const links = computed(() => [
  { to: '/dashboard', icon: LayoutDashboard, en: 'Overview', km: 'ទិដ្ឋភាពទូទៅ', exact: true },
  { to: '/dashboard/weddings', icon: BookHeart, en: 'My weddings', km: 'ធៀបការរបស់ខ្ញុំ', exact: true },
  {
    to: `/dashboard/weddings/${firstWeddingId.value}/editor`,
    icon: PencilLine,
    en: 'Edit invitation',
    km: 'កែប្រែទិន្នន័យធៀប',
    exact: false,
  },
  { to: '/dashboard/guests', icon: Users, en: 'Guests & RSVP', km: 'បញ្ជីភ្ញៀវ', exact: false },
  { to: '/dashboard/settings', icon: Settings, en: 'Settings', km: 'ការកំណត់', exact: true },
])

function isActive(to: string, exact: boolean): boolean {
  if (exact) return route.path === to
  return route.path.startsWith(to) || (to.includes('/editor') && route.path.includes('/editor'))
}

function handleLogout(): void {
  authStore.logout()
  void router.push('/login')
}
</script>

<template>
  <aside
    class="flex w-full flex-col justify-between border-b border-[var(--color-sand)] bg-white/95 px-4 py-4 backdrop-blur-md lg:min-h-[calc(100vh-74px)] lg:w-64 lg:border-r lg:border-b-0"
  >
    <div>
      <div class="mb-4 hidden px-3 lg:block">
        <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B18B5E]">
          {{ locale === 'en' ? 'Workspace' : 'កន្លែងធ្វើការ' }}
        </p>
        <p class="mt-1 truncate text-xs font-medium text-[#29201C]">
          {{ authStore.user?.name ?? 'Demo Couple' }}
        </p>
        <p class="truncate text-[11px] text-[#6B5F59]">
          {{ authStore.user?.email }}
        </p>
      </div>

      <nav class="flex gap-2 overflow-x-auto lg:flex-col">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition"
          :class="
            isActive(link.to, link.exact)
              ? 'bg-[#29201C] font-medium text-white shadow-xs'
              : 'text-[#6B5F59] hover:bg-[#F8F4EC] hover:text-[#29201C]'
          "
        >
          <component :is="link.icon" :size="17" />
          <span>{{ locale === 'en' ? link.en : link.km }}</span>
        </RouterLink>
        <button
          type="button"
          class="flex shrink-0 items-center gap-2 rounded-lg border border-[#802D32]/25 px-3 py-2.5 text-sm text-[#802D32] lg:hidden"
          @click="handleLogout"
        >
          <LogOut :size="16" />
          <span>{{ locale === 'en' ? 'Sign out' : 'ចាកចេញ' }}</span>
        </button>
      </nav>
    </div>

    <div class="mt-4 hidden border-t border-[#E8DCCE] pt-4 lg:block">
      <button
        type="button"
        class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#802D32] transition hover:bg-[#802D32]/8"
        @click="handleLogout"
      >
        <LogOut :size="17" />
        <span>{{ locale === 'en' ? 'Sign out' : 'ចាកចេញ' }}</span>
      </button>
    </div>
  </aside>
</template>
