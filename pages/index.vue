<script setup lang="ts">
useHead({ title: 'PrintCost 3D — Calculadora' })

const store = useCostStore()
const { showToast } = useToast()

onMounted(() => {
  store.initPrinterProfiles()
  store.initMaterialProfiles()
  store.initFilamentData()

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleSave()
    }
  }
  document.addEventListener('keydown', onKeydown)
  onUnmounted(() => document.removeEventListener('keydown', onKeydown))
})

function handleSave() {
  const name = store.saveProject()
  showToast(`Proyecto "${name}" guardado`)
}

function clearAll() {
  store.projectName = ''
  store.materials = [{ materialId: 'pla', weight: 125, pricePerKg: 20 }]
  store.printHours = 0
  store.printMinutes = 0
  store.kwhPrice = 0
  store.printerPower = 0
  store.depreciation = 0
  showToast('Campos limpiados')
}

function loadDefaults() {
  store.loadDefaults()
  showToast('Valores por defecto cargados')
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
    <div class="lg:col-span-7 space-y-6">
      <CostForm />

      <div class="flex gap-3">
        <button
          @click="clearAll"
          class="flex-1 bg-red-600/10 hover:bg-red-600/20 text-red-400 hover:text-red-300 font-medium py-2.5 px-4 rounded-xl text-xs transition-all border border-red-600/20 hover:border-red-600/30 flex items-center justify-center space-x-2"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
          <span>Nuevo proyecto (limpiar)</span>
        </button>
        <button
          @click="loadDefaults"
          class="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-4 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center space-x-2"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" /></svg>
          <span>Cargar valores por defecto</span>
        </button>
      </div>
    </div>
    <div class="lg:col-span-5 space-y-6">
      <CostBreakdown />
    </div>
  </div>
</template>
