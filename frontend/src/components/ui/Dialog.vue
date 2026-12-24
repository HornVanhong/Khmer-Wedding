<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
const props = withDefaults(defineProps<{ open: boolean; title: string; description?: string; class?: string }>(), { description: '' })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const dialog = ref<HTMLDialogElement | null>(null)
function syncDialog(open: boolean): void { const element = dialog.value; if (!element) return; if (open && !element.open) element.showModal(); else if (!open && element.open) element.close() }
watch(() => props.open, syncDialog)
onMounted(() => syncDialog(props.open))
function close(): void { emit('update:open', false) }
function onClose(): void { if (props.open) close() }
</script>
<template><dialog ref="dialog" :aria-labelledby="`dialog-title-${title.replace(/[^a-z0-9]/gi,'-')}`" :class="cn('w-[min(92vw,32rem)] rounded-xl border border-[var(--color-sand)] bg-[var(--color-ivory)] p-0 text-[var(--color-espresso)] shadow-2xl backdrop:bg-[var(--color-espresso)]/45', $props.class)" @close="onClose"><div class="flex items-start justify-between gap-4 border-b border-[var(--color-sand)] px-6 py-5"><div><h2 :id="`dialog-title-${title.replace(/[^a-z0-9]/gi,'-')}`" class="font-display text-2xl">{{ title }}</h2><p v-if="description" class="mt-1 text-sm text-stone-600">{{ description }}</p></div><button type="button" class="grid size-9 shrink-0 place-items-center rounded-full hover:bg-[var(--color-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)]" aria-label="Close dialog" @click="close"><X :size="18" /></button></div><div class="p-6"><slot /></div></dialog></template>
