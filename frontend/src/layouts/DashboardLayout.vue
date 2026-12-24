<script setup lang="ts">
import AppNavbar from '@/components/layout/AppNavbar.vue'
import DashboardSidebar from '@/components/layout/DashboardSidebar.vue'
</script>
<template><div class="min-h-screen bg-[var(--color-ivory)]"><AppNavbar /><div class="mx-auto flex max-w-[1600px] flex-col lg:flex-row"><DashboardSidebar /><main class="min-w-0 flex-1 px-5 py-8 md:px-8"><slot /></main></div></div></template>
