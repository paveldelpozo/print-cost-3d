<script setup lang="ts">
const store = useCostStore()

const exportData = computed(() => ({
  projectName: store.projectName || 'Sin nombre',
  filamentWeight: `${store.totalFilamentWeight} gramos`,
  totalTime: store.totalTimeDisplay,
  filamentCost: `${store.breakdown.filamentCost.toFixed(2)} €`,
  electricityCost: `${store.breakdown.electricityCost.toFixed(2)} €`,
  depreciationCost: `${store.breakdown.depreciationCost.toFixed(2)} €`,
  totalCost: `${store.breakdown.totalCost.toFixed(2)} €`,
  date: new Date().toLocaleDateString(),
}))
</script>

<template>
  <div style="position: absolute; left: -9999px; top: -9999px;">
    <div id="exportCard" style="background-color: #0f172a;" class="text-slate-100 p-8 rounded-2xl w-[500px] border border-slate-800 font-sans">
      <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div class="flex items-center space-x-3">
          <div class="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-xl border border-emerald-500/20">
            <CubeIcon class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-base font-bold text-white">PrintCost 3D - Resumen</h2>
            <p class="text-xs text-slate-400">Desglose oficial de costes</p>
          </div>
        </div>
        <div id="exportDate" class="text-xs text-slate-400">{{ exportData.date }}</div>
      </div>

      <div class="bg-slate-950/80 p-4 rounded-xl border border-slate-800 mb-5">
        <span class="text-xs text-slate-400 block mb-0.5">Trabajo de Impresión:</span>
        <span id="exportProjectName" class="text-lg font-bold text-white">{{ exportData.projectName }}</span>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-5">
        <div class="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80">
          <span class="text-xs text-slate-400 block mb-1">Filamento Consumido</span>
          <span id="exportFilamentWeight" class="text-sm font-semibold text-slate-200">{{ exportData.filamentWeight }}</span>
        </div>
        <div class="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80">
          <span class="text-xs text-slate-400 block mb-1">Tiempo Estimado</span>
          <span id="exportTotalTime" class="text-sm font-semibold text-slate-200">{{ exportData.totalTime }}</span>
        </div>
      </div>

      <div class="space-y-2.5 mb-6 text-sm">
        <div class="flex justify-between py-1.5 border-b border-slate-800/60">
          <span class="text-slate-400">Coste de Filamento:</span>
          <span id="exportFilamentCost" class="font-medium text-white">{{ exportData.filamentCost }}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-slate-800/60">
          <span class="text-slate-400">Coste de Electricidad:</span>
          <span id="exportElectricityCost" class="font-medium text-white">{{ exportData.electricityCost }}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-slate-800/60">
          <span class="text-slate-400">Amortización / Desgaste:</span>
          <span id="exportDepreciationCost" class="font-medium text-white">{{ exportData.depreciationCost }}</span>
        </div>
      </div>

      <div class="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center">
        <span class="text-xs uppercase tracking-wider text-emerald-400 font-semibold block mb-1">Coste Total Estimado</span>
        <div id="exportTotalCost" class="text-3xl font-black text-white">{{ exportData.totalCost }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { CubeIcon } from '@heroicons/vue/24/outline'
</script>
