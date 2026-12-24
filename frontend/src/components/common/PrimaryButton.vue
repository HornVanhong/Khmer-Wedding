<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

const props = withDefaults(defineProps<{ href?: string; type?: 'button' | 'submit'; disabled?: boolean; class?: string }>(), { type: 'button', disabled: false })
const classes = computed(() => cn(buttonVariants(), props.class))
</script>
<template><a v-if="href" :href="href" :class="classes" :aria-disabled="disabled"><slot /></a><button v-else :type="type" :disabled="disabled" :class="classes"><slot /></button></template>
