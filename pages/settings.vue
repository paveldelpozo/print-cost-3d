<script setup lang="ts">
useHead({ title: 'PrintCost 3D — Ajustes' })

import { CurrencyEuroIcon, PrinterIcon, BeakerIcon, TagIcon, CubeIcon } from '@heroicons/vue/24/outline'
import { STORAGE_KEYS, DEFAULT_TARIFFS } from '~/lib/constants'

const store = useCostStore()
const { showToast } = useToast()

const activeTab = ref<'tarifas' | 'impresoras' | 'materiales' | 'marcas' | 'tipos'>('tarifas')

const defaults = reactive({ ...DEFAULT_TARIFFS })

onMounted(() => {
  store.initPrinterProfiles()
  store.initMaterialProfiles()
  store.initFilamentData()

  const saved: Record<string, number> = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.DEFAULTS) || 'null',
  )
  if (saved) {
    defaults.kwhPrice = saved.kwhPrice ?? DEFAULT_TARIFFS.kwhPrice
    defaults.printerPower = saved.printerPower ?? DEFAULT_TARIFFS.printerPower
    defaults.filamentPrice = saved.filamentPrice ?? DEFAULT_TARIFFS.filamentPrice
    defaults.depreciation = saved.depreciation ?? DEFAULT_TARIFFS.depreciation
  }
})

function handleSaveDefaults() {
  localStorage.setItem(STORAGE_KEYS.DEFAULTS, JSON.stringify(defaults))
  showToast('Configuración guardada como valores por defecto')
}

function handleResetDefaults() {
  Object.assign(defaults, DEFAULT_TARIFFS)
  showToast('Valores restablecidos')
}

const tabs = [
  { id: 'tarifas' as const, label: 'Tarifas', icon: CurrencyEuroIcon },
  { id: 'impresoras' as const, label: 'Impresoras', icon: PrinterIcon },
  { id: 'materiales' as const, label: 'Materiales', icon: BeakerIcon },
  { id: 'marcas' as const, label: 'Marcas', icon: TagIcon },
  { id: 'tipos' as const, label: 'Tipos', icon: CubeIcon },
]
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <div class="md:grid md:grid-cols-[220px_1fr] md:gap-6">
      <nav class="flex md:flex-col bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl p-1 md:p-2 md:h-fit md:sticky md:top-24 mb-5 md:mb-0 overflow-x-auto">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="flex items-center gap-2.5 w-full whitespace-nowrap py-2.5 px-3 rounded-lg text-xs font-medium transition-all"
          :class="[
            activeTab === tab.id
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30'
              : 'text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)]',
          ]"
        >
          <component :is="tab.icon" class="w-4 h-4 shrink-0" />
          {{ tab.label }}
        </button>
      </nav>

      <div class="min-w-0">
        <div v-if="activeTab === 'tarifas'">
          <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
            <div class="flex items-center space-x-3 mb-5 border-b border-[var(--border-default)] pb-3">
              <div class="text-emerald-400"><CurrencyEuroIcon class="w-5 h-5" /></div>
              <h2 class="text-base font-semibold text-[var(--text-primary)]">Tarifas por Defecto</h2>
            </div>

            <p class="text-xs text-[var(--text-muted)] mb-5">
              Estos valores se cargarán en la calculadora al pulsar "Cargar valores por defecto".
              Los cambios en la calculadora no afectan a esta configuración.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio Electricidad (€/kWh)</label>
                <input v-model.number="defaults.kwhPrice" type="number" step="0.0001" min="0"
                  class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Consumo Impresora (kW)</label>
                <input v-model.number="defaults.printerPower" type="number" step="0.01" min="0"
                  class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Precio Filamento (€/kg)</label>
                <input v-model.number="defaults.filamentPrice" type="number" step="0.1" min="0"
                  class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Amortización (€/h)</label>
                <input v-model.number="defaults.depreciation" type="number" step="0.01" min="0"
                  class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div class="flex space-x-3">
              <button
                @click="handleSaveDefaults"
                class="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 px-4 rounded-xl text-xs transition-all shadow-lg shadow-emerald-900/30"
              >
                Guardar como Predeterminados
              </button>
              <button
                @click="handleResetDefaults"
                class="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-4 rounded-xl text-xs transition-all border border-slate-700"
              >
                Restablecer valores iniciales
              </button>
            </div>
          </section>
        </div>

        <PrinterSettings v-if="activeTab === 'impresoras'" />
        <MaterialSettings v-if="activeTab === 'materiales'" />
        <BrandSettings v-if="activeTab === 'marcas'" />
        <TypeSettings v-if="activeTab === 'tipos'" />
      </div>
    </div>
  </div>
</template>