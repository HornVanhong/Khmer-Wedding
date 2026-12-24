<script setup lang="ts">
import { computed } from 'vue'
export interface TabItem { readonly value: string; readonly label: string; readonly disabled?: boolean }
const props = defineProps<{ items: readonly TabItem[]; accessibleLabel: string }>()
const model = defineModel<string>({ required: true })
const selected = computed(() => props.items.find(item => item.value === model.value))
function onKeydown(event: KeyboardEvent): void {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
  if (!keys.includes(event.key)) return
  event.preventDefault()
  const enabled = props.items.filter(item => !item.disabled)
  const current = enabled.findIndex(item => item.value === model.value)
  const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length
  const next = enabled[nextIndex]
  if (next) { model.value = next.value; document.getElementById(`tab-${next.value}`)?.focus() }
}
</script>
<template><div><div role="tablist" :aria-label="accessibleLabel" class="inline-flex rounded-lg bg-[var(--color-sand)]/65 p-1" @keydown="onKeydown"><button v-for="item in items" :id="`tab-${item.value}`" :key="item.value" type="button" role="tab" :aria-selected="model===item.value" :aria-controls="`panel-${item.value}`" :tabindex="model===item.value?0:-1" :disabled="item.disabled" class="min-h-9 rounded-md px-4 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-champagne)] disabled:opacity-50" :class="model===item.value?'bg-white text-[var(--color-espresso)] shadow-sm':'text-stone-600'" @click="model=item.value">{{ item.label }}</button></div><div v-for="item in items" v-show="model===item.value" :id="`panel-${item.value}`" :key="item.value" role="tabpanel" :aria-labelledby="`tab-${item.value}`" tabindex="0" class="mt-4 outline-none"><slot :name="item.value" :active="selected?.value===item.value" /></div></div></template>
