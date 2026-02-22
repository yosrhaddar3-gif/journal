<template>
  <div class="bg-white rounded-2xl shadow p-6">
    <div class="flex items-center justify-between gap-4">
      <h3 class="text-xl font-semibold">Nouveau journal</h3>
      <div class="text-sm text-gray-500">Ã‰tape {{ step }}/3</div>
    </div>

    <div class="mt-6">
      <!-- Step 1 -->
      <div v-if="step === 1" class="space-y-4">
        <p class="text-gray-600">Sommeil, stress, Ã©nergie</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="text-sm font-medium text-gray-700">Sommeil (heures)</label>
            <input v-model.number="form.sleep" type="number" min="0" class="mt-2 w-full border rounded-lg px-3 py-2" />
          </div>

          <div>
            <label class="text-sm font-medium text-gray-700">Stress (0-10)</label>
            <input v-model.number="form.stress" type="number" min="0" max="10" class="mt-2 w-full border rounded-lg px-3 py-2" />
          </div>

          <div>
            <label class="text-sm font-medium text-gray-700">Ã‰nergie (0-10)</label>
            <input v-model.number="form.energy" type="number" min="0" max="10" class="mt-2 w-full border rounded-lg px-3 py-2" />
          </div>
        </div>
      </div>

      <!-- Step 2 -->
      <div v-else-if="step === 2" class="space-y-4">
        <p class="text-gray-600">Nutrition & hydratation</p>

        <div>
          <label class="text-sm font-medium text-gray-700">Repas (texte libre)</label>
          <textarea v-model="form.meals" rows="4" class="mt-2 w-full border rounded-lg px-3 py-2" placeholder="Petit-dÃ©j, dÃ©jeuner, dÃ®ner, snacks..."></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-gray-700">Sucre</label>
            <select v-model="form.sugar" class="mt-2 w-full border rounded-lg px-3 py-2">
              <option value="low">Faible</option>
              <option value="medium">Moyen</option>
              <option value="high">Ã‰levÃ©</option>
            </select>
          </div>

          <div>
            <label class="text-sm font-medium text-gray-700">Hydratation (L)</label>
            <input v-model.number="form.hydration" type="number" step="0.1" min="0" class="mt-2 w-full border rounded-lg px-3 py-2" />
          </div>
        </div>
      </div>

      <!-- Step 3 -->
      <div v-else class="space-y-4">
        <p class="text-gray-600">ActivitÃ©</p>

        <div>
          <label class="text-sm font-medium text-gray-700">ActivitÃ© (texte libre)</label>
          <input v-model="form.activity" class="mt-2 w-full border rounded-lg px-3 py-2" placeholder="Ex: 30 min marche, sport..." />
        </div>

        <div class="bg-gray-50 border rounded-xl p-4">
          <h4 class="font-semibold">RÃ©sumÃ©</h4>
          <ul class="mt-2 text-sm text-gray-700 space-y-1">
            <li>Sommeil: {{ form.sleep }}h</li>
            <li>Stress: {{ form.stress }}/10</li>
            <li>Ã‰nergie: {{ form.energy }}/10</li>
            <li>Sucre: {{ sugarLabel }}</li>
            <li>Hydratation: {{ form.hydration }} L</li>
            <li>ActivitÃ©: {{ form.activity || "â€”" }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mt-6 flex items-center justify-between">
      <button class="px-4 py-2 rounded-lg border disabled:opacity-40" :disabled="step === 1" @click="prev">
        â† PrÃ©cÃ©dent
      </button>

      <div class="flex gap-2">
        <button v-if="step < 3" class="px-4 py-2 rounded-lg bg-indigo-600 text-white" @click="next">
          Suivant â†’
        </button>
        <button v-else class="px-4 py-2 rounded-lg bg-emerald-600 text-white" @click="submit">
          Terminer âœ“
        </button>
      </div>
    </div>

    <div v-if="saved" class="mt-4 text-sm text-emerald-700">
      EntrÃ©e enregistrÃ©e (exemple). Tu peux brancher une API ou un store (Pinia) ensuite.
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const step = ref(1);
const saved = ref(false);

const form = ref({
  sleep: 7,
  stress: 5,
  energy: 7,
  meals: "",
  sugar: "medium",
  hydration: 1.5,
  activity: "",
});

const sugarLabel = computed(() => {
  if (form.value.sugar === "low") return "Faible";
  if (form.value.sugar === "high") return "Ã‰levÃ©";
  return "Moyen";
});

function next() {
  saved.value = false;
  if (step.value < 3) step.value += 1;
}

function prev() {
  saved.value = false;
  if (step.value > 1) step.value -= 1;
}

function submit() {
  // Exemple: ici tu peux envoyer vers backend / localStorage
  saved.value = true;
  step.value = 1;
}
</script>

