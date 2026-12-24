<script setup lang="ts">
import { cn } from '@/lib/utils'

withDefaults(defineProps<{ class?: string; as?: 'div' | 'article' }>(), { as: 'div' })
function moveSpotlight(event: PointerEvent): void {
  const element = event.currentTarget
  if (!(element instanceof HTMLElement)) return
  const bounds = element.getBoundingClientRect()
  element.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`)
  element.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`)
}
</script>
<template><component :is="as" :class="cn('spotlight-surface', $props.class)" @pointermove="moveSpotlight"><slot /></component></template>
