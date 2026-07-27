<script setup lang="ts">
import { PrinterIcon } from '@heroicons/vue/24/outline'

const store = useCostStore()
</script>

<template>
  <div>
    <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Impresora</label>
    <div class="flex items-center gap-2">
      <div class="relative flex-1">
        <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm pointer-events-none">
          <PrinterIcon class="w-3.5 h-3.5" />
        </span>
        <select
          :value="store.selectedPrinterId"
          @change="store.setPrinter(($event.target as HTMLSelectElement).value)"
          class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors appearance-none"
        >
          <option v-for="p in store.printerProfiles" :key="p.id" :value="p.id">
            {{ p.name }} — {{ p.power }} kW · {{ p.kwhPrice }} €/kWh
          </option>
        </select>
        <span class="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--text-subtle)] pointer-events-none">
          <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </span>
      </div>

      <div v-if="store.selectedPrinterId === 'custom_printer'" class="flex gap-2">
        <input
          v-model.number="store.printerPower"
          type="number"
          step="0.01"
          min="0"
          placeholder="kW"
          class="w-20 bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-3 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
        />
        <input
          v-model.number="store.kwhPrice"
          type="number"
          step="0.0001"
          min="0"
          placeholder="€/kWh"
          class="w-22 bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-3 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>
    </div>
  </div>
</template>
