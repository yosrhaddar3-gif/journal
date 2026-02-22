<template>
  <div class="flex items-center gap-2 sm:gap-4">
    <template v-for="(step, index) in steps" :key="step.id">
      <div class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold sm:h-10 sm:w-10"
          :class="current >= step.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'"
        >
          <span v-if="current > step.id">?</span>
          <span v-else>{{ step.id }}</span>
        </div>
        <p class="truncate text-[11px] font-semibold text-slate-700 sm:text-xs">{{ step.label }}</p>
      </div>
      <div
        v-if="index < steps.length - 1"
        class="hidden h-[2px] flex-1 rounded sm:block"
        :class="current > step.id ? 'bg-blue-600' : 'bg-slate-300'"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  current: number
  steps: Array<{ id: number; label: string }>
}>()
</script>

