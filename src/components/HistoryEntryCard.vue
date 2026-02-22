<template>
  <article class="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:px-6">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-4 text-[13px] text-slate-600">
          <span class="font-semibold text-slate-700">{{ entry.dateLabel }}</span>

          <template v-if="filterType === 'all'">
            <span>Sommeil: <b class="text-slate-900">{{ sleepLabel(entry.sleep) }}</b></span>
            <span>Stress: <b class="text-slate-900">{{ stressLabel(entry.stress) }}</b></span>
            <span>Energie: <b class="text-slate-900">{{ energyLabel(entry.energy) }}</b></span>
            <span>Repas: <b class="text-slate-900">{{ entry.meals.length }} repas</b></span>
            <span>Hydratation: <b class="text-slate-900">{{ entry.hydration }}L</b></span>
            <span>Activite: <b class="text-slate-900">{{ entry.activityType }} {{ entry.activityDuration }}min</b></span>
          </template>
          <span v-else-if="filterType === 'sleep'">Sommeil: <b class="text-slate-900">{{ sleepLabel(entry.sleep) }}</b></span>
          <span v-else-if="filterType === 'stress'">Stress: <b class="text-slate-900">{{ stressLabel(entry.stress) }}</b></span>
          <span v-else-if="filterType === 'energy'">Energie: <b class="text-slate-900">{{ energyLabel(entry.energy) }}</b></span>
          <span v-else-if="filterType === 'nutrition'">Repas: <b class="text-slate-900">{{ entry.meals.length }} repas</b></span>
          <span v-else-if="filterType === 'hydration'">Hydratation: <b class="text-slate-900">{{ entry.hydration }}L</b></span>
          <span v-else-if="filterType === 'activity'">Activite: <b class="text-slate-900">{{ entry.activityType }} {{ entry.activityDuration }}min</b></span>
          <span v-else-if="filterType === 'date'">Date: <b class="text-slate-900">{{ entry.dateIso }}</b></span>
          <span v-else-if="filterType === 'month'">Mois: <b class="text-slate-900">{{ monthLabel(entry.dateIso) }}</b></span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button type="button" class="text-slate-500 hover:text-slate-700" @click="$emit('edit')">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
          </svg>
        </button>
        <button type="button" class="text-pink-500 hover:text-pink-700" @click="$emit('delete')">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { FilterType, JournalEntry } from '../stores/journal'

defineProps<{
  entry: JournalEntry
  editing: boolean
  filterType?: FilterType
}>()

defineEmits<{
  edit: []
  delete: []
  save: [id: string, payload: { sleep: number; stress: number; energy: number; hydration: number; mealsCount: number; activity: string }]
  'cancel-edit': []
}>()

const sleepLabel = (hours: number) => {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return m ? `${h}h ${m}min` : `${h}h`
}

const stressLabel = (value: number) => {
  if (value >= 8) return 'Eleve'
  if (value <= 3) return 'Faible'
  return 'Modere'
}

const energyLabel = (value: number) => {
  if (value >= 8) return 'Excellente'
  if (value <= 4) return 'Faible'
  return 'Bonne'
}

const monthLabel = (iso: string) => {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
}
</script>
