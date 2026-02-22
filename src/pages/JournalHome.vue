<template>
  <div class="mx-auto max-w-[1320px] p-4 sm:p-6 lg:p-8">
    <div class="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Journal quotidien</h2>
        <p class="mt-2 text-[29px] text-slate-600">Suivez votre bien-être au quotidien</p>
      </div>
      <button
        type="button"
        class="rounded-3xl border border-slate-300 bg-white px-8 py-4 text-[34px] font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
        @click="router.push({ name: 'journal-history' })"
      >
        Voir l'historique
      </button>
    </div>

    <div class="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <button
        type="button"
        class="rounded-[28px] border border-blue-200 bg-slate-200 p-8 text-left transition hover:border-blue-300"
        @click="router.push({ name: 'journal-wizard' })"
      >
        <div class="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-b from-blue-600 to-indigo-600 text-white shadow-md">
          <svg viewBox="0 0 24 24" class="h-10 w-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
        </div>
        <h3 class="text-5xl font-bold text-slate-900">Nouvelle entrée</h3>
        <p class="mt-3 text-3xl text-slate-700">Enregistrez les données d'aujourd'hui</p>
      </button>

      <div class="rounded-[28px] border border-slate-300 bg-slate-100 p-8 shadow-sm">
        <h3 class="text-5xl font-bold text-slate-900">Dernière entrée</h3>
        <div class="mt-8 space-y-4 text-2xl text-slate-700">
          <div class="flex items-center justify-between border-b border-slate-200 pb-4">
            <span>Date</span>
            <span class="font-semibold text-slate-900">{{ latest?.dateLabel ?? "Aujourd'hui" }}</span>
          </div>
          <div class="flex items-center justify-between border-b border-slate-200 pb-4">
            <span>Sommeil</span>
            <span class="font-semibold text-slate-900">{{ sleepLabel(latest?.sleep ?? 7) }}</span>
          </div>
          <div class="flex items-center justify-between border-b border-slate-200 pb-4">
            <span>Stress</span>
            <span class="font-semibold text-slate-900">{{ stressLabel(latest?.stress ?? 5) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span>Énergie</span>
            <span class="font-semibold text-slate-900">{{ energyLabel(latest?.energy ?? 7) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useJournalStore } from '../stores/journal'

const router = useRouter()
const store = useJournalStore()
const { latestEntry: latest } = storeToRefs(store)

const sleepLabel = (hours: number) => {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return m ? `${h}h ${m}min` : `${h}h`
}

const stressLabel = (value: number) => {
  if (value >= 8) return 'Élevé'
  if (value <= 3) return 'Faible'
  return 'Modéré'
}

const energyLabel = (value: number) => {
  if (value >= 8) return 'Excellente'
  if (value <= 4) return 'Faible'
  return 'Bonne'
}
</script>

