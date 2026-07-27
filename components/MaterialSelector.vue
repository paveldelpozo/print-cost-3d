<script setup lang="ts">
import { CheckCircleIcon } from '@heroicons/vue/20/solid'
import { MATERIALS } from '~/lib/materials'

const store = useCostStore()

const showCustom = computed(() => store.selectedMaterial === 'custom')

function select(id: string) {
  store.setMaterial(id)
}
</script>

<template>
  <div>
    <label class="block text-xs font-medium text-[var(--text-muted)] mb-2">Material</label>
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
      <button
        v-for="mat in MATERIALS"
        :key="mat.id"
        @click="select(mat.id)"
        :class="[
          'relative flex flex-col items-start p-4 rounded-xl border text-left transition-all',
          store.selectedMaterial === mat.id
            ? 'border-emerald-500 bg-emerald-500/10 shadow-sm'
            : 'border-[var(--border-default)] bg-[var(--bg-input)] hover:border-slate-500',
        ]"
      >
        <div class="flex items-center justify-between w-full mb-1">
          <span class="text-sm font-semibold text-[var(--text-primary)]">{{ mat.name }}</span>
          <CheckCircleIcon
            v-if="store.selectedMaterial === mat.id"
            class="w-4 h-4 text-emerald-400"
          />
        </div>
        <span class="text-xs text-[var(--text-muted)]">{{ mat.pricePerKg }} €/kg</span>
        <span class="text-[10px] text-[var(--text-subtle)] mt-1 leading-tight">{{ mat.description }}</span>
      </button>
    </div>
    <div v-if="showCustom" class="mt-3">
      <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio personalizado (€/kg)</label>
      <input
        v-model.number="store.filamentPrice"
        type="number"
        step="0.1"
        min="0"
        class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
      />
    </div>
  </div>
</template>
