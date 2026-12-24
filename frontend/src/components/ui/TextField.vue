<script setup lang="ts">
import { computed, useId } from 'vue'
import { cn } from '@/lib/utils'
const props = withDefaults(defineProps<{ id?: string; label: string; type?: string; placeholder?: string; autocomplete?: string; required?: boolean; disabled?: boolean; error?: string; helperText?: string; class?: string }>(), { type: 'text', required: false, disabled: false })
const model = defineModel<string>({ default: '' })
const generatedId = useId()
const inputId = computed(() => props.id ?? `field-${generatedId}`)
const helpId = computed(() => `${inputId.value}-help`)
</script>
<template><div :class="cn('space-y-1.5', props.class)"><label :for="inputId" class="block text-sm font-medium text-[var(--color-espresso)]">{{ label }}<span v-if="required" aria-hidden="true" class="ml-1 text-[var(--color-khmer-red)]">*</span></label><input :id="inputId" v-model="model" :type="type" :placeholder="placeholder" :autocomplete="autocomplete" :required="required" :disabled="disabled" :aria-invalid="Boolean(error)" :aria-describedby="error || helperText ? helpId : undefined" class="h-11 w-full rounded-md border bg-white px-3.5 text-sm text-[var(--color-espresso)] outline-none transition placeholder:text-stone-400 focus-visible:border-[var(--color-champagne)] focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)]/25 disabled:cursor-not-allowed disabled:bg-stone-100" :class="error ? 'border-[var(--color-khmer-red)]' : 'border-[var(--color-sand)]'"><p v-if="error || helperText" :id="helpId" class="text-xs" :class="error ? 'text-[var(--color-khmer-red)]' : 'text-stone-500'">{{ error || helperText }}</p></div></template>
