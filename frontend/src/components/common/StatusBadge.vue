<script setup lang="ts">
import type { WeddingStatus } from '@/types/wedding'
defineProps<{ status: WeddingStatus }>()
</script>
<template><span class="inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize" :class="status === 'published' ? 'bg-[#777C68]/10 text-[#59604a]' : status === 'draft' ? 'bg-[#B18B5E]/15 text-[#80623c]' : 'bg-[#9B7771]/10 text-[#805f59]'">{{ status }}</span></template>
