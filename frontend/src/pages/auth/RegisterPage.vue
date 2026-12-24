<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, AlertCircle, Eye, EyeOff, Lock, Mail, User } from 'lucide-vue-next'
import AuthShell from '@/pages/auth/AuthShell.vue'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const touched = ref({ name: false, email: false, password: false, confirm: false })
const status = ref<'idle' | 'error' | 'preview-success'>('idle')

const nameError = computed(() => {
  if (!touched.value.name) return ''
  if (!fullName.value.trim()) {
    return isKhmer.value ? 'សូមបញ្ចូលឈ្មោះរបស់អ្នក ឬគូស្វាមីភរិយា។' : 'Please enter your name or couple name.'
  }
  return ''
})

const emailError = computed(() => {
  if (!touched.value.email) return ''
  const value = email.value.trim()
  if (!value) {
    return isKhmer.value ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែល។' : 'Please enter your email address.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return isKhmer.value ? 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ។' : 'Enter a valid email address.'
  }
  return ''
})

const passwordError = computed(() => {
  if (!touched.value.password) return ''
  if (password.value.length < 8) {
    return isKhmer.value
      ? 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៨ តួអក្សរ។'
      : 'Password must be at least 8 characters.'
  }
  return ''
})

const confirmError = computed(() => {
  if (!touched.value.confirm) return ''
  if (!confirmPassword.value) {
    return isKhmer.value ? 'សូមបញ្ជាក់ពាក្យសម្ងាត់ម្តងទៀត។' : 'Please confirm your password.'
  }
  if (confirmPassword.value !== password.value) {
    return isKhmer.value ? 'ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ។' : 'Passwords do not match.'
  }
  return ''
})

function submit(): void {
  touched.value = { name: true, email: true, password: true, confirm: true }
  if (nameError.value || emailError.value || passwordError.value || confirmError.value) {
    status.value = 'error'
    return
  }
  authStore.loginDemo(email.value, fullName.value)
  status.value = 'preview-success'
  void router.push('/dashboard')
}
</script>

<template>
  <AuthShell
    active-tab="register"
    :eyebrow="isKhmer ? 'ចាប់ផ្តើមរឿងរ៉ាវរបស់អ្នក' : 'BEGIN YOUR STORY'"
    :title="isKhmer ? 'បង្កើតគណនីថ្មី' : 'Create your account'"
    :description="
      isKhmer
        ? 'ចាប់ផ្តើមជាមួយម៉ូដធៀបការប្រណីត ហើយកែសម្រួលព័ត៌មានតាមចំណង់ចំណូលចិត្តរបស់អ្នក។'
        : 'Start with a curated template and customize every detail for your celebration.'
    "
  >
    <form class="mt-7 space-y-4.5" novalidate @submit.prevent="submit">
      <!-- Full / Couple Name -->
      <div>
        <label for="register-name" class="block text-xs font-medium text-[#29201C]">
          {{ isKhmer ? 'ឈ្មោះរបស់អ្នក ឬគូស្វាមីភរិយា' : 'Your name or couple name' }}
        </label>
        <div class="relative mt-1.5">
          <User
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="register-name"
            v-model="fullName"
            type="text"
            autocomplete="name"
            :placeholder="isKhmer ? 'សុភា & វិច្ឆិកា' : 'Sophea & Vicheka'"
            :aria-invalid="Boolean(nameError)"
            class="w-full rounded-lg border bg-[#F8F4EC]/40 py-3 pr-4 pl-10 text-sm text-[#29201C] placeholder:text-[#9B7771]/70 outline-none transition focus:bg-white focus:ring-3"
            :class="
              nameError
                ? 'border-[#802D32] focus:border-[#802D32] focus:ring-[#802D32]/15'
                : 'border-[#E8DCCE] focus:border-[#B18B5E] focus:ring-[#B18B5E]/20'
            "
            @blur="touched.name = true"
          />
        </div>
        <p v-if="nameError" class="mt-1.5 text-xs text-[#802D32]">
          {{ nameError }}
        </p>
      </div>

      <!-- Email -->
      <div>
        <label for="register-email" class="block text-xs font-medium text-[#29201C]">
          {{ isKhmer ? 'អាសយដ្ឋានអ៊ីមែល' : 'Email address' }}
        </label>
        <div class="relative mt-1.5">
          <Mail
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="register-email"
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="sophea@example.com"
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
        <label for="register-password" class="block text-xs font-medium text-[#29201C]">
          {{ isKhmer ? 'ពាក្យសម្ងាត់' : 'Password' }}
        </label>
        <div class="relative mt-1.5">
          <Lock
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="register-password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            minlength="8"
            autocomplete="new-password"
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
        <p v-else class="mt-1.5 text-[11px] text-[#6B5F59]">
          {{ isKhmer ? 'យ៉ាងតិច ៨ តួអក្សរ' : 'Minimum 8 characters' }}
        </p>
      </div>

      <!-- Confirm Password -->
      <div>
        <label for="register-confirm" class="block text-xs font-medium text-[#29201C]">
          {{ isKhmer ? 'បញ្ជាក់ពាក្យសម្ងាត់' : 'Confirm password' }}
        </label>
        <div class="relative mt-1.5">
          <Lock
            :size="16"
            class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B7771]"
          />
          <input
            id="register-confirm"
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            autocomplete="new-password"
            placeholder="••••••••"
            :aria-invalid="Boolean(confirmError)"
            class="w-full rounded-lg border bg-[#F8F4EC]/40 py-3 pr-11 pl-10 text-sm text-[#29201C] placeholder:text-[#9B7771]/70 outline-none transition focus:bg-white focus:ring-3"
            :class="
              confirmError
                ? 'border-[#802D32] focus:border-[#802D32] focus:ring-[#802D32]/15'
                : 'border-[#E8DCCE] focus:border-[#B18B5E] focus:ring-[#B18B5E]/20'
            "
            @blur="touched.confirm = true"
          />
          <button
            type="button"
            class="absolute top-1/2 right-2.5 grid size-8 -translate-y-1/2 place-items-center rounded-md text-[#6B5F59] transition hover:bg-[#E8DCCE]/50 hover:text-[#29201C]"
            :aria-label="showConfirmPassword ? 'Hide password confirmation' : 'Show password confirmation'"
            @click="showConfirmPassword = !showConfirmPassword"
          >
            <EyeOff v-if="showConfirmPassword" :size="16" />
            <Eye v-else :size="16" />
          </button>
        </div>
        <p v-if="confirmError" class="mt-1.5 text-xs text-[#802D32]">
          {{ confirmError }}
        </p>
      </div>

      <!-- Submit -->
      <Button type="submit" size="lg" class="w-full rounded-lg">
        <span>{{ isKhmer ? 'បង្កើតគណនី' : 'Create account' }}</span>
        <ArrowRight :size="16" />
      </Button>

      <!-- Feedback -->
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
              : 'Please complete all highlighted fields accurately.'
          }}
        </span>
      </div>

      <div
        v-else-if="status === 'preview-success'"
        role="status"
        class="rounded-lg border border-[#777C68]/30 bg-[#777C68]/[0.09] p-4 text-xs text-[#29201C]"
      >
        <div class="flex items-start gap-2.5">
          <CheckCircle2 :size="16" class="mt-0.5 shrink-0 text-[#777C68]" />
          <div class="space-y-2">
            <p class="font-medium">
              {{
                isKhmer
                  ? 'គណនីរួចរាល់សម្រាប់គំរូ Static UI'
                  : 'Account details validated (Static UI Preview)'
              }}
            </p>
            <p class="text-[#6B5F59]">
              {{
                isKhmer
                  ? 'នេះជាដំណាក់កាល Static UI — មិនទាន់រក្សាទុកគណនីពិតនៅលើម៉ាស៊ីនមេទេ។'
                  : 'Account persistence will be added in the backend phase. Feel free to explore templates next.'
              }}
            </p>
            <div class="flex flex-wrap gap-3 pt-1">
              <RouterLink to="/templates" class="font-medium text-[#B18B5E] underline underline-offset-4">
                {{ isKhmer ? 'ជ្រើសរើសម៉ូដធៀបការ' : 'Choose a template' }}
              </RouterLink>
              <RouterLink to="/w/sophea-vicheka" class="font-medium text-[#29201C] underline underline-offset-4">
                {{ isKhmer ? 'មើលធៀបការគំរូ' : 'View sample invitation' }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <p class="pt-1 text-center text-xs text-[#6B5F59]">
        {{ isKhmer ? 'មានគណនីរួចហើយមែនទេ?' : 'Already have an account?' }}
        <RouterLink to="/login" class="ml-1 font-medium text-[#B18B5E] hover:underline">
          {{ isKhmer ? 'ចូលប្រើ' : 'Sign in' }}
        </RouterLink>
      </p>
    </form>
  </AuthShell>
</template>
