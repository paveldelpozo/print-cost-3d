<script setup lang="ts">
import { AdjustmentsHorizontalIcon } from '@heroicons/vue/24/outline'
import { BoltIcon } from '@heroicons/vue/24/solid'

const store = useCostStore()
</script>

<template>
  <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
    <div class="flex items-center space-x-3 mb-5 border-b border-[var(--border-default)] pb-3">
      <div class="text-emerald-400"><AdjustmentsHorizontalIcon class="w-5 h-5" /></div>
      <h2 class="text-base font-semibold text-[var(--text-primary)]">Tarifas y Costes Base</h2>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label for="kwhPrice" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio Electricidad (€/kWh)</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">€</span>
          <input
            id="kwhPrice"
            v-model.number="store.kwhPrice"
            type="number"
            step="0.0001"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <div>
        <label for="printerPower" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Consumo Medio Impresora (kW)</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
            <BoltIcon class="w-3.5 h-3.5" />
          </span>
          <input
            id="printerPower"
            v-model.number="store.printerPower"
            type="number"
            step="0.01"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <div>
        <label for="filamentPrice" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio del Filamento (€/kg)</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">€</span>
          <input
            id="filamentPrice"
            v-model.number="store.filamentPrice"
            type="number"
            step="0.1"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <div>
        <label for="depreciation" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Coste Amortización/Desgaste (€/h)</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">€</span>
          <input
            id="depreciation"
            v-model.number="store.depreciation"
            type="number"
            step="0.01"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>
    </div>
  </section>
</template>
