<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
const props = withDefaults(defineProps<{ label: string; class?: string }>(), {})
const open = ref(false)
function onKeydown(event: KeyboardEvent): void { if (event.key === 'Escape') { open.value=false; (event.currentTarget as HTMLElement).blur() } }
</script>
<template><details :class="cn('material-menu relative',props.class)" @toggle="open=($event.currentTarget as HTMLDetailsElement).open" @keydown="onKeydown"><summary class="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md px-3 text-sm font-medium hover:bg-[var(--color-sand)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)]"><slot name="trigger">{{ label }}</slot><ChevronDown :size="15" class="transition" :class="open?'rotate-180':''" /></summary><div role="menu" class="absolute right-0 z-30 mt-2 min-w-44 rounded-lg border border-[var(--color-sand)] bg-white p-1.5 shadow-xl"><slot /></div></details></template>
