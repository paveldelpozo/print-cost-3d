<script setup lang="ts">
import { MATERIALS as FALLBACK_MATERIALS } from '~/lib/materials'
import { sanitizeInput } from '~/lib/validators'

const store = useCostStore()

const materialOptions = computed(() =>
  store.materialProfiles.length > 0 ? store.materialProfiles : FALLBACK_MATERIALS,
)

function onWeightInput(index: number, value: string) {
  const w = sanitizeInput(parseFloat(value), 0, 99999, 0)
  store.updateMaterial(index, { weight: w })
}

function onMaterialChange(index: number, materialId: string) {
  const list = store.materialProfiles.length > 0 ? store.materialProfiles : FALLBACK_MATERIALS
  const mat = list.find(m => m.id === materialId)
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
        class="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg px-2.5 py-1.5 transition-all"
      >
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Añadir material
      </button>
    </div>

    <div class="space-y-2">
      <div
        v-for="(mat, i) in store.materials"
        :key="i"
        class="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-input)]"
      >
        <select
          :value="mat.materialId"
          @change="onMaterialChange(i, ($event.target as HTMLSelectElement).value)"
          class="bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-2 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
        >
          <option v-for="m in materialOptions" :key="m.id" :value="m.id">
            {{ m.name }}
          </option>
        </select>

        <div class="relative w-20 shrink-0">
          <input
            :value="mat.weight"
            @input="onWeightInput(i, ($event.target as HTMLInputElement).value)"
            type="number"
            step="1"
            min="0"
            placeholder="g"
            class="w-full bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-2 py-1.5 text-xs text-[var(--text-primary)] text-right focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        <span class="text-[10px] text-[var(--text-muted)] whitespace-nowrap w-14 text-right">
          {{ ((mat.pricePerKg / 1000) * mat.weight).toFixed(2) }} €
        </span>

        <button
          v-if="store.materials.length > 1"
          @click="store.removeMaterial(i)"
          class="shrink-0 text-[var(--text-muted)] hover:text-red-400 p-1 transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div class="mt-1.5 text-[10px] text-[var(--text-muted)] text-right">
      Peso total: {{ store.totalFilamentWeight }} g
    </div>
  </div>
</template>
