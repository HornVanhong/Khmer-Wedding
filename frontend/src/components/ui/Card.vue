<script setup lang="ts">
import { cn } from '@/lib/utils'
withDefaults(defineProps<{ class?: string; as?: 'article' | 'section' | 'div' }>(), { as: 'article' })
</script>
<template><component :is="as" :class="cn('rounded-xl border border-[var(--color-sand)] bg-white text-[var(--color-espresso)] shadow-[0_1px_3px_rgba(48,40,32,.08)]', $props.class)"><slot /></component></template>
