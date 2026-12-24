<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import AuthShell from '@/pages/auth/AuthShell.vue'
import { Button } from '@/components/ui/button'
import TextField from '@/components/ui/TextField.vue'
import { useLocale } from '@/composables/useLocale'

const { locale } = useLocale()
const isKhmer = computed(() => locale.value === 'km')

const email = ref('')
const touched = ref(false)
const sent = ref(false)

const emailError = computed(() => {
  if (!touched.value) return ''
  const value = email.value.trim()
  if (!value) {
    return isKhmer.value ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែល។' : 'Please enter your email address.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return isKhmer.value ? 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ។' : 'Enter a valid email address.'
  }
  return ''
})

function submit(): void {
  touched.value = true
  if (emailError.value) return
  sent.value = true
}

function reset(): void {
  sent.value = false
  touched.value = false
  email.value = ''
}
</script>

<template>
  <AuthShell
    active-tab="recovery"
    :eyebrow="isKhmer ? 'ជំនួយគណនី' : 'ACCOUNT RECOVERY'"
    :title="isKhmer ? 'កំណត់ពាក្យសម្ងាត់ឡើងវិញ' : 'Reset your password'"
    :description="
      isKhmer
        ? 'បញ្ចូលអាសយដ្ឋានអ៊ីមែលដែលអ្នកបានចុះឈ្មោះ ដើម្បីទទួលការណែនាំកំណត់ពាក្យសម្ងាត់ឡើងវិញ។'
        : 'Enter the email address associated with your workspace and we’ll guide you through recovery.'
    "
  >
    <div v-if="sent" class="mt-7 space-y-5 rounded-xl border border-[#777C68]/30 bg-[#777C68]/[0.08] p-5">
      <div class="flex items-start gap-3">
        <CheckCircle2 :size="18" class="mt-0.5 shrink-0 text-[#777C68]" />
        <div class="space-y-1.5 text-sm text-[#29201C]">
          <p class="font-medium">
            {{ isKhmer ? 'សំណើត្រូវបានកត់ត្រា (គំរូ Static UI)' : 'Recovery preview ready' }}
          </p>
          <p class="text-xs leading-relaxed text-[#6B5F59]">
            {{
              isKhmer
                ? `ការផ្ញើអ៊ីមែលសង្គ្រោះទៅកាន់ ${email} នឹងដំណើរការនៅដំណាក់កាល Backend។`
                : `In production, a reset link would be sent to ${email}. No email was sent in this static UI preview.`
            }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <RouterLink
          to="/login"
          class="inline-flex items-center gap-2 rounded-lg bg-[#29201C] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#3B2F2A]"
        >
          <ArrowLeft :size="14" />
          <span>{{ isKhmer ? 'ត្រឡប់ទៅចូលប្រើ' : 'Back to sign in' }}</span>
        </RouterLink>
        <button
          type="button"
          class="text-xs font-medium text-[#B18B5E] hover:underline"
          @click="reset"
        >
          {{ isKhmer ? 'ប្រើអ៊ីមែលផ្សេង' : 'Try another email' }}
        </button>
      </div>
    </div>

    <form v-else class="mt-7 space-y-5" novalidate @submit.prevent="submit">
      <TextField id="recovery-email" v-model="email" type="email" autocomplete="email" :label="isKhmer ? 'អាសយដ្ឋានអ៊ីមែល' : 'Email address'" :placeholder="'sophea@example.com'" :error="emailError" />

      <Button type="submit" size="lg" class="w-full rounded-lg">
        <span>{{ isKhmer ? 'បន្តការសង្គ្រោះ' : 'Send recovery link' }}</span>
        <ArrowRight :size="16" />
      </Button>

      <p class="pt-1 text-center text-xs text-[#6B5F59]">
        <RouterLink
          to="/login"
          class="inline-flex items-center gap-1.5 font-medium text-[#B18B5E] hover:underline"
        >
          <ArrowLeft :size="13" />
          <span>{{ isKhmer ? 'ត្រឡប់ទៅទំព័រចូលប្រើ' : 'Back to sign in' }}</span>
        </RouterLink>
      </p>
    </form>
  </AuthShell>
</template>
