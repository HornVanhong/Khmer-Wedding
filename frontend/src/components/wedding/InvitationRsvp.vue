<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckCircle2, Heart } from 'lucide-vue-next'
import type { RsvpMode } from '@/types/invitation'
import type { Locale } from '@/types/locale'
import SelectField from '@/components/ui/SelectField.vue'
import type { SelectOption } from '@/components/ui/SelectField.vue'
import KhmerFrame, { type KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'

const props = withDefaults(
  defineProps<{
    mode: RsvpMode
    locale: Locale
    frameVariant?: KhmerFrameVariant
  }>(),
  {
    frameVariant: 'romduol-floral',
  },
)
const isKhmer = computed(() => props.locale === 'km')

const attendanceOptions = computed<ReadonlyArray<SelectOption>>(() =>
  isKhmer.value
    ? [
        { value: 'yes', label: 'រីករាយចូលរួម' },
        { value: 'maybe', label: 'ប្រហែលជាចូលរួម' },
        { value: 'no', label: 'សូមអភ័យទោស មិនអាចចូលរួម' },
      ]
    : [
        { value: 'yes', label: 'Joyfully accepts' },
        { value: 'maybe', label: 'Will confirm soon' },
        { value: 'no', label: 'Regretfully declines' },
      ],
)

const mode = ref<RsvpMode>(props.mode)
const code = ref('')
const unlocked = ref(mode.value === 'open')
const codeMessage = ref('')
const name = ref('')
const partySize = ref(1)
const attending = ref('yes')
const note = ref('')
const submitted = ref(false)
const errorMessage = ref('')

function verifyCode(): void {
  unlocked.value = code.value.trim().toUpperCase() === 'DEMO-7K4P'
  codeMessage.value = unlocked.value
    ? isKhmer.value
      ? 'លេខកូដអញ្ជើញត្រូវបានផ្ទៀងផ្ទាត់។'
      : 'Mock code accepted for this preview.'
    : isKhmer.value
      ? 'រកមិនឃើញលេខកូដនេះទេ។ សាកល្បង DEMO-7K4P។'
      : 'That mock code is not recognized. Try DEMO-7K4P.'
}

function submit(): void {
  if (!name.value.trim()) {
    errorMessage.value = isKhmer.value ? 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។' : 'Please enter your name.'
    submitted.value = false
    return
  }
  errorMessage.value = ''
  submitted.value = true
}
</script>

<template>
  <section id="rsvp" class="bg-[#F8F4EC] px-5 py-20 sm:px-8" :lang="locale">
    <div class="mx-auto max-w-2xl">
      <div class="text-center">
        <Heart :size="18" class="mx-auto text-[#B18B5E]" />
        <p
          class="mt-3 text-[11px] font-semibold text-[#B18B5E]"
          :class="isKhmer ? '' : 'uppercase tracking-[0.24em]'"
        >
          {{ isKhmer ? 'ការឆ្លើយតបការអញ្ជើញ' : 'RÉPONDEZ S’IL VOUS PLAÎT' }}
        </p>
        <h2
          class="mt-2 font-display text-3xl text-[#29201C] sm:text-4xl"
          :class="isKhmer ? 'leading-[1.45]' : ''"
        >
          {{ isKhmer ? 'តើលោកអ្នកនឹងអញ្ជើញចូលរួមទេ?' : 'Will you celebrate with us?' }}
        </h2>
        <p class="mt-2 text-sm text-[#6B5F59]">
          {{
            isKhmer
              ? 'សូមមេត្តាបញ្ជាក់ការចូលរួមរបស់លោកអ្នក ដើម្បីឱ្យយើងរៀបចំទទួលស្វាគមន៍បានល្អប្រសើរ។'
              : 'Kindly share your response so we can prepare a warm welcome for you.'
          }}
        </p>
      </div>

      <KhmerFrame
        :variant="props.frameVariant"
        tone="champagne"
        surface="white"
        size="sm"
        :show-crest="false"
        class="mt-9 rounded-2xl bg-white p-7 shadow-[0_20px_50px_-15px_rgba(41,32,28,0.1)] sm:p-10"
      >
        <!-- Mode Preview Switch -->
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DCCE] pb-4">
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              class="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
              :class="
                mode === 'open'
                  ? 'border-[#29201C] bg-[#29201C] text-white'
                  : 'border-[#E8DCCE] bg-[#F8F4EC]/60 text-[#6B5F59] hover:text-[#29201C]'
              "
              @click="mode = 'open'; unlocked = true"
            >
              {{ isKhmer ? 'បើកចំហទូទៅ' : 'Open RSVP' }}
            </button>
            <button
              type="button"
              class="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
              :class="
                mode === 'invited-only'
                  ? 'border-[#29201C] bg-[#29201C] text-white'
                  : 'border-[#E8DCCE] bg-[#F8F4EC]/60 text-[#6B5F59] hover:text-[#29201C]'
              "
              @click="mode = 'invited-only'; unlocked = false"
            >
              {{ isKhmer ? 'សម្រាប់ភ្ញៀវមានលេខកូដ' : 'Invited guests only' }}
            </button>
          </div>
          <span class="text-[11px] text-[#9B7771]">
            {{ isKhmer ? 'គំរូ Static UI' : 'Static UI preview' }}
          </span>
        </div>

        <!-- Invited-only token gate -->
        <div v-if="mode === 'invited-only' && !unlocked" class="space-y-4">
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'លេខកូដអញ្ជើញគំរូ' : 'Mock invitation code' }}
            <input
              v-model="code"
              class="mt-2 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-4 py-3 text-sm outline-none transition focus:border-[#B18B5E] focus:bg-white"
              placeholder="DEMO-7K4P"
            />
          </label>
          <button
            type="button"
            class="rounded-lg bg-[#29201C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3A2E29]"
            @click="verifyCode"
          >
            {{ isKhmer ? 'ផ្ទៀងផ្ទាត់លេខកូដ' : 'Check code' }}
          </button>
          <p v-if="codeMessage" role="status" class="text-xs text-[#802D32]">{{ codeMessage }}</p>
          <p class="text-[11px] text-[#6B5F59]">
            {{ isKhmer ? 'សាកល្បងលេខកូដគំរូ — DEMO-7K4P' : 'Try sample code — DEMO-7K4P' }}
          </p>
        </div>

        <!-- RSVP Form -->
        <div
          v-else-if="submitted"
          role="status"
          class="rounded-xl border border-[#777C68]/30 bg-[#777C68]/[0.08] p-6 text-center"
        >
          <CheckCircle2 :size="28" class="mx-auto text-[#777C68]" />
          <h3 class="mt-3 font-display text-2xl text-[#29201C]">
            {{ isKhmer ? 'សូមអរគុណសម្រាប់ការឆ្លើយតប!' : 'Thank you for replying!' }}
          </h3>
          <p class="mt-2 text-xs text-[#6B5F59]">
            {{
              isKhmer
                ? `ការឆ្លើយតបរបស់ ${name} ត្រូវបានកត់ត្រានៅក្នុងគំរូនេះប៉ុណ្ណោះ។`
                : `Your response for ${name} is saved in this static preview only.`
            }}
          </p>
          <button
            type="button"
            class="mt-5 text-xs font-medium text-[#B18B5E] underline underline-offset-4"
            @click="submitted = false"
          >
            {{ isKhmer ? 'កែប្រែការឆ្លើយតប' : 'Edit response' }}
          </button>
        </div>

        <form v-else class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="submit">
          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ឈ្មោះរបស់លោកអ្នក' : 'Your name' }}
            <input
              v-model="name"
              required
              :placeholder="isKhmer ? 'ឧ. ចន្ទ្រា' : 'e.g. Chantrea'"
              class="mt-2 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-4 py-3 text-sm outline-none transition focus:border-[#B18B5E] focus:bg-white"
            />
          </label>

          <label class="block text-xs font-medium text-[#29201C]">
            {{ isKhmer ? 'ចំនួនភ្ញៀវចូលរួម' : 'Number attending' }}
            <input
              v-model.number="partySize"
              type="number"
              min="1"
              max="10"
              required
              class="mt-2 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-4 py-3 text-sm outline-none transition focus:border-[#B18B5E] focus:bg-white"
            />
          </label>

          <div class="sm:col-span-2">
            <SelectField
              v-model="attending"
              :options="attendanceOptions"
              :label="isKhmer ? 'ការចូលរួមរបស់លោកអ្នក' : 'Will you attend?'"
            />
          </div>

          <label class="block text-xs font-medium text-[#29201C] sm:col-span-2">
            {{ isKhmer ? 'សារជូនពរ ឬចំណាំបន្ថែម (មិនបាច់ក៏បាន)' : 'A note for the couple (optional)' }}
            <input
              v-model="note"
              :placeholder="isKhmer ? 'សូមជូនពរគូស្វាមីភរិយា...' : 'Dietary note or warm wishes...'"
              class="mt-2 w-full rounded-lg border border-[#E8DCCE] bg-[#F8F4EC]/40 px-4 py-3 text-sm outline-none transition focus:border-[#B18B5E] focus:bg-white"
            />
          </label>

          <p v-if="errorMessage" role="alert" class="text-xs text-[#802D32] sm:col-span-2">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            class="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#29201C] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#3A2E29] sm:col-span-2"
          >
            {{ isKhmer ? 'បញ្ជាក់ការចូលរួម' : 'Send RSVP' }}
          </button>
        </form>
      </KhmerFrame>
    </div>
  </section>
</template>
