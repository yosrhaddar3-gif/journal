import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export type FilterType =
  | 'all'
  | 'date'
  | 'month'
  | 'nutrition'
  | 'hydration'
  | 'sleep'
  | 'stress'
  | 'energy'
  | 'activity'

export interface MealItem {
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  label: string
  calories?: number | null
}

export interface JournalEntry {
  id: string
  dateIso: string
  dateLabel: string
  sleep: number
  stress: number
  energy: number
  sugar: 'low' | 'medium' | 'high'
  caffeine: number
  hydration: number
  meals: MealItem[]
  activityType: string
  activityDuration: number
  intensity: 'light' | 'medium' | 'high'
  tobacco: boolean
  alcohol: boolean
}

export interface JournalFilter {
  type: FilterType
  month: string
  date: string
}

export const useJournalStore = defineStore('journal', () => {
  const entries = ref<JournalEntry[]>([
    {
      id: 'e-19',
      dateIso: '2026-02-19',
      dateLabel: 'jeudi 19 février',
      sleep: 7.5,
      stress: 5,
      energy: 7,
      sugar: 'medium',
      caffeine: 2,
      hydration: 2,
      meals: [
        { type: 'breakfast', label: 'Oeufs + pain complet', calories: 420 },
        { type: 'lunch', label: 'Poulet + riz', calories: 620 },
        { type: 'dinner', label: 'Soupe + salade', calories: 320 }
      ],
      activityType: 'Course',
      activityDuration: 30,
      intensity: 'medium',
      tobacco: false,
      alcohol: false
    },
    {
      id: 'e-18',
      dateIso: '2026-02-18',
      dateLabel: 'mercredi 18 février',
      sleep: 6.75,
      stress: 8,
      energy: 4,
      sugar: 'high',
      caffeine: 3,
      hydration: 1.5,
      meals: [
        { type: 'breakfast', label: 'Cafe + biscuit', calories: 200 },
        { type: 'dinner', label: 'Pates', calories: 550 }
      ],
      activityType: 'Marche',
      activityDuration: 20,
      intensity: 'light',
      tobacco: false,
      alcohol: false
    },
    {
      id: 'e-17',
      dateIso: '2026-02-17',
      dateLabel: 'mardi 17 février',
      sleep: 8,
      stress: 2,
      energy: 9,
      sugar: 'low',
      caffeine: 1,
      hydration: 2.5,
      meals: [
        { type: 'breakfast', label: 'Porridge', calories: 300 },
        { type: 'lunch', label: 'Poisson + légumes', calories: 500 },
        { type: 'dinner', label: 'Bol quinoa', calories: 410 },
        { type: 'snack', label: 'Fruits secs', calories: 180 }
      ],
      activityType: 'Yoga',
      activityDuration: 45,
      intensity: 'medium',
      tobacco: false,
      alcohol: false
    },
    {
      id: 'e-16',
      dateIso: '2026-02-16',
      dateLabel: 'lundi 16 février',
      sleep: 7.25,
      stress: 5,
      energy: 7,
      sugar: 'medium',
      caffeine: 2,
      hydration: 2,
      meals: [
        { type: 'breakfast', label: 'Toast + avocat', calories: 380 },
        { type: 'lunch', label: 'Salade composee', calories: 430 },
        { type: 'dinner', label: 'Omelette', calories: 310 }
      ],
      activityType: 'Velo',
      activityDuration: 40,
      intensity: 'medium',
      tobacco: false,
      alcohol: false
    }
  ])

  const filter = ref<JournalFilter>({
    type: 'all',
    month: '',
    date: ''
  })

  const latestEntry = computed(() => entries.value[0])

  const filteredEntries = computed(() => {
    const f = filter.value

    if (f.type === 'all' || f.type === 'sleep' || f.type === 'stress' || f.type === 'energy') {
      return entries.value
    }

    if (f.type === 'nutrition') {
      return entries.value.filter((entry) => entry.meals.length > 0)
    }

    if (f.type === 'hydration') {
      return entries.value.filter((entry) => entry.hydration > 0)
    }

    if (f.type === 'activity') {
      return entries.value.filter((entry) => Boolean(entry.activityType))
    }

    if (f.type === 'month') {
      if (!f.month) return []
      return entries.value.filter((entry) => entry.dateIso.startsWith(f.month))
    }

    if (f.type === 'date') {
      if (!f.date) return []
      return entries.value.filter((entry) => entry.dateIso === f.date)
    }

    return entries.value
  })

  const getById = (id: string) => entries.value.find((entry) => entry.id === id)

  const addEntry = (entry: Omit<JournalEntry, 'id' | 'dateIso' | 'dateLabel'>) => {
    const now = new Date()
    const dateIso = now.toISOString().slice(0, 10)
    const dateLabel = now.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })

    entries.value.unshift({
      ...entry,
      id: `e-${Date.now()}`,
      dateIso,
      dateLabel
    })
  }

  const updateEntry = (id: string, patch: Partial<JournalEntry>) => {
    const index = entries.value.findIndex((entry) => entry.id === id)
    if (index === -1) return

    entries.value[index] = {
      ...entries.value[index],
      ...patch
    }
  }

  const deleteEntry = (id: string) => {
    entries.value = entries.value.filter((entry) => entry.id !== id)
  }

  const setFilter = (nextFilter: JournalFilter) => {
    filter.value = nextFilter
  }

  const resetFilter = () => {
    filter.value = {
      type: 'all',
      month: '',
      date: ''
    }
  }

  return {
    entries,
    filter,
    latestEntry,
    filteredEntries,
    getById,
    addEntry,
    updateEntry,
    deleteEntry,
    setFilter,
    resetFilter
  }
})

