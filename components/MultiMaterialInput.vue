<script setup lang="ts">
import { MATERIALS } from '~/lib/materials'
import { sanitizeInput } from '~/lib/validators'

const store = useCostStore()

function onWeightInput(index: number, value: string) {
  const w = sanitizeInput(parseFloat(value), 0, 99999, 0)
  store.updateMaterial(index, { weight: w })
}

function onMaterialChange(index: number, materialId: string) {
  const mat = MATERIALS.find(m => m.id === materialId)
  if (mat) {
    store.updateMaterial(index, { materialId, pricePerKg: mat.pricePerKg })
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-2">
      <label class="block text-xs font-medium text-[var(--text-muted)]">Materiales</label>
      <button
        @click="store.addMaterial()"
        class="text-xs text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
      >
        + Añadir material
      </button>
    </div>

    <div class="space-y-3">
      <div
        v-for="(mat, i) in store.materials"
        :key="i"
        class="flex items-start gap-2 p-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-input)]"
      >
        <div class="flex-1 min-w-0 space-y-2">
          <select
            :value="mat.materialId"
            @change="onMaterialChange(i, ($event.target as HTMLSelectElement).value)"
            class="w-full bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option v-for="m in MATERIALS" :key="m.id" :value="m.id">
              {{ m.name }} ({{ m.pricePerKg }} €/kg)
            </option>
          </select>

          <div class="flex gap-2 items-center">
            <div class="relative flex-1">
              <input
                :value="mat.weight"
                @input="onWeightInput(i, ($event.target as HTMLInputElement).value)"
                type="number"
                step="1"
                min="0"
                placeholder="Gramos"
                class="w-full bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <span class="text-[10px] text-[var(--text-muted)] whitespace-nowrap">
              {{ ((mat.pricePerKg / 1000) * mat.weight).toFixed(2) }} €
            </span>
          </div>
        </div>

        <button
          v-if="store.materials.length > 1"
          @click="store.removeMaterial(i)"
          class="shrink-0 text-[var(--text-muted)] hover:text-red-400 p-1 transition-colors mt-1"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div class="mt-2 text-[10px] text-[var(--text-muted)] text-right">
      Peso total: {{ store.totalFilamentWeight }} g
    </div>
  </div>
</template>
