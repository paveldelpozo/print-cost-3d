<script setup lang="ts">
import { CheckCircleIcon } from '@heroicons/vue/20/solid'
import { PRINTERS } from '~/lib/printers'

const store = useCostStore()

const showCustom = computed(() => store.selectedPrinter === 'custom_printer')
</script>

<template>
  <div>
    <label class="block text-xs font-medium text-[var(--text-muted)] mb-2">Impresora</label>
    <div class="grid grid-cols-2 gap-2">
      <button
        v-for="p in PRINTERS"
        :key="p.id"
        @click="store.setPrinter(p.id)"
        :class="[
          'relative flex flex-col items-start p-4 rounded-xl border text-left transition-all',
          store.selectedPrinter === p.id
            ? 'border-emerald-500 bg-emerald-500/10 shadow-sm'
            : 'border-[var(--border-default)] bg-[var(--bg-input)] hover:border-slate-500',
        ]"
      >
        <div class="flex items-center justify-between w-full mb-1">
          <span class="text-sm font-semibold text-[var(--text-primary)]">{{ p.name }}</span>
          <CheckCircleIcon
            v-if="store.selectedPrinter === p.id"
            class="w-4 h-4 text-emerald-400"
          />
        </div>
        <span class="text-xs text-[var(--text-muted)]">{{ p.power }} kW · {{ p.kwhPrice }} €/kWh</span>
        <span class="text-[10px] text-[var(--text-subtle)] mt-1 leading-tight">{{ p.description }}</span>
      </button>
    </div>
    <div v-if="showCustom" class="mt-3 space-y-3">
      <div>
        <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Consumo (kW)</label>
        <input
          v-model.number="store.printerPower"
          type="number"
          step="0.01"
          min="0"
          class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio Electricidad (€/kWh)</label>
        <input
          v-model.number="store.kwhPrice"
          type="number"
          step="0.0001"
          min="0"
          class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>
    </div>
  </div>
</template>
