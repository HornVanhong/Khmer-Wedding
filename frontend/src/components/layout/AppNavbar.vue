<script setup lang="ts">
import { ref } from 'vue'
import { Heart, Menu, X } from 'lucide-vue-next'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import DropdownMenu from '@/components/ui/DropdownMenu.vue'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/authStore'

const open = ref(false)
const { locale } = useLocale()
const authStore = useAuthStore()
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[var(--color-sand)]/80 bg-[var(--color-ivory)]/82 backdrop-blur-md">
    <div class="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 md:px-8">
      <RouterLink
        to="/"
        class="flex items-center gap-2 font-medium text-[var(--color-espresso)] transition hover:opacity-85"
      >
        <span
          class="grid size-9 place-items-center rounded-full border border-[var(--color-champagne)] text-[var(--color-champagne)]"
        >
          <Heart :size="17" />
        </span>
        <span>
          ធៀបការ
          <small class="ml-1 text-[9px] tracking-[.2em] text-[var(--color-champagne)]">DIGITAL</small>
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-8 md:flex">
        <RouterLink to="/" class="text-sm text-stone-600 transition hover:text-[var(--color-espresso)]">
          {{ locale === 'en' ? 'Home' : 'ទំព័រដើម' }}
        </RouterLink>
        <RouterLink
          to="/templates"
          class="text-sm text-stone-600 transition hover:text-[var(--color-espresso)]"
        >
          {{ locale === 'en' ? 'Templates' : 'ម៉ូដធៀបការ' }}
        </RouterLink>
        <RouterLink
          to="/#features"
          class="text-sm text-stone-600 transition hover:text-[var(--color-espresso)]"
        >
          {{ locale === 'en' ? 'Why us' : 'អត្ថប្រយោជន៍' }}
        </RouterLink>
        <RouterLink
          to="/w/sophea-vicheka"
          class="text-sm text-stone-600 transition hover:text-[var(--color-espresso)]"
        >
          {{ locale === 'en' ? 'Sample Invite' : 'គំរូធៀបការ' }}
        </RouterLink>
        <RouterLink
          v-if="authStore.isAuthenticated"
          to="/dashboard"
          class="rounded-full border border-[#B18B5E]/50 bg-white px-3.5 py-1.5 text-xs font-medium text-[#29201C] transition hover:border-[#B18B5E]"
        >
          {{ locale === 'en' ? 'My Workspace' : 'កន្លែងធ្វើការ' }}
        </RouterLink>
        <DropdownMenu v-else :label="locale === 'en' ? 'Account' : 'គណនី'">
          <RouterLink
            to="/login"
            role="menuitem"
            class="block rounded-md px-3 py-2 text-sm hover:bg-[var(--color-ivory)]"
          >
            {{ locale === 'en' ? 'Sign in' : 'ចូលប្រើ' }}
          </RouterLink>
          <RouterLink
            to="/register"
            role="menuitem"
            class="block rounded-md px-3 py-2 text-sm hover:bg-[var(--color-ivory)]"
          >
            {{ locale === 'en' ? 'Create account' : 'បង្កើតគណនី' }}
          </RouterLink>
        </DropdownMenu>
      </nav>

      <div class="flex items-center gap-3">
        <LanguageSwitcher />
        <button
          class="grid size-10 place-items-center md:hidden"
          type="button"
          :aria-expanded="open"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <X v-if="open" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <nav
      v-if="open"
      class="flex flex-col gap-4 border-t border-[var(--color-sand)] bg-[var(--color-ivory)] px-6 py-5 md:hidden"
    >
      <RouterLink to="/" @click="open = false">
        {{ locale === 'en' ? 'Home' : 'ទំព័រដើម' }}
      </RouterLink>
      <RouterLink to="/templates" @click="open = false">
        {{ locale === 'en' ? 'Templates' : 'ម៉ូដធៀបការ' }}
      </RouterLink>
      <RouterLink to="/#features" @click="open = false">
        {{ locale === 'en' ? 'Why us' : 'អត្ថប្រយោជន៍' }}
      </RouterLink>
      <RouterLink to="/w/sophea-vicheka" @click="open = false">
        {{ locale === 'en' ? 'Sample Invite' : 'គំរូធៀបការ' }}
      </RouterLink>
      <RouterLink v-if="authStore.isAuthenticated" to="/dashboard" @click="open = false">
        {{ locale === 'en' ? 'My Workspace' : 'កន្លែងធ្វើការ' }}
      </RouterLink>
      <template v-else>
        <RouterLink to="/login" @click="open = false">
          {{ locale === 'en' ? 'Sign in' : 'ចូលប្រើ' }}
        </RouterLink>
        <RouterLink to="/register" @click="open = false">
          {{ locale === 'en' ? 'Create account' : 'បង្កើតគណនី' }}
        </RouterLink>
      </template>
    </nav>
  </header>
</template>
