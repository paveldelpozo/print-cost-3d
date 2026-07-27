<script setup lang="ts">
import { ChartPieIcon, PhotoIcon, WrenchIcon } from '@heroicons/vue/24/outline'
import { BoltIcon } from '@heroicons/vue/24/solid'

const store = useCostStore()
const { generateAndCopyImage } = useExport()
</script>

<template>
  <section class="bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-card-gradient)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
    <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

    <div class="flex items-center justify-between mb-6 border-b border-[var(--border-default)] pb-3">
      <div class="flex items-center space-x-3">
        <div class="text-emerald-400"><ChartPieIcon class="w-5 h-5" /></div>
        <h2 class="text-base font-semibold text-[var(--text-primary)]">Desglose de Costes</h2>
      </div>
      <span class="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-medium truncate max-w-[150px]">
        {{ store.projectName || 'Sin nombre' }}
      </span>
    </div>

    <div class="bg-[var(--bg-hover)] border border-emerald-500/30 rounded-xl p-5 text-center mb-4 shadow-inner relative">
      <span class="text-xs uppercase tracking-wider text-emerald-400 font-semibold block mb-1">Coste Total Estimado</span>
      <div class="text-4xl font-black text-[var(--text-primary)] tracking-tight">
        {{ store.breakdown.totalCost.toFixed(2) }} €
      </div>
    </div>

    <div v-if="store.margin > 0 || store.batchQuantity > 1" class="grid grid-cols-2 gap-3 mb-6">
      <div v-if="store.margin > 0" class="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-center">
        <span class="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block">Precio con {{ store.margin }}% margen</span>
        <div class="text-xl font-bold text-[var(--text-primary)]">
          {{ store.breakdown.totalCostWithMargin.toFixed(2) }} €
        </div>
      </div>
      <div v-if="store.batchQuantity > 1" class="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 text-center">
        <span class="text-[10px] uppercase tracking-wider text-blue-400 font-semibold block">Lote de {{ store.batchQuantity }} uds</span>
        <div class="text-xl font-bold text-[var(--text-primary)]">
          {{ store.breakdown.batchTotal.toFixed(2) }} €
        </div>
        <div v-if="store.margin > 0" class="text-xs text-blue-300 mt-1">
          {{ store.breakdown.batchTotalWithMargin.toFixed(2) }} € con margen
        </div>
      </div>
    </div>

    <CostChart />

    <div class="space-y-3.5">
      <div class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]">
        <div class="flex items-center space-x-3 text-[var(--text-secondary)] text-sm">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xs">
            <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="10" r="5" /></svg>
          </div>
          <div>
            <span>Filamento</span>
            <div class="text-[10px] text-[var(--text-muted)] space-y-0.5 mt-0.5">
              <div v-for="item in store.breakdown.filamentBreakdown" :key="item.materialId">
                {{ item.name }}: {{ item.weight }}g · {{ item.cost.toFixed(2) }} €
              </div>
            </div>
          </div>
        </div>
        <span class="font-semibold text-[var(--text-primary)] text-sm">{{ store.breakdown.filamentCost.toFixed(2) }} €</span>
      </div>

      <div class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]">
        <div class="flex items-center space-x-3 text-[var(--text-secondary)] text-sm">
          <div class="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400 text-xs">
            <BoltIcon class="w-4 h-4" />
          </div>
          <span>Electricidad</span>
        </div>
        <span class="font-semibold text-[var(--text-primary)] text-sm">{{ store.breakdown.electricityCost.toFixed(2) }} €</span>
      </div>

      <div class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]">
        <div class="flex items-center space-x-3 text-[var(--text-secondary)] text-sm">
          <div class="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs">
            <WrenchIcon class="w-4 h-4" />
          </div>
          <span>Amortización / Desgaste</span>
        </div>
        <span class="font-semibold text-[var(--text-primary)] text-sm">{{ store.breakdown.depreciationCost.toFixed(2) }} €</span>
      </div>
    </div>

    <div class="mt-6 pt-4 border-t border-[var(--border-default)] space-y-2 text-xs text-[var(--text-muted)] mb-5">
      <div class="flex justify-between items-center">
        <span>Tiempo total de impresión:</span>
        <span class="font-medium text-[var(--text-secondary)]">{{ store.totalTimeDisplay }}</span>
      </div>
      <div class="flex justify-between items-center">
        <span>Gramos de filamento:</span>
        <span class="font-medium text-[var(--text-secondary)]">{{ store.totalFilamentWeight }} g</span>
      </div>
    </div>

    <button
      @click="generateAndCopyImage('exportCard')"
      class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center space-x-2"
    >
      <PhotoIcon class="w-4 h-4" />
      <span>Copiar Tarjeta PNG al Portapapeles</span>
    </button>
  </section>
</template>
