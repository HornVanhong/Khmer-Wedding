<script setup lang="ts">
import { computed, useId } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
export interface SelectOption { readonly label: string; readonly value: string }
const props = withDefaults(defineProps<{ id?: string; label: string; options: readonly SelectOption[]; placeholder?: string; required?: boolean; disabled?: boolean; error?: string; class?: string }>(), { placeholder: 'Select an option', required: false, disabled: false })
const model = defineModel<string>({ default: '' }); const generatedId = useId(); const inputId = computed(() => props.id ?? `select-${generatedId}`)
</script>
<template><div :class="cn('space-y-1.5', props.class)"><label :for="inputId" class="block text-sm font-medium text-[var(--color-espresso)]">{{ label }}<span v-if="required" aria-hidden="true" class="ml-1 text-[var(--color-khmer-red)]">*</span></label><div class="relative"><select :id="inputId" v-model="model" :required="required" :disabled="disabled" :aria-invalid="Boolean(error)" class="h-11 w-full appearance-none rounded-md border bg-white px-3.5 pr-10 text-sm outline-none transition focus-visible:border-[var(--color-champagne)] focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)]/25 disabled:bg-stone-100" :class="error ? 'border-[var(--color-khmer-red)]' : 'border-[var(--color-sand)]'"><option value="" disabled>{{ placeholder }}</option><option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option></select><ChevronDown :size="16" class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-stone-500" /></div><p v-if="error" class="text-xs text-[var(--color-khmer-red)]">{{ error }}</p></div></template>
