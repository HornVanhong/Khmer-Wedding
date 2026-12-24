<script setup lang="ts">
import { computed, ref } from 'vue'
import { RotateCcw } from 'lucide-vue-next'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import { useAuthStore } from '@/stores/authStore'
import { useWeddingStore } from '@/stores/weddingStore'
import { useLocale } from '@/composables/useLocale'

const authStore = useAuthStore()
const weddingStore = useWeddingStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const displayName = ref(authStore.user?.name ?? 'Sophea & Vicheka')
const savedMessage = ref('')

function saveProfile(): void {
  if (authStore.user) {
    authStore.loginDemo(authStore.user.email, displayName.value)
  }
  savedMessage.value = isKhmer.value ? 'បានរក្សាទុកក្នុងគំរូ!' : 'Saved locally!'
}

function resetAll(): void {
  weddingStore.resetDemoData()
  savedMessage.value = isKhmer.value ? 'ទិន្នន័យគំរូត្រូវបានកំណត់ឡើងវិញ!' : 'Demo wedding data reset to defaults!'
}
</script>

<template>
  <DashboardLayout>
    <div class="max-w-2xl space-y-6" :lang="locale">
      <h1 class="font-display text-3xl text-[#29201C]">
        {{ isKhmer ? 'ការកំណត់កន្លែងធ្វើការ' : 'Workspace Settings' }}
      </h1>

      <section class="space-y-4 rounded-2xl border border-[#E8DCCE] bg-white p-6">
        <h2 class="font-display text-xl text-[#29201C]">
          {{ isKhmer ? 'ព័ត៌មានគណនី (Demo)' : 'Profile Preferences' }}
        </h2>
        <label class="block text-xs font-medium">
          {{ isKhmer ? 'ឈ្មោះបង្ហាញ' : 'Display Name' }}
          <input v-model="displayName" class="mt-1.5 w-full rounded-lg border border-[#E8DCCE] px-3 py-2.5 text-sm" />
        </label>
        <div class="flex items-center justify-between pt-2">
          <span class="text-xs font-medium text-[#29201C]">{{ isKhmer ? 'ភាសាវេទិកា' : 'Platform Language' }}</span>
          <LanguageSwitcher />
        </div>
        <button
          type="button"
          class="rounded-lg bg-[#29201C] px-5 py-2.5 text-xs font-medium text-white"
          @click="saveProfile"
        >
          {{ isKhmer ? 'រក្សាទុក' : 'Save Changes' }}
        </button>
      </section>

      <section class="space-y-3 rounded-2xl border border-[#E8DCCE] bg-white p-6">
        <h2 class="font-display text-xl text-[#29201C]">
          {{ isKhmer ? 'ទិន្នន័យគំរូ (Static UI)' : 'Demo Data Management' }}
        </h2>
        <p class="text-xs text-[#6B5F59]">
          {{
            isKhmer
              ? 'ប្រសិនបើអ្នកបានកែប្រែទិន្នន័យធៀបការ ហើយចង់ត្រឡប់ទៅទិន្នន័យដើមវិញ សូមចុចខាងក្រោម។'
              : 'Restore all edited invitations, templates, and schedules back to their initial mock defaults.'
          }}
        </p>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-[#802D32]/40 px-4 py-2.5 text-xs font-medium text-[#802D32] hover:bg-[#802D32]/5"
          @click="resetAll"
        >
          <RotateCcw :size="14" />
          <span>{{ isKhmer ? 'កំណត់ទិន្នន័យគំរូឡើងវិញ' : 'Reset Demo Data' }}</span>
        </button>
      </section>

      <p v-if="savedMessage" role="status" class="text-xs font-medium text-[#777C68]">
        {{ savedMessage }}
      </p>
    </div>
  </DashboardLayout>
</template>
