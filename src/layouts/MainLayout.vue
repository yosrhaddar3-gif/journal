<template>
  <div class="min-h-screen bg-[#EEF2F7] text-slate-900 lg:flex">
    <AppSidebar :active="activeRoute" />

    <main class="w-full flex-1">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from '../components/AppSidebar.vue'

const route = useRoute()

const activeRoute = computed(() => {
  if (route.name === 'journal-home' || route.name === 'journal-wizard' || route.name === 'journal-history' || route.name === 'journal-edit') {
    return 'journal-home'
  }

  if (route.name === 'dashboard') return 'dashboard'
  if (route.name === 'health') return 'health'
  if (route.name === 'ai') return 'ai'
  if (route.name === 'doctor') return 'doctor'

  return ''
})
</script>

