<template>
  <div class="mx-auto max-w-[1320px] p-4 sm:p-6 lg:p-8">
    <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Historique du journal</h2>
        <p class="mt-1 text-sm text-slate-600">Consultez et modifiez vos entrées passées</p>
      </div>
      <div class="flex gap-2">
        <button type="button" class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700" @click="showFilter = true">
          Filtrer
        </button>
        <button type="button" class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700" @click="router.push({ name: 'journal-home' })">
          Retour
        </button>
      </div>
    </div>

    <div v-if="store.filter.type !== 'all'" class="mb-4 flex items-center gap-2 text-sm">
      <span class="text-slate-500">Filtre actif :</span>
      <span class="rounded-full bg-blue-600 px-3 py-1 font-semibold text-white">{{ activeFilterLabel }}</span>
      <button type="button" class="font-semibold text-slate-500 underline" @click="store.resetFilter()">Réinitialiser filtre</button>
    </div>

    <div v-if="editingEntry" class="mb-3 rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:px-6">
      <div class="mb-3 flex items-center gap-2 border-b border-slate-200 pb-3 text-[13px] font-semibold text-slate-700">
        <svg viewBox="0 0 24 24" class="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8 2v4M16 2v4M4 9h16M5 5h14v15H5z" />
        </svg>
        Mode édition - {{ editingEntry.dateLabel }}
      </div>

      <div class="grid gap-x-3 gap-y-2 md:grid-cols-2">
        <label class="text-[12px] text-slate-700">
          Sommeil
          <input v-model="form.sleep" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
        <label class="text-[12px] text-slate-700">
          Stress
          <input v-model="form.stress" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
        <label class="text-[12px] text-slate-700">
          Énergie
          <input v-model="form.energy" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
        <label class="text-[12px] text-slate-700">
          Hydratation
          <input v-model="form.hydration" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
        <label class="text-[12px] text-slate-700">
          Repas
          <input v-model="form.mealsCount" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
        <label class="text-[12px] text-slate-700">
          Activité
          <input v-model="form.activity" type="text" class="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-700" />
        </label>
      </div>

      <div class="mt-4 flex gap-2">
        <button type="button" class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700" @click="saveInlineEdit">Enregistrer</button>
        <button type="button" class="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300" @click="cancelInlineEdit">Annuler</button>
      </div>
    </div>

    <div class="space-y-3">
      <HistoryEntryCard
        v-for="entry in displayEntries"
        :key="entry.id"
        :entry="entry"
        :editing="false"
        :filter-type="store.filter.type"
        @edit="openInlineEdit(entry.id)"
        @delete="store.deleteEntry(entry.id)"
      />
    </div>

    <FilterModal
      :open="showFilter"
      :filter="store.filter"
      @close="showFilter = false"
      @apply="applyFilter"
      @reset="resetFilter"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import FilterModal from '../components/FilterModal.vue'
import HistoryEntryCard from '../components/HistoryEntryCard.vue'
import { useJournalStore, type JournalFilter } from '../stores/journal'

const router = useRouter()
const store = useJournalStore()
const showFilter = ref(false)
const editingId = ref<string | null>(null)

const form = reactive({
  sleep: '',
  stress: '',
  energy: '',
  hydration: '',
  mealsCount: '',
  activity: ''
})

const activeFilterLabel = computed(() => {
  const map: Record<string, string> = {
    all: 'Toutes les données',
    date: 'Par date',
    month: 'Par mois',
    nutrition: 'Nutrition',
    hydration: 'Hydratation',
    sleep: 'Sommeil',
    stress: 'Stress',
    energy: 'Énergie',
    activity: 'Activités'
  }
  return map[store.filter.type] ?? 'Toutes les données'
})

const editingEntry = computed(() => {
  if (!editingId.value) return null
  return store.filteredEntries.find((entry) => entry.id === editingId.value) ?? null
})

const displayEntries = computed(() => {
  if (!editingId.value) return store.filteredEntries
  return store.filteredEntries.filter((entry) => entry.id !== editingId.value)
})

watch(
  () => store.filteredEntries,
  (list) => {
    if (!list.length) {
      editingId.value = null
      return
    }
    if (!editingId.value || !list.some((entry) => entry.id === editingId.value)) {
      editingId.value = list[0].id
    }
  },
  { immediate: true, deep: true }
)

watch(
  editingEntry,
  (entry) => {
    if (!entry) return
    form.sleep = sleepLabel(entry.sleep)
    form.stress = stressLabel(entry.stress)
    form.energy = energyLabel(entry.energy)
    form.hydration = `${String(entry.hydration).replace('.', ',')}L`
    form.mealsCount = `${entry.meals.length} repas`
    form.activity = `${entry.activityType} ${entry.activityDuration}min`
  },
  { immediate: true }
)

const applyFilter = (nextFilter: JournalFilter) => {
  store.setFilter({ type: nextFilter.type, month: nextFilter.month, date: nextFilter.date })
  showFilter.value = false
}

const resetFilter = () => {
  store.resetFilter()
  showFilter.value = false
}

const openInlineEdit = (id: string) => {
  editingId.value = id
}

const cancelInlineEdit = () => {
  const current = editingEntry.value
  if (!current) return
  form.sleep = sleepLabel(current.sleep)
  form.stress = stressLabel(current.stress)
  form.energy = energyLabel(current.energy)
  form.hydration = `${String(current.hydration).replace('.', ',')}L`
  form.mealsCount = `${current.meals.length} repas`
  form.activity = `${current.activityType} ${current.activityDuration}min`
}

const parseSleep = (value: string) => {
  const normalized = value.toLowerCase()
  const hMatch = normalized.match(/(\d+)[h]/)
  const mMatch = normalized.match(/(\d+)\s*min/)
  if (hMatch) {
    const h = Number(hMatch[1])
    const m = mMatch ? Number(mMatch[1]) : 0
    return h + m / 60
  }
  const raw = Number(normalized.replace(',', '.'))
  return Number.isFinite(raw) ? raw : 7
}

const parseStress = (value: string) => {
  const v = value.trim().toLowerCase()
  if (v.includes('élev') || v.includes('eleve')) return 8
  if (v.includes('faible')) return 3
  const n = Number(v.replace(',', '.'))
  return Number.isFinite(n) ? n : 5
}

const parseEnergy = (value: string) => {
  const v = value.trim().toLowerCase()
  if (v.includes('excellente')) return 9
  if (v.includes('faible')) return 4
  const n = Number(v.replace(',', '.'))
  return Number.isFinite(n) ? n : 7
}

const parseHydration = (value: string) => {
  const n = Number(value.replace(/[lL]/g, '').replace(',', '.').trim())
  return Number.isFinite(n) ? n : 1.5
}

const parseMeals = (value: string) => {
  const n = Number((value.match(/\d+/)?.[0] ?? '0'))
  return Math.max(0, n)
}

const saveInlineEdit = () => {
  const current = editingEntry.value
  if (!current) return

  const activityType = form.activity.trim().split(' ')[0] || 'Marche'
  const durationMatch = form.activity.match(/(\d+)/)

  store.updateEntry(current.id, {
    sleep: parseSleep(form.sleep),
    stress: parseStress(form.stress),
    energy: parseEnergy(form.energy),
    hydration: parseHydration(form.hydration),
    meals: Array.from({ length: parseMeals(form.mealsCount) }, () => ({ type: 'lunch', label: 'Repas' })),
    activityType,
    activityDuration: durationMatch ? Number(durationMatch[1]) : 30
  })
}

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
