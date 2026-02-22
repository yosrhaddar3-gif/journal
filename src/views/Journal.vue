<template>
  <div class="mx-auto max-w-[1300px] p-4 sm:p-6 lg:p-8">
    <section v-if="view==='overview'" class="space-y-6">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 class="text-4xl font-bold">Journal quotidien</h2>
          <p class="text-slate-600">Suivez votre bien-etre au quotidien</p>
        </div>
        <button class="rounded-xl border bg-white px-5 py-2 font-semibold" @click="view='history'">Voir l'historique</button>
      </div>
      <div class="grid gap-6 lg:grid-cols-2">
        <button class="rounded-2xl border border-blue-200 bg-slate-200 p-8 text-left" @click="view='new'">
          <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-3xl text-white">+</div>
          <h3 class="text-4xl font-bold">Nouvelle entree</h3>
          <p class="mt-2 text-xl text-slate-700">Enregistrez les donnees d'aujourd'hui</p>
        </button>
        <div class="rounded-2xl border bg-slate-100 p-8">
          <h3 class="text-4xl font-bold">Derniere entree</h3>
          <div class="mt-5 space-y-2 text-lg">
            <div class="flex justify-between border-b pb-2"><span>Date</span><b>{{ latest.dateLabel }}</b></div>
            <div class="flex justify-between border-b pb-2"><span>Sommeil</span><b>{{ sleepText(latest.sleep) }}</b></div>
            <div class="flex justify-between border-b pb-2"><span>Stress</span><b>{{ stressText(latest.stress) }}</b></div>
            <div class="flex justify-between"><span>Energie</span><b>{{ energyText(latest.energy) }}</b></div>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="view==='new'" class="space-y-5">
      <div>
        <h2 class="text-4xl font-bold">Nouvelle entree</h2>
        <p class="text-slate-600">Remplissez votre journal quotidien</p>
      </div>
      <div class="rounded-2xl border bg-slate-100 p-4 sm:p-6">
        <div class="mb-4 flex items-center gap-2">
          <template v-for="(s,i) in steps" :key="s.id">
            <div class="flex items-center gap-2"><div class="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" :class="step>=s.id?'bg-blue-600 text-white':'bg-slate-200 text-slate-500'">{{ step>s.id ? 'OK' : s.id }}</div><span class="text-xs font-semibold">{{ s.label }}</span></div>
            <div v-if="i<2" class="h-0.5 flex-1" :class="step>s.id?'bg-blue-600':'bg-slate-300'"></div>
          </template>
        </div>

        <div v-if="step===1" class="space-y-4">
          <label class="block"><div class="mb-1 flex justify-between font-semibold"><span>Sommeil</span><span>{{ form.sleep }}h</span></div><input v-model.number="form.sleep" type="range" min="0" max="12" class="w-full accent-blue-600"/></label>
          <label class="block"><div class="mb-1 flex justify-between font-semibold"><span>Niveau de stress</span><span>{{ form.stress }}/10</span></div><input v-model.number="form.stress" type="range" min="0" max="10" class="w-full accent-violet-500"/></label>
          <label class="block"><div class="mb-1 flex justify-between font-semibold"><span>Niveau d'energie</span><span>{{ form.energy }}/10</span></div><input v-model.number="form.energy" type="range" min="0" max="10" class="w-full accent-emerald-500"/></label>
        </div>

        <div v-else-if="step===2" class="space-y-4">
          <div>
            <p class="font-semibold">Repas d'aujourd'hui</p>
            <div class="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
              <button v-for="m in mealTypes" :key="m.id" class="rounded-xl border p-2 text-sm" :class="form.selectedMeal===m.id?'border-blue-500 bg-blue-50':'bg-white'" @click="form.selectedMeal=m.id">{{ m.label }}</button>
            </div>
            <div v-if="form.selectedMeal" class="mt-2 rounded-xl border border-blue-200 bg-blue-50 p-3">
              <input v-model="mealDraft.label" class="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Ex: Oeufs + pain complet"/>
              <input v-model.number="mealDraft.cal" type="number" min="0" class="mt-2 w-full rounded-lg border px-3 py-2 text-sm" placeholder="Calories (optionnel)"/>
              <button class="mt-2 w-full rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 py-2 text-sm font-semibold text-white" :disabled="!mealDraft.label" @click="addMeal">Ajouter</button>
            </div>
          </div>
          <div><p class="font-semibold">Apport en sucre</p><div class="mt-2 grid grid-cols-3 gap-2"><button v-for="v in ['low','medium','high']" :key="v" class="rounded-xl border py-2 text-sm font-semibold" :class="form.sugar===v?'border-blue-600 bg-blue-50 text-blue-700':'bg-white'" @click="form.sugar=v">{{ sugarLabel[v] }}</button></div></div>
          <div><p class="font-semibold">Cafeine (tasses)</p><div class="mt-2 flex flex-wrap gap-2"><button v-for="c in [0,1,2,3,4,5]" :key="c" class="rounded-lg px-3 py-2 text-sm font-semibold" :class="form.caffeine===c?'bg-orange-500 text-white':'bg-slate-200'" @click="form.caffeine=c">{{ c }}</button></div></div>
          <div><p class="font-semibold">Hydratation</p><div class="mt-2 flex flex-wrap gap-2"><button v-for="h in [0.5,1,1.5,2,2.5,3,3.5,4]" :key="h" class="rounded-lg px-3 py-2 text-sm font-semibold" :class="form.hydration===h?'bg-sky-600 text-white':'bg-slate-200'" @click="form.hydration=h">{{ h }} L</button></div><div class="mt-2 flex gap-2"><input v-model.number="form.customHydration" type="number" step="0.1" min="0" class="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Autre quantite"/><button class="rounded-lg bg-slate-200 px-3" @click="useCustomHydration">L</button></div></div>
        </div>

        <div v-else class="space-y-4">
          <div><label class="font-semibold">Type d'activite</label><select v-model="form.activityType" class="mt-2 w-full rounded-lg border bg-white px-3 py-2 text-sm"><option disabled value="">Selectionnez une activite</option><option v-for="a in activities" :key="a" :value="a">{{ a }}</option></select></div>
          <div><label class="font-semibold">Duree (minutes)</label><input v-model.number="form.activityDuration" type="number" min="0" class="mt-2 w-full rounded-lg border bg-white px-3 py-2 text-sm"/></div>
          <div><p class="font-semibold">Intensite</p><div class="mt-2 grid grid-cols-3 gap-2"><button v-for="l in ['light','medium','high']" :key="l" class="rounded-xl border py-2 text-sm font-semibold" :class="form.intensity===l?'border-emerald-500 bg-emerald-50 text-emerald-700':'bg-white'" @click="form.intensity=l">{{ intensityLabel[l] }}</button></div></div>
          <div class="grid gap-2 sm:grid-cols-2"><button class="rounded-xl bg-slate-200 px-4 py-2 text-sm font-semibold" @click="form.tobacco=!form.tobacco">Tabac: {{ form.tobacco ? 'Oui' : 'Non' }}</button><button class="rounded-xl bg-slate-200 px-4 py-2 text-sm font-semibold" @click="form.alcohol=!form.alcohol">Alcool: {{ form.alcohol ? 'Oui' : 'Non' }}</button></div>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <button class="rounded-xl border px-5 py-2 text-sm font-semibold" :disabled="step===1" :class="step===1?'opacity-40':'bg-white'" @click="step--">Precedent</button>
        <button v-if="step<3" class="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2 text-sm font-semibold text-white" @click="step++">Suivant</button>
        <button v-else class="rounded-xl bg-emerald-600 px-6 py-2 text-sm font-semibold text-white" @click="save">Enregistrer la journee</button>
      </div>
    </section>

    <section v-else class="space-y-4">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div><h2 class="text-4xl font-bold">Historique du journal</h2><p class="text-slate-600">Consultez et modifiez vos entrees passees</p></div>
        <div class="flex gap-2"><button class="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white" @click="showFilter=true">Filtrer</button><button class="rounded-xl border bg-white px-4 py-2 text-sm font-semibold" @click="view='overview'">Retour</button></div>
      </div>
      <div v-if="filterType!=='all'" class="flex items-center gap-3 text-sm"><span class="text-slate-500">Filtre actif :</span><span class="rounded-full bg-blue-600 px-3 py-1 font-semibold text-white">{{ filterName }}</span><button class="font-semibold text-slate-500 underline" @click="resetFilter">Reinitialiser filtre</button></div>
      <div class="space-y-3">
        <article v-for="e in filtered" :key="e.id" class="rounded-2xl border bg-slate-50 p-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-4 text-sm text-slate-600"><span>{{ e.dateLabel }}</span><span>Sommeil: <b class="text-slate-900">{{ sleepText(e.sleep) }}</b></span><span>Stress: <b class="text-slate-900">{{ stressText(e.stress) }}</b></span><span>Energie: <b class="text-slate-900">{{ energyText(e.energy) }}</b></span><span>Repas: <b class="text-slate-900">{{ e.meals.length }} repas</b></span><span>Hydratation: <b class="text-slate-900">{{ e.hydration }}L</b></span><span>Activite: <b class="text-slate-900">{{ e.activityType }} {{ e.activityDuration }}min</b></span></div>
              <div v-if="editingId===e.id" class="mt-3 rounded-xl border bg-white p-3"><div class="grid gap-2 md:grid-cols-2"><input v-model.number="edit.sleep" type="number" min="0" max="12" class="rounded-lg border px-3 py-2 text-sm" placeholder="Sommeil"/><input v-model.number="edit.stress" type="number" min="0" max="10" class="rounded-lg border px-3 py-2 text-sm" placeholder="Stress"/><input v-model.number="edit.energy" type="number" min="0" max="10" class="rounded-lg border px-3 py-2 text-sm" placeholder="Energie"/><input v-model.number="edit.hydration" type="number" step="0.1" min="0" class="rounded-lg border px-3 py-2 text-sm" placeholder="Hydratation"/><input v-model.number="edit.mealsCount" type="number" min="0" class="rounded-lg border px-3 py-2 text-sm" placeholder="Repas"/><input v-model="edit.activity" class="rounded-lg border px-3 py-2 text-sm" placeholder="Activite"/></div><div class="mt-3 flex gap-2"><button class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white" @click="saveEdit(e.id)">Enregistrer</button><button class="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold" @click="editingId=null">Annuler</button></div></div>
            </div>
            <div class="flex gap-3"><button class="text-slate-500" @click="openEdit(e)">Edit</button><button class="text-pink-500" @click="remove(e.id)">Suppr</button></div>
          </div>
        </article>
      </div>
    </section>

    <div v-if="showFilter" class="fixed inset-0 z-40 bg-black/35 p-4" @click.self="showFilter=false">
      <div class="mx-auto mt-8 w-full max-w-xl rounded-2xl bg-white p-4"><div class="mb-3 flex items-center justify-between"><h3 class="text-xl font-bold">Filtrer l'historique</h3><button @click="showFilter=false">x</button></div><div class="grid gap-2 sm:grid-cols-2"><button v-for="f in filters" :key="f.id" class="rounded-xl border px-3 py-2 text-left text-sm font-semibold" :class="draft.type===f.id?'border-blue-500 bg-blue-50':'bg-white'" @click="draft.type=f.id">{{ f.label }}</button></div><div v-if="draft.type==='month'" class="mt-3"><input v-model="draft.month" type="month" class="w-full rounded-lg border px-3 py-2 text-sm"/></div><div v-if="draft.type==='date'" class="mt-3"><input v-model="draft.date" type="date" class="w-full rounded-lg border px-3 py-2 text-sm"/></div><div class="mt-3 flex gap-2"><button class="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white" @click="applyFilter">Appliquer</button><button class="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500" @click="resetFilter">Reinitialiser</button></div></div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

const view = ref('overview')
const step = ref(1)
const showFilter = ref(false)
const editingId = ref(null)
const steps = [{id:1,label:'Corps & energie'},{id:2,label:'Nutrition'},{id:3,label:'Habitudes & sport'}]
const mealTypes = [{id:'breakfast',label:'Petit dejeuner'},{id:'lunch',label:'Dejeuner'},{id:'dinner',label:'Diner'},{id:'snack',label:'Snacks'}]
const activities = ['Course','Marche','Yoga','Velo','Renforcement']
const sugarLabel = { low:'Faible', medium:'Modere', high:'Eleve' }
const intensityLabel = { light:'Legere', medium:'Moderee', high:'Intense' }
const filters = [{id:'all',label:'Toutes les donnees'},{id:'date',label:'Par date'},{id:'month',label:'Par mois'},{id:'nutrition',label:'Nutrition'},{id:'hydration',label:'Hydratation'},{id:'activity',label:'Activites'},{id:'sleep',label:'Sommeil'},{id:'stress',label:'Stress'},{id:'energy',label:'Energie'}]

const entries = ref([
  { id:'e1', dateIso:'2026-02-19', dateLabel:'jeudi 19 fevrier', sleep:7.5, stress:5, energy:7, hydration:2, meals:[{}, {}, {}], activityType:'Course', activityDuration:30 },
  { id:'e2', dateIso:'2026-02-18', dateLabel:'mercredi 18 fevrier', sleep:6.75, stress:8, energy:4, hydration:1.5, meals:[{}, {}], activityType:'Marche', activityDuration:20 },
  { id:'e3', dateIso:'2026-02-17', dateLabel:'mardi 17 fevrier', sleep:8, stress:2, energy:9, hydration:2.5, meals:[{}, {}, {}, {}], activityType:'Yoga', activityDuration:45 },
  { id:'e4', dateIso:'2026-02-16', dateLabel:'lundi 16 fevrier', sleep:7.25, stress:5, energy:7, hydration:2, meals:[{}, {}, {}], activityType:'Velo', activityDuration:40 }
])

const makeForm = () => ({ sleep:7, stress:5, energy:7, selectedMeal:'', sugar:'medium', caffeine:2, hydration:1.5, customHydration:null, meals:[], activityType:'', activityDuration:30, intensity:'medium', tobacco:false, alcohol:false })
const form = reactive(makeForm())
const mealDraft = reactive({ label:'', cal:null })
const edit = reactive({ sleep:7, stress:5, energy:7, hydration:1.5, mealsCount:3, activity:'Course 30min' })
const filterType = ref('all')
const filterMonth = ref('')
const filterDate = ref('')
const draft = reactive({ type:'all', month:'', date:'' })

const latest = computed(() => entries.value[0] || { dateLabel:"Aujourd'hui", sleep:7, stress:5, energy:7 })
const filterName = computed(() => filters.find(f => f.id===filterType.value)?.label || 'Toutes les donnees')
const filtered = computed(() => {
  if (filterType.value === 'month') return filterMonth.value ? entries.value.filter(e => e.dateIso.startsWith(filterMonth.value)) : []
  if (filterType.value === 'date') return filterDate.value ? entries.value.filter(e => e.dateIso === filterDate.value) : []
  if (filterType.value === 'nutrition') return entries.value.filter(e => e.meals.length)
  if (filterType.value === 'hydration') return entries.value.filter(e => e.hydration > 0)
  if (filterType.value === 'activity') return entries.value.filter(e => !!e.activityType)
  return entries.value
})

const sleepText = h => { const hh=Math.floor(h); const mm=Math.round((h-hh)*60); return mm?`${hh}h ${mm}min`:`${hh}h` }
const stressText = v => v>=8?'Eleve':v<=3?'Faible':'Modere'
const energyText = v => v>=8?'Excellente':v<=4?'Faible':'Bonne'

const addMeal = () => { form.meals.push({ label: mealDraft.label, cal: mealDraft.cal }); mealDraft.label=''; mealDraft.cal=null }
const useCustomHydration = () => { if (typeof form.customHydration === 'number' && form.customHydration > 0) form.hydration = Number(form.customHydration) }
const save = () => { const d=new Date(); entries.value.unshift({ id:`e${Date.now()}`, dateIso:d.toISOString().slice(0,10), dateLabel:d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}), sleep:Number(form.sleep), stress:Number(form.stress), energy:Number(form.energy), hydration:Number(form.hydration), meals:[...form.meals], activityType:form.activityType||'Marche', activityDuration:Number(form.activityDuration)||30 }); Object.assign(form, makeForm()); step.value=1; view.value='overview' }
const openEdit = e => { editingId.value=e.id; edit.sleep=e.sleep; edit.stress=e.stress; edit.energy=e.energy; edit.hydration=e.hydration; edit.mealsCount=e.meals.length; edit.activity=`${e.activityType} ${e.activityDuration}min` }
const saveEdit = id => { const i=entries.value.findIndex(e => e.id===id); if (i<0) return; entries.value[i].sleep=Number(edit.sleep); entries.value[i].stress=Number(edit.stress); entries.value[i].energy=Number(edit.energy); entries.value[i].hydration=Number(edit.hydration); entries.value[i].meals=Array.from({length:Math.max(0,Number(edit.mealsCount)||0)},()=>({})); const m=String(edit.activity).match(/(\d+)/); const n=String(edit.activity).split(' ')[0]; entries.value[i].activityType=n||entries.value[i].activityType; if(m) entries.value[i].activityDuration=Number(m[1]); editingId.value=null }
const remove = id => { entries.value = entries.value.filter(e => e.id !== id) }
const applyFilter = () => { filterType.value=draft.type; filterMonth.value=draft.month; filterDate.value=draft.date; showFilter.value=false }
const resetFilter = () => { filterType.value='all'; filterMonth.value=''; filterDate.value=''; draft.type='all'; draft.month=''; draft.date=''; showFilter.value=false }
</script>

