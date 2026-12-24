<script setup lang="ts">
defineProps<{ label: string; value: string | number; detail?: string }>()
</script>
<template><article class="rounded-lg border border-[var(--color-sand)] bg-white p-5"><p class="text-xs text-stone-500">{{ label }}</p><p class="mt-2 font-display text-3xl text-[var(--color-espresso)]">{{ value }}</p><p v-if="detail" class="mt-2 text-xs text-stone-500">{{ detail }}</p></article></template>
