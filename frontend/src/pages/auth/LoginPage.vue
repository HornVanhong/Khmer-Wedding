<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, AlertCircle, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-vue-next'
import AuthShell from '@/pages/auth/AuthShell.vue'
import { Button } from '@/components/ui/button'
import Snackbar from '@/components/ui/Snackbar.vue'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const email = ref('')
const password = ref('')
const rememberMe = ref(true)

const DEMO_USER = {
  email: 'sophea.vicheka@example.com',
  password: 'DemoUser2027!',
}

function fillDemoUser(): void {
  email.value = DEMO_USER.email
  password.value = DEMO_USER.password
  touched.value = { email: true, password: true }
  status.value = 'idle'
}
const showPassword = ref(false)
const touched = ref({ email: false, password: false })
const status = ref<'idle' | 'error' | 'preview-success'>('idle')
const snackbarOpen = ref(false)
const snackbarMessage = computed(() => status.value === 'error' ? (isKhmer.value ? 'សូមពិនិត្យព័ត៌មានដែលបានបំពេញ។' : 'Please check the highlighted fields.') : (isKhmer.value ? 'ទម្រង់គំរូបានផ្ទៀងផ្ទាត់។' : 'Preview validation passed.'))

const emailError = computed(() => {
  if (!touched.value.email) return ''
  const value = email.value.trim()
  if (!value) {
    return isKhmer.value ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់អ្នក។' : 'Please enter your email address.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return isKhmer.value ? 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ។' : 'Enter a valid email address.'
  }
  return ''
})

const passwordError = computed(() => {
  if (!touched.value.password) return ''
  if (!password.value) {
    return isKhmer.value ? 'សូមបញ្ចូលពាក្យសម្ងាត់របស់អ្នក។' : 'Please enter your password.'
  }
  if (password.value.length < 6) {
    return isKhmer.value ? 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ។' : 'Password must be at least 6 characters.'
  }
  return ''
})

function submit(): void {
  touched.value.email = true
  touched.value.password = true
  if (emailError.value || passwordError.value) {
    status.value = 'error'
    snackbarOpen.value = true
    return
  }
  authStore.loginDemo(email.value)
  status.value = 'preview-success'
  void router.push('/dashboard')
}
</script>

<template>
  <AuthShell
    active-tab="login"
    :eyebrow="isKhmer ? 'សូមស្វាគមន៍ការត្រឡប់មកវិញ' : 'WELCOME BACK'"
    :title="isKhmer ? 'ចូលប្រើគណនីរបស់អ្នក' : 'Sign in to your workspace'"
    :description="
      isKhmer
        ? 'បន្តរៀបចំ និងកែសម្រួលធៀបការឌីជីថលដ៏មានន័យរបស់អ្នក។'
        : 'Continue shaping a wedding celebration that feels unmistakably yours.'
    "
  >
    <!-- Static Demo Test Account Helper -->
    <div class="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8DCCE] bg-[#F8F4EC]/75 px-4 py-3 text-xs">
      <div class="space-y-0.5">
        <p class="flex items-center gap-1.5 font-medium text-[#29201C]">
          <Sparkles :size="13" class="text-[#B18B5E]" />
          <span>{{ isKhmer ? 'គណនីសាកល្បង (Static UI)' : 'Demo test account' }}</span>
        </p>
        <p class="text-[11px] text-[#6B5F59]">
          {{ DEMO_USER.email }} · {{ DEMO_USER.password }}
        </p>
      </div>
      <button
        type="button"
        class="rounded-lg border border-[#B18B5E]/50 bg-white px-3 py-1.5 text-[11px] font-medium text-[#29201C] transition hover:border-[#B18B5E] hover:bg-[#F8F4EC]"
        @click="fillDemoUser"
      >
        {{ isKhmer ? 'បំពេញស្វ័យប្រវត្តិ' : 'Auto-fill' }}
      </button>
    </div>

    <form class="mt-6 space-y-5" novalidate @submit.prevent="submit">
      <!-- Email -->
      <div>
        <label for="login-email" class="block text-xs font-medium text-[#29201C]">
          {{ isKhmer ? 'អាសយដ្ឋានអ៊ីមែល' : 'Email address' }}
        </label>
        <div class="relative mt-2">
          <Mail
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="login-email"
            v-model="email"
            type="email"
            autocomplete="email"
            :placeholder="isKhmer ? 'name@example.com' : 'sophea@example.com'"
            :aria-invalid="Boolean(emailError)"
            class="w-full rounded-lg border bg-[#F8F4EC]/40 py-3 pr-4 pl-10 text-sm text-[#29201C] placeholder:text-[#9B7771]/70 outline-none transition focus:bg-white focus:ring-3"
            :class="
              emailError
                ? 'border-[#802D32] focus:border-[#802D32] focus:ring-[#802D32]/15'
                : 'border-[#E8DCCE] focus:border-[#B18B5E] focus:ring-[#B18B5E]/20'
            "
            @blur="touched.email = true"
          />
        </div>
        <p v-if="emailError" class="mt-1.5 text-xs text-[#802D32]">
          {{ emailError }}
        </p>
      </div>

      <!-- Password -->
      <div>
        <div class="flex items-center justify-between gap-2">
          <label for="login-password" class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ពាក្យសម្ងាត់' : 'Password' }}
          </label>
          <RouterLink
            to="/forgot-password"
            class="text-xs font-medium text-[#B18B5E] transition hover:text-[#802D32]"
          >
            {{ isKhmer ? 'ភ្លេចពាក្យសម្ងាត់?' : 'Forgot password?' }}
          </RouterLink>
        </div>
        <div class="relative mt-2">
          <Lock
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="login-password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="••••••••"
            :aria-invalid="Boolean(passwordError)"
            class="w-full rounded-lg border bg-[#F8F4EC]/40 py-3 pr-11 pl-10 text-sm text-[#29201C] placeholder:text-[#9B7771]/70 outline-none transition focus:bg-white focus:ring-3"
            :class="
              passwordError
                ? 'border-[#802D32] focus:border-[#802D32] focus:ring-[#802D32]/15'
                : 'border-[#E8DCCE] focus:border-[#B18B5E] focus:ring-[#B18B5E]/20'
            "
            @blur="touched.password = true"
          />
          <button
            type="button"
            class="absolute top-1/2 right-2.5 grid size-8 -translate-y-1/2 place-items-center rounded-md text-[#6B5F59] transition hover:bg-[#E8DCCE]/50 hover:text-[#29201C]"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
            @click="showPassword = !showPassword"
          >
            <EyeOff v-if="showPassword" :size="16" />
            <Eye v-else :size="16" />
          </button>
        </div>
        <p v-if="passwordError" class="mt-1.5 text-xs text-[#802D32]">
          {{ passwordError }}
        </p>
      </div>

      <!-- Remember Me -->
      <label class="flex cursor-pointer items-center gap-2.5 text-xs text-[#6B5F59]">
        <input
          v-model="rememberMe"
          type="checkbox"
          class="size-4 rounded border-[#E8DCCE] accent-[#29201C]"
        />
        <span>{{ isKhmer ? 'រក្សាទុកការចូលប្រើនៅលើឧបករណ៍នេះ' : 'Keep me signed in on this device' }}</span>
      </label>

      <!-- Submit -->
      <Button type="submit" size="lg" class="w-full rounded-lg">
        <span>{{ isKhmer ? 'ចូលប្រើគណនី' : 'Sign in' }}</span>
        <ArrowRight :size="16" />
      </Button>

      <!-- Static Demo / Validation Status -->
      <div
        v-if="status === 'error'"
        role="alert"
        class="flex items-start gap-2.5 rounded-lg border border-[#802D32]/25 bg-[#802D32]/[0.06] p-3.5 text-xs text-[#802D32]"
      >
        <AlertCircle :size="16" class="mt-0.5 shrink-0" />
        <span>
          {{
            isKhmer
              ? 'សូមពិនិត្យព័ត៌មានដែលបានបំពេញម្តងទៀត។'
              : 'Please fix the highlighted fields above before continuing.'
          }}
        </span>
      </div>

      <div
        v-else-if="status === 'preview-success'"
        role="status"
        class="rounded-lg border border-[#777C68]/30 bg-[#777C68]/[0.09] p-4 text-xs text-[#29201C]"
      >
        <p class="font-medium">
          {{ isKhmer ? 'កំពុងចូលទៅកាន់កន្លែងធ្វើការ...' : 'Signing in to your workspace...' }}
        </p>
      </div>

      <p class="pt-1 text-center text-xs text-[#6B5F59]">
        {{ isKhmer ? 'មិនទាន់មានគណនីមែនទេ?' : 'New to Khmer Wedding?' }}
        <RouterLink to="/register" class="ml-1 font-medium text-[#B18B5E] hover:underline">
          {{ isKhmer ? 'បង្កើតគណនីថ្មី' : 'Create an account' }}
        </RouterLink>
      </p>
    </form>
  </AuthShell>
  <Snackbar v-model:open="snackbarOpen" :message="snackbarMessage" :tone="status === 'error' ? 'error' : 'success'" />
</template>
