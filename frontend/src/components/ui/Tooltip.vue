<script setup lang="ts">
import { computed, useId } from 'vue'
import { cn } from '@/lib/utils'
const props = withDefaults(defineProps<{ text: string; class?: string }>(), {})
const tooltipId = `tooltip-${useId()}`
const wrapperClass = computed(() => cn('tooltip-wrap', props.class))
</script>
<template><span :class="wrapperClass"><span :aria-describedby="tooltipId" class="inline-flex"><slot /></span><span :id="tooltipId" role="tooltip" class="tooltip-bubble">{{ text }}</span></span></template>
