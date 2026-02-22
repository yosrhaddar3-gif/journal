<template>
  <div v-if="open" class="fixed inset-0 z-50 bg-black/35 p-4" @click.self="$emit('close')">
    <div class="mx-auto mt-6 w-full max-w-[540px] rounded-2xl bg-white p-4 shadow-[0_25px_50px_rgba(15,23,42,0.25)] sm:mt-10 sm:p-5">
      <div class="mb-4 flex items-center justify-between">
        <h3 class="text-[36px] font-bold leading-none text-slate-900">Filtrer l'historique</h3>
        <button class="text-slate-500" type="button" @click="$emit('close')">×</button>
      </div>

      <div class="grid gap-2 sm:grid-cols-2">
        <button
          v-for="option in options"
          :key="option.id"
          type="button"
          class="flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-sm font-semibold"
          :class="model.type === option.id ? 'border-blue-500 bg-blue-50 text-slate-900' : 'border-slate-300 bg-white text-slate-700'"
          @click="model.type = option.id"
        >
          <span class="text-xs">{{ model.type === option.id ? '◉' : '○' }}</span>
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="option.iconPath" />
          </svg>
          <span>{{ option.label }}</span>
        </button>
      </div>

      <div v-if="model.type === 'month'" class="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3">
        <p class="mb-2 text-sm font-semibold text-slate-700">Sélectionnez un mois</p>
        <input v-model="model.month" type="month" class="w-full rounded-lg border border-blue-300 bg-white px-3 py-2 text-sm" />
      </div>

      <div v-if="model.type === 'date'" class="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3">
        <p class="mb-2 text-sm font-semibold text-slate-700">Sélectionnez une date</p>
        <input v-model="model.date" type="date" class="w-full rounded-lg border border-blue-300 bg-white px-3 py-2 text-sm" />
      </div>

      <div class="mt-4 flex gap-2">
        <button type="button" class="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2 text-sm font-semibold text-white" @click="$emit('apply', model)">Appliquer</button>
        <button type="button" class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500" @click="$emit('reset')">Réinitialiser</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { FilterType, JournalFilter } from '../stores/journal'

const props = defineProps<{
  open: boolean
  filter: JournalFilter
}>()

const model = reactive<JournalFilter>({
  type: 'all',
  month: '',
  date: ''
})

watch(
  () => props.filter,
  (next) => {
    model.type = next.type
    model.month = next.month
    model.date = next.date
  },
  { immediate: true, deep: true }
)

const options: Array<{ id: FilterType; label: string; iconPath: string }> = [
  { id: 'all', label: 'Toutes les données', iconPath: 'M4 6h16M4 12h16M4 18h16' },
  { id: 'date', label: 'Par date', iconPath: 'M8 2v4M16 2v4M4 9h16M5 5h14v15H5z' },
  { id: 'month', label: 'Par mois', iconPath: 'M8 2v4M16 2v4M4 9h16M5 5h14v15H5z' },
  { id: 'nutrition', label: 'Nutrition', iconPath: 'M4 12h16M12 4v16' },
  { id: 'hydration', label: 'Hydratation', iconPath: 'M12 3C9 7 7 9 7 12a5 5 0 0 0 10 0c0-3-2-5-5-9z' },
  { id: 'activity', label: 'Activités', iconPath: 'M4 16l4-5 3 2 4-7 5 10' },
  { id: 'sleep', label: 'Sommeil', iconPath: 'M4 12a8 8 0 1 0 8-8 6 6 0 1 1-8 8z' },
  { id: 'stress', label: 'Stress', iconPath: 'M12 3l2.5 5 5.5.8-4 4 .9 5.7L12 16l-4.9 2.5.9-5.7-4-4 5.5-.8z' },
  { id: 'energy', label: 'Énergie', iconPath: 'M13 2L4 14h6l-1 8 9-12h-6z' }
]

defineEmits<{
  close: []
  apply: [value: JournalFilter]
  reset: []
}>()
</script>

