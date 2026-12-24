<script setup lang="ts">
import { onUnmounted, watch } from 'vue'
import { Check, Info, TriangleAlert, X } from 'lucide-vue-next'
const props = withDefaults(defineProps<{ open: boolean; message: string; tone?: 'success' | 'info' | 'error'; duration?: number }>(), { tone: 'info', duration: 4000 })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
let timeout: ReturnType<typeof setTimeout> | undefined
watch(() => [props.open, props.message, props.duration] as const, ([open]) => {
  if (timeout) clearTimeout(timeout)
  if (open && props.duration > 0) timeout = setTimeout(() => emit('update:open', false), props.duration)
}, { immediate: true })
onUnmounted(() => { if (timeout) clearTimeout(timeout) })
</script>
<template><Transition name="snackbar"><div v-if="open" class="fixed right-4 bottom-4 z-[70] flex w-[min(92vw,26rem)] items-center gap-3 rounded-lg bg-[var(--color-espresso)] px-4 py-3 text-sm text-white shadow-xl" :role="tone==='error'?'alert':'status'" aria-live="polite"><Check v-if="tone==='success'" :size="18" class="text-[#B89B75]" /><TriangleAlert v-else-if="tone==='error'" :size="18" class="text-[#f5aaa0]" /><Info v-else :size="18" class="text-[#d7c4aa]" /><span class="flex-1">{{ message }}</span><button type="button" class="grid size-8 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Dismiss notification" @click="emit('update:open',false)"><X :size="16" /></button></div></Transition></template>
