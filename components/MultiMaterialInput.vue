<script setup lang="ts">
import { MATERIALS as FALLBACK_MATERIALS } from '~/lib/materials'
import { sanitizeInput } from '~/lib/validators'
import type { Filament } from '~/types/project'

const store = useCostStore()

const materialOptions = computed(() =>
  store.materialProfiles.length > 0 ? store.materialProfiles : FALLBACK_MATERIALS,
)

const pendingDeduction = ref<{ index: number; filament: Filament } | null>(null)

const stockFilaments = computed(() =>
  store.filaments.filter(f => f.stock > 0),
)

function filamentOptionLabel(f: Filament): string {
  return `${store.filamentDisplay(f)} (${Math.round(f.stock)} g)`
}

function selectValue(index: number): string {
  const m = store.materials[index]
  return m.filamentId ? `fil:${m.filamentId}` : `mat:${m.materialId ?? ''}`
}

function onWeightInput(index: number, value: string) {
  const w = sanitizeInput(parseFloat(value), 0, 99999, 0)
  store.updateMaterial(index, { weight: w })
}

function onFilamentChange(index: number, raw: string) {
  if (raw.startsWith('fil:')) {
    const id = raw.slice(4)
    const fil = store.filaments.find(f => f.id === id)
    if (fil) {
      pendingDeduction.value = { index, filament: fil }
    }
    return
  }

  const materialId = raw.startsWith('mat:') ? raw.slice(4) : raw
  const list = materialOptions.value
  const mat = list.find(m => m.id === materialId)
  if (mat) {
    store.updateMaterial(index, {
      filamentId: '',
      materialId: mat.id,
      label: mat.name,
      pricePerKg: mat.pricePerKg,
    })
  }
}

function confirmDeduction() {
  const pending = pendingDeduction.value
  if (!pending) return
  const { index, filament } = pending
  const weight = store.materials[index]?.weight ?? 0
  store.updateMaterial(index, {
    filamentId: filament.id,
    materialId: filament.material,
    label: store.filamentDisplay(filament),
    pricePerKg: (filament.price / filament.reelWeight) * 1000,
  })
  if (weight > 0) {
    store.deductStock(filament.id, weight)
  }
  pendingDeduction.value = null
  useToast().showToast(`Stock descontado: ${Math.round(weight)} g de ${store.filamentDisplay(filament)}`)
}

function cancelDeduction() {
  pendingDeduction.value = null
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
          :value="selectValue(i)"
          @change="onFilamentChange(i, ($event.target as HTMLSelectElement).value)"
          class="bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-2 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors max-w-[200px]"
        >
          <optgroup v-if="stockFilaments.length > 0" label="Inventario">
            <option v-for="f in stockFilaments" :key="f.id" :value="`fil:${f.id}`">
              {{ filamentOptionLabel(f) }}
            </option>
          </optgroup>
          <optgroup label="Genérico">
            <option v-for="m in materialOptions" :key="m.id" :value="`mat:${m.id}`">
              {{ m.name }}
            </option>
          </optgroup>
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

    <div v-if="pendingDeduction" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="cancelDeduction" />
      <div class="relative bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-sm p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-2">Descontar stock</h3>
        <p class="text-xs text-[var(--text-muted)] mb-5">
          Usarás
          <span class="font-semibold text-[var(--text-primary)]">
            {{ store.materials[pendingDeduction.index]?.weight ?? 0 }} g
          </span>
          de
          <span class="font-semibold text-emerald-400">
            {{ store.filamentDisplay(pendingDeduction.filament) }}
          </span>
          . ¿Descontarlos del stock disponible?
        </p>
        <div class="flex justify-end space-x-2">
          <button
            @click="cancelDeduction"
            class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg text-xs transition-all border border-slate-700"
          >
            Cancelar
          </button>
          <button
            @click="confirmDeduction"
            class="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-4 rounded-lg text-xs transition-all"
          >
            Sí, descontar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>