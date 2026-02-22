<template>
  <div class="mx-auto max-w-[1320px] p-4 sm:p-6 lg:p-8">
    <div>
      <h2 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Nouvelle entrée</h2>
      <p class="mt-2 text-base text-slate-600">Remplissez votre journal quotidien</p>
    </div>

    <div class="mt-5 rounded-2xl border border-slate-300 bg-slate-100 p-4 sm:p-6">
      <StepIndicator :current="step" :steps="steps" />

      <div class="mt-6 space-y-6">
        <div v-if="step === 1" class="space-y-6">
          <div class="space-y-2">
            <div class="flex items-center justify-between text-xl font-semibold">
              <span>Sommeil <span aria-hidden="true">&#128522;</span></span>
              <span>{{ form.sleep }}h</span>
            </div>
            <input v-model.number="form.sleep" type="range" min="0" max="12" class="h-2 w-full cursor-pointer appearance-none rounded bg-blue-100 accent-blue-600" />
            <div class="flex justify-between text-sm text-slate-500"><span>0h</span><span>12h</span></div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between text-xl font-semibold">
              <span>Niveau de stress <span aria-hidden="true">&#128563;</span></span>
              <span>{{ form.stress }}/10</span>
            </div>
            <input v-model.number="form.stress" type="range" min="0" max="10" class="h-2 w-full cursor-pointer appearance-none rounded bg-violet-100 accent-violet-500" />
            <div class="flex justify-between text-sm text-slate-500"><span>Faible</span><span>Élevé</span></div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between text-xl font-semibold">
              <span>Niveau d'énergie <span aria-hidden="true">&#128522;</span></span>
              <span>{{ form.energy }}/10</span>
            </div>
            <input v-model.number="form.energy" type="range" min="0" max="10" class="h-2 w-full cursor-pointer appearance-none rounded bg-emerald-100 accent-emerald-500" />
            <div class="flex justify-between text-sm text-slate-500"><span>Faible</span><span>Excellente</span></div>
          </div>
        </div>

        <div v-else-if="step === 2" class="space-y-6">
          <div>
            <p class="text-xl font-semibold">Repas d'aujourd'hui</p>
            <div class="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <button
                v-for="item in meals"
                :key="item.id"
                type="button"
                class="rounded-xl border px-4 py-3 text-sm font-semibold"
                :class="form.selectedMeal === item.id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-300 bg-white text-slate-700'"
                @click="form.selectedMeal = item.id"
              >
                <div v-html="item.icon" />
                <div>{{ item.label }}</div>
              </button>
            </div>

            <div v-if="form.selectedMeal" class="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3">
              <div class="mb-2 flex items-center justify-between text-sm font-semibold">
                <span>Ajouter : {{ selectedMealLabel }}</span>
                <button type="button" @click="form.selectedMeal = ''">×</button>
              </div>
              <input v-model="mealDraft.label" type="text" class="w-full rounded-lg border border-blue-300 px-3 py-2 text-sm" placeholder="Ex: Oeufs + pain complet" />
              <input v-model.number="mealDraft.calories" type="number" min="0" class="mt-2 w-full rounded-lg border border-blue-300 px-3 py-2 text-sm" placeholder="Calories (optionnel)" />
              <button type="button" class="mt-3 w-full rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 py-2 text-sm font-semibold text-white disabled:opacity-50" :disabled="!mealDraft.label.trim()" @click="addMeal">Ajouter</button>
            </div>
          </div>

          <div>
            <p class="text-xl font-semibold">Apport en sucre</p>
            <div class="mt-3 grid grid-cols-3 gap-2">
              <button v-for="value in ['low', 'medium', 'high']" :key="value" type="button" class="rounded-xl border py-3 text-sm font-semibold" :class="form.sugar === value ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-300 bg-white'" @click="form.sugar = value">{{ sugarLabel[value] }}</button>
            </div>
          </div>

          <div>
            <p class="text-xl font-semibold">Caféine (tasses) <span aria-hidden="true">&#9749;</span></p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button v-for="cup in [0, 1, 2, 3, 4, 5]" :key="cup" type="button" class="rounded-lg px-4 py-2 text-sm font-semibold" :class="form.caffeine === cup ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-700'" @click="form.caffeine = cup">{{ cup }}</button>
            </div>
          </div>

          <div>
            <p class="text-xl font-semibold">Hydratation <span aria-hidden="true">&#128167;</span></p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button v-for="amount in [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]" :key="amount" type="button" class="rounded-lg px-4 py-2 text-sm font-semibold" :class="form.hydration === amount ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700'" @click="form.hydration = amount">{{ amount }} L</button>
            </div>
            <div class="mt-3 flex items-center gap-2">
              <input v-model.number="form.customHydration" type="number" step="0.1" min="0" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" placeholder="Autre quantité (ex: 2.2)" />
              <button type="button" class="rounded-lg bg-slate-200 px-3 py-2 text-sm font-semibold" @click="applyCustomHydration">L</button>
            </div>
          </div>
        </div>

        <div v-else class="space-y-6">
          <div>
            <label class="text-xl font-semibold" for="activity">Type d'activité</label>
            <select id="activity" v-model="form.activityType" class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm">
              <option disabled value="">Sélectionnez une activité</option>
              <option v-for="item in activities" :key="item" :value="item">{{ item }}</option>
            </select>
          </div>

          <div>
            <label class="text-xl font-semibold" for="duration">Durée (minutes)</label>
            <input id="duration" v-model.number="form.activityDuration" type="number" min="0" class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm" />
          </div>

          <div>
            <p class="text-xl font-semibold">Intensité</p>
            <div class="mt-3 grid grid-cols-3 gap-2">
              <button v-for="value in ['light', 'medium', 'high']" :key="value" type="button" class="rounded-xl border py-3 text-sm font-semibold" :class="form.intensity === value ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-white'" @click="form.intensity = value">{{ intensityLabel[value] }}</button>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <button type="button" class="flex items-center justify-between rounded-xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-700" @click="form.tobacco = !form.tobacco"><span>Tabac</span><span>{{ form.tobacco ? 'ON' : 'OFF' }}</span></button>
            <button type="button" class="flex items-center justify-between rounded-xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-700" @click="form.alcohol = !form.alcohol"><span>Alcool</span><span>{{ form.alcohol ? 'ON' : 'OFF' }}</span></button>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 flex items-center justify-between">
      <button type="button" class="rounded-xl border px-5 py-3 text-sm font-semibold" :class="step === 1 ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400' : 'border-slate-300 bg-white text-slate-700'" :disabled="step === 1" @click="goPrev">‹ Précédent</button>
      <button v-if="step < 3" type="button" class="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white" @click="goNext">Suivant ›</button>
      <button v-else type="button" class="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white" @click="save">✓ Enregistrer la journée</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import StepIndicator from '../components/StepIndicator.vue'
import { useJournalStore, type MealItem } from '../stores/journal'

const router = useRouter()
const store = useJournalStore()

const steps = [
  { id: 1, label: 'Corps & énergie' },
  { id: 2, label: 'Nutrition' },
  { id: 3, label: 'Habitudes & sport' }
]

const meals = [
  { id: 'breakfast', label: 'Petit déjeuner', icon: '&#127749;' },
  { id: 'lunch', label: 'Déjeuner', icon: '&#127869;' },
  { id: 'dinner', label: 'Dîner', icon: '&#127769;' },
  { id: 'snack', label: 'Snacks', icon: '&#127813;' }
] as const

const activities = ['Course', 'Marche', 'Yoga', 'Vélo', 'Renforcement']
const sugarLabel = { low: 'Faible', medium: 'Modéré', high: 'Élevé' }
const intensityLabel = { light: 'Légère', medium: 'Modérée', high: 'Intense' }

const step = ref(1)
const mealDraft = reactive({ label: '', calories: null as number | null })

const form = reactive({
  sleep: 7,
  stress: 5,
  energy: 7,
  selectedMeal: '' as '' | 'breakfast' | 'lunch' | 'dinner' | 'snack',
  sugar: 'medium' as 'low' | 'medium' | 'high',
  caffeine: 2,
  hydration: 1.5,
  customHydration: null as number | null,
  meals: [] as MealItem[],
  activityType: '',
  activityDuration: 30,
  intensity: 'medium' as 'light' | 'medium' | 'high',
  tobacco: false,
  alcohol: false
})

const selectedMealLabel = computed(() => meals.find((item) => item.id === form.selectedMeal)?.label ?? '')

const addMeal = () => {
  if (!form.selectedMeal || !mealDraft.label.trim()) return

  form.meals.push({
    type: form.selectedMeal,
    label: mealDraft.label.trim(),
    calories: mealDraft.calories
  })

  mealDraft.label = ''
  mealDraft.calories = null
}

const applyCustomHydration = () => {
  if (typeof form.customHydration === 'number' && form.customHydration > 0) {
    form.hydration = Number(form.customHydration)
  }
}

const goNext = () => {
  step.value = Math.min(3, step.value + 1)
}

const goPrev = () => {
  step.value = Math.max(1, step.value - 1)
}

const save = () => {
  store.addEntry({
    sleep: Number(form.sleep),
    stress: Number(form.stress),
    energy: Number(form.energy),
    sugar: form.sugar,
    caffeine: Number(form.caffeine),
    hydration: Number(form.hydration),
    meals: [...form.meals],
    activityType: form.activityType || 'Marche',
    activityDuration: Number(form.activityDuration) || 30,
    intensity: form.intensity,
    tobacco: form.tobacco,
    alcohol: form.alcohol
  })

  router.push({ name: 'journal-home' })
}
</script>

