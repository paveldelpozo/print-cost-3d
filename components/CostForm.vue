<script setup lang="ts">
import { DocumentTextIcon } from '@heroicons/vue/24/outline'
import { CheckIcon } from '@heroicons/vue/20/solid'

const store = useCostStore()
const { showToast } = useToast()

function handleSave() {
  const name = store.saveProject()
  showToast(`Proyecto "${name}" guardado correctamente`)
}
</script>

<template>
  <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
    <div class="flex items-center space-x-3 mb-5 border-b border-[var(--border-default)] pb-3">
      <div class="text-emerald-400"><DocumentTextIcon class="w-5 h-5" /></div>
      <h2 class="text-base font-semibold text-[var(--text-primary)]">Información del Proyecto</h2>
    </div>

    <div class="space-y-4">
      <div>
        <label for="projectName" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Nombre del Trabajo / Pieza</label>
        <div class="relative flex gap-2">
          <input
            id="projectName"
            v-model="store.projectName"
            type="text"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
          <button
            @click="handleSave"
            class="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 whitespace-nowrap shadow-lg shadow-emerald-900/20"
          >
            <CheckIcon class="w-3.5 h-3.5" />
            <span>Guardar</span>
          </button>
        </div>
      </div>

      <PrinterSelector />

      <MaterialSelector />

      <div>
        <label for="filamentWeight" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Peso de la Pieza (Gramos)</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
            <ScaleIcon class="w-3.5 h-3.5" />
          </span>
          <input
            id="filamentWeight"
            v-model.number="store.filamentWeight"
            type="number"
            step="1"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="printHours" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Tiempo (Horas)</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
              <ClockIcon class="w-3.5 h-3.5" />
            </span>
            <input
              id="printHours"
              v-model.number="store.printHours"
              type="number"
              step="1"
              min="0"
              class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
        <div>
          <label for="printMinutes" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Tiempo (Minutos)</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
              <ClockIcon class="w-3.5 h-3.5" />
            </span>
            <input
              id="printMinutes"
              v-model.number="store.printMinutes"
              type="number"
              step="1"
              min="0"
              max="59"
              class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="margin" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Margen de Beneficio (%)</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
              <PercentBadgeIcon class="w-3.5 h-3.5" />
            </span>
            <input
              id="margin"
              v-model.number="store.margin"
              type="number"
              step="1"
              min="0"
              class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
        <div>
          <label for="batchQuantity" class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Unidades (Lote)</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-[var(--text-subtle)] text-sm">
              <CubeIcon class="w-3.5 h-3.5" />
            </span>
            <input
              id="batchQuantity"
              v-model.number="store.batchQuantity"
              type="number"
              step="1"
              min="1"
              class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl pl-8 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { ScaleIcon, ClockIcon, PercentBadgeIcon, CubeIcon } from '@heroicons/vue/24/outline'
</script>
