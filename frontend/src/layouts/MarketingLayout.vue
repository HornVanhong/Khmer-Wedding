<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import weddingBackdrop from '@/assets/wedding-backdrop.jpg'
</script>

<template>
  <div class="relative min-h-screen bg-[#F8F4EC]">
    <!-- Whole-Website Fixed Ambient Cambodian Wedding Backdrop -->
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <img
        :src="weddingBackdrop"
        alt=""
        class="size-full object-cover object-center opacity-75"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-[#F8F4EC]/62 via-[#F8F4EC]/50 to-[#F8F4EC]/68"
      />
    </div>

    <div class="relative z-10 flex min-h-screen flex-col">
      <AppNavbar />
      <div class="flex-1">
        <RouterView />
      </div>
      <AppFooter />
    </div>
  </div>
</template>
