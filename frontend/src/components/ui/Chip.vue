<script setup lang="ts">
import { cn } from '@/lib/utils'
withDefaults(defineProps<{ selected?: boolean; disabled?: boolean; class?: string }>(), { selected: false, disabled: false })
</script>
<template><button type="button" :disabled="disabled" :aria-pressed="selected" :class="cn('inline-flex min-h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)] disabled:opacity-50', selected ? 'border-[var(--color-espresso)] bg-[var(--color-espresso)] text-white' : 'border-[var(--color-sand)] bg-white text-[var(--color-espresso)] hover:border-[var(--color-champagne)] hover:bg-[var(--color-ivory)]', $props.class)"><slot /></button></template>
