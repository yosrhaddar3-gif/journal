<template>
  <div class="space-y-6">
    <div class="bg-white p-6 rounded-xl shadow">
      <div class="flex items-center justify-between gap-4">
        <h3 class="text-xl font-semibold">Historique</h3>

        <div class="flex items-center gap-2">
          <select v-model="filter" class="border rounded-lg px-3 py-2 text-sm">
            <option value="all">Tous</option>
            <option value="sleep">Sommeil</option>
            <option value="stress">Stress</option>
            <option value="energy">Ã‰nergie</option>
            <option value="nutrition">Nutrition</option>
            <option value="hydration">Hydratation</option>
            <option value="activity">ActivitÃ©</option>
          </select>

          <button
            class="px-3 py-2 rounded-lg text-sm border hover:bg-gray-50"
            @click="showAdd = true"
          >
            + Ajouter
          </button>
        </div>
      </div>

      <p class="text-gray-600 mt-2">
        Version simplifiÃ©e. Tu peux coller ici toute la logique avancÃ©e (Ã©dition, suppression, filtres par date/mois) si tu veux du 1:1.
      </p>
    </div>

    <!-- Entries -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div
        v-for="e in filteredEntries"
        :key="e.id"
        class="bg-white p-5 rounded-xl shadow"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-sm text-gray-500">{{ e.date }}</p>
            <p class="font-semibold mt-1">Sommeil: <span class="text-gray-700">{{ e.sleep }}</span></p>
            <p class="font-semibold">Stress: <span class="text-gray-700">{{ e.stress }}</span></p>
            <p class="font-semibold">Ã‰nergie: <span class="text-gray-700">{{ e.energy }}</span></p>
            <p v-if="e.meals" class="text-gray-700 mt-2"><span class="font-semibold">Repas:</span> {{ e.meals }}</p>
            <p v-if="e.hydration" class="text-gray-700"><span class="font-semibold">Hydratation:</span> {{ e.hydration }}</p>
            <p v-if="e.activity" class="text-gray-700"><span class="font-semibold">ActivitÃ©:</span> {{ e.activity }}</p>
          </div>

          <div class="flex gap-2">
            <button class="px-3 py-1.5 text-sm rounded-lg border hover:bg-gray-50" @click="startEdit(e)">Ã‰diter</button>
            <button class="px-3 py-1.5 text-sm rounded-lg border hover:bg-gray-50" @click="remove(e.id)">Suppr.</button>
          </div>
        </div>

        <!-- Inline edit -->
        <div v-if="editingId === e.id" class="mt-4 border-t pt-4 space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input v-model="editForm.sleep" class="border rounded-lg px-3 py-2" placeholder="Sommeil" />
            <input v-model="editForm.stress" class="border rounded-lg px-3 py-2" placeholder="Stress" />
            <input v-model="editForm.energy" class="border rounded-lg px-3 py-2" placeholder="Ã‰nergie" />
          </div>
          <div class="flex gap-2">
            <button class="px-4 py-2 rounded-lg bg-indigo-600 text-white" @click="save()">Enregistrer</button>
            <button class="px-4 py-2 rounded-lg border" @click="cancel()">Annuler</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add modal (simple) -->
    <div v-if="showAdd" class="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">
        <div class="flex items-start justify-between">
          <h4 class="text-lg font-semibold">Ajouter une entrÃ©e</h4>
          <button class="text-gray-500 hover:text-gray-700" @click="showAdd = false">âœ•</button>
        </div>

        <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input v-model="newEntry.sleep" class="border rounded-lg px-3 py-2" placeholder="Sommeil" />
          <input v-model="newEntry.stress" class="border rounded-lg px-3 py-2" placeholder="Stress" />
          <input v-model="newEntry.energy" class="border rounded-lg px-3 py-2" placeholder="Ã‰nergie" />
        </div>

        <div class="mt-4 flex justify-end gap-2">
          <button class="px-4 py-2 rounded-lg border" @click="showAdd = false">Annuler</button>
          <button class="px-4 py-2 rounded-lg bg-indigo-600 text-white" @click="add()">Ajouter</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const filter = ref("all");
const showAdd = ref(false);

const entries = ref([
  {
    id: "1",
    date: "Lundi 22 janvier 2026",
    sleep: "7h",
    stress: "5/10",
    energy: "7/10",
    meals: "Petit-dÃ©j Ã©quilibrÃ©, dÃ©jeuner lÃ©ger",
    hydration: "1.5 L",
    activity: "30 min marche",
  },
  {
    id: "2",
    date: "Dimanche 21 janvier 2026",
    sleep: "6h",
    stress: "6/10",
    energy: "6/10",
    hydration: "1.2 L",
  },
]);

const filteredEntries = computed(() => {
  if (filter.value === "all") return entries.value;
  if (filter.value === "sleep" || filter.value === "stress" || filter.value === "energy") return entries.value;
  if (filter.value === "nutrition") return entries.value.filter(e => !!e.meals);
  if (filter.value === "hydration") return entries.value.filter(e => !!e.hydration);
  if (filter.value === "activity") return entries.value.filter(e => !!e.activity);
  return entries.value;
});

const editingId = ref(null);
const editForm = ref({ sleep: "", stress: "", energy: "" });

function startEdit(e) {
  editingId.value = e.id;
  editForm.value = { sleep: e.sleep, stress: e.stress, energy: e.energy };
}

function save() {
  const id = editingId.value;
  const idx = entries.value.findIndex(e => e.id === id);
  if (idx >= 0) {
    entries.value[idx] = { ...entries.value[idx], ...editForm.value };
  }
  editingId.value = null;
}

function cancel() {
  editingId.value = null;
}

function remove(id) {
  entries.value = entries.value.filter(e => e.id !== id);
}

const newEntry = ref({ sleep: "", stress: "", energy: "" });

function add() {
  entries.value.unshift({
    id: String(Date.now()),
    date: new Date().toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
    sleep: newEntry.value.sleep || "â€”",
    stress: newEntry.value.stress || "â€”",
    energy: newEntry.value.energy || "â€”",
  });
  newEntry.value = { sleep: "", stress: "", energy: "" };
  showAdd.value = false;
}
</script>

