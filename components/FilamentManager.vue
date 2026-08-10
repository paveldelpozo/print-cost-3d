<script setup lang="ts">
import {
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowPathIcon,
  ClockIcon,
} from '@heroicons/vue/24/outline'
import { sanitizeInput } from '~/lib/validators'
import type { Filament } from '~/types/project'

const store = useCostStore()
const { showToast } = useToast()

const showForm = ref(false)
const editing = ref<string | null>(null)
const showStockModal = ref(false)
const showHistoryId = ref<string | null>(null)
const confirmDelete = ref<string | null>(null)

const form = reactive<Filament>({
  id: '',
  brand: '',
  brandCode: '',
  material: '',
  type: '',
  colorName: '',
  colorHex: '#ffffff',
  reelWeight: 1000,
  stock: 0,
  price: 0,
  link: '',
  priceHistory: [],
})

const stockForm = reactive({ units: 1, price: 0 })

const availableBrands = computed(() =>
  store.brands.length > 0 ? store.brands : [{ id: 'bambulab', name: 'BambuLab' }],
)

const availableTypes = computed(() =>
  store.types.length > 0 ? store.types : [{ id: 'basic', name: 'Basic' }],
)

const materialOptions = computed(() =>
  store.materialProfiles.length > 0 ? store.materialProfiles : [],
)

function nextId(): string {
  return `fil_${Date.now()}`
}

function resetForm() {
  form.id = nextId()
  form.brand = availableBrands.value[0]?.id ?? ''
  form.brandCode = ''
  form.material = materialOptions.value[0]?.id ?? ''
  form.type = availableTypes.value[0]?.id ?? ''
  form.colorName = ''
  form.colorHex = '#ffffff'
  form.reelWeight = 1000
  form.stock = 0
  form.price = 0
  form.link = ''
  form.priceHistory = []
}

function openNew() {
  resetForm()
  editing.value = null
  showForm.value = true
}

function openEdit(f: Filament) {
  Object.assign(form, {
    ...f,
    priceHistory: [...(f.priceHistory ?? [])],
  })
  editing.value = f.id
  showForm.value = true
}

function cancel() {
  showForm.value = false
  editing.value = null
}

function save() {
  const data: Filament = {
    ...form,
    brandCode: form.brandCode.trim(),
    colorName: form.colorName.trim(),
    link: form.link.trim(),
    reelWeight: Math.max(1, form.reelWeight),
    stock: Math.max(0, form.stock),
    price: Math.max(0, form.price),
  }
  if (editing.value) {
    store.updateFilament(editing.value, data)
    showToast('Filamento actualizado')
  } else {
    store.addFilament(data)
    showToast('Filamento añadido')
  }
  showForm.value = false
  editing.value = null
}

function openStock(f: Filament) {
  editing.value = f.id
  stockForm.units = 1
  stockForm.price = f.price
  showStockModal.value = true
}

function confirmStock() {
  const units = Math.max(0, sanitizeInput(stockForm.units, 0, 99999))
  const price = Math.max(0, sanitizeInput(stockForm.price, 0, 99999))
  if (units <= 0) return
  store.addStock(editing.value!, units, price)
  showStockModal.value = false
  editing.value = null
  showToast('Stock añadido y precio registrado')
}

function doRemove(id: string) {
  store.removeFilament(id)
  confirmDelete.value = null
  showToast('Filamento eliminado')
}

function brandName(id: string) {
  return store.brands.find(b => b.id === id)?.name ?? id
}

function materialName(id: string) {
  return store.materialProfiles.find(m => m.id === id)?.name ?? id
}

function typeName(id: string) {
  return store.types.find(t => t.id === id)?.name ?? id
}

function displayName(f: Filament) {
  const parts = [brandName(f.brand), f.brandCode, materialName(f.material), typeName(f.type), f.colorName].filter(Boolean)
  return parts.join(' ')
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function currentHistory() {
  return store.filaments.find(f => f.id === showHistoryId.value) ?? null
}
</script>

<template>
  <div>
    <div class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
      <div class="flex items-center justify-between mb-4 border-b border-[var(--border-default)] pb-3">
        <div>
          <h2 class="text-base font-semibold text-[var(--text-primary)]">Inventario de Filamentos</h2>
          <p class="text-xs text-[var(--text-muted)] mt-0.5">
            Gestiona tu stock, precios y peso de cada rollo
          </p>
        </div>
        <button
          @click="openNew"
          class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-3 rounded-xl text-xs transition-all shadow-lg shadow-emerald-900/30"
        >
          <PlusIcon class="w-3.5 h-3.5" />
          Añadir filamento
        </button>
      </div>

      <div class="overflow-x-auto -mx-5 sm:-mx-6">
        <table class="w-full min-w-[720px] text-xs">
          <thead>
            <tr class="text-left text-[var(--text-muted)] border-b border-[var(--border-default)]">
              <th class="py-2.5 px-5 sm:px-6 font-medium">Filamento</th>
              <th class="py-2.5 font-medium text-right">Stock (g)</th>
              <th class="py-2.5 font-medium text-right">Peso rollo (g)</th>
              <th class="py-2.5 font-medium text-right">Precio (€)</th>
              <th class="py-2.5 font-medium">€/kg</th>
              <th class="py-2.5 font-medium">Enlace</th>
              <th class="py-2.5 px-5 sm:px-6 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="f in store.filaments"
              :key="f.id"
              class="border-b border-[var(--border-default)] hover:bg-[var(--bg-hover)]"
            >
              <td class="py-3 px-5 sm:px-6">
                <div class="flex items-center gap-2.5">
                  <span
                    class="w-4 h-4 rounded-full border border-[var(--border-default)] shrink-0"
                    :style="{ backgroundColor: f.colorHex || '#eee' }"
                  />
                  <div>
                    <p class="font-medium text-[var(--text-primary)] leading-tight">{{ displayName(f) }}</p>
                    <p class="text-[10px] text-[var(--text-muted)]">
                      {{ typeName(f.type) }} · {{ materialName(f.material) }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="py-3 text-right">
                <span
                  :class="[
                    'font-semibold',
                    f.stock <= 0
                      ? 'text-red-400'
                      : f.stock < f.reelWeight
                        ? 'text-amber-400'
                        : 'text-emerald-400',
                  ]"
                >
                  {{ Math.round(f.stock) }}
                </span>
              </td>
              <td class="py-3 text-right text-[var(--text-muted)]">{{ f.reelWeight }}</td>
              <td class="py-3 text-right font-medium text-[var(--text-primary)]">{{ f.price.toFixed(2) }}</td>
              <td class="py-3 text-[var(--text-muted)]">{{ ((f.price / f.reelWeight) * 1000).toFixed(2) }}</td>
              <td class="py-3">
                <a
                  v-if="f.link"
                  :href="f.link"
                  target="_blank"
                  rel="noopener"
                  class="text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
                >
                  Ver
                </a>
                <span v-else class="text-[var(--text-muted)]">—</span>
              </td>
              <td class="py-3 px-5 sm:px-6">
                <div class="flex items-center justify-end space-x-1">
                  <button
                    @click="openStock(f)"
                    title="Añadir stock"
                    class="text-[var(--text-muted)] hover:text-emerald-400 p-1.5 transition-colors"
                  >
                    <ArrowPathIcon class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="showHistoryId = f.id"
                    title="Histórico de precios"
                    class="text-[var(--text-muted)] hover:text-emerald-400 p-1.5 transition-colors"
                  >
                    <ClockIcon class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="openEdit(f)"
                    title="Editar"
                    class="text-[var(--text-muted)] hover:text-emerald-400 p-1.5 transition-colors"
                  >
                    <PencilSquareIcon class="w-3.5 h-3.5" />
                  </button>
                  <button
                    @click="confirmDelete = f.id"
                    title="Eliminar"
                    class="text-[var(--text-muted)] hover:text-red-400 p-1.5 transition-colors"
                  >
                    <TrashIcon class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="store.filaments.length === 0">
              <td colspan="7" class="py-10 text-center text-[var(--text-muted)]">
                No hay filamentos. Añade el primero para empezar a gestionar tu stock.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="showForm" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="cancel" />
      <div class="relative bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-4">
          {{ editing ? 'Editar filamento' : 'Nuevo filamento' }}
        </h3>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Marca</label>
            <select v-model="form.brand" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500">
              <option v-for="b in availableBrands" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Código de la marca</label>
            <input v-model="form.brandCode" type="text" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Material</label>
            <select v-model="form.material" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500">
              <option v-for="m in materialOptions" :key="m.id" :value="m.id">{{ m.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Tipo</label>
            <select v-model="form.type" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500">
              <option v-for="t in availableTypes" :key="t.id" :value="t.id">{{ t.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Nombre del color</label>
            <input v-model="form.colorName" type="text" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Hex del color</label>
            <div class="flex items-center gap-2">
              <input v-model="form.colorHex" type="color" class="w-10 h-9 rounded-lg border border-[var(--border-default)] bg-[var(--bg-input)] cursor-pointer" />
              <input v-model="form.colorHex" type="text" class="flex-1 bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Peso por rollo (g)</label>
            <input v-model.number="form.reelWeight" type="number" step="50" min="1" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Stock actual (g)</label>
            <input v-model.number="form.stock" type="number" step="1" min="0" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Precio (€/rollo)</label>
            <input v-model.number="form.price" type="number" step="0.01" min="0" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Enlace</label>
            <input v-model="form.link" type="url" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
        </div>

        <div class="flex justify-end space-x-2 pt-4">
          <button
            @click="cancel"
            class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg text-xs transition-all border border-slate-700"
          >
            Cancelar
          </button>
          <button
            @click="save"
            class="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-4 rounded-lg text-xs transition-all"
          >
            {{ editing ? 'Actualizar' : 'Añadir filamento' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="showStockModal" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showStockModal = false" />
      <div class="relative bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-sm p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-1">Añadir stock</h3>
        <p class="text-xs text-[var(--text-muted)] mb-4">
          Cada unidades comprada se registra en el histórico con su fecha y precio.
        </p>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Unidades (rollos)</label>
            <input v-model.number="stockForm.units" type="number" step="1" min="1" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Precio por rollo (€)</label>
            <input v-model.number="stockForm.price" type="number" step="0.01" min="0" class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500" />
          </div>
        </div>
        <div class="flex justify-end space-x-2 pt-4">
          <button
            @click="showStockModal = false"
            class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg text-xs transition-all border border-slate-700"
          >
            Cancelar
          </button>
          <button
            @click="confirmStock"
            class="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-4 rounded-lg text-xs transition-all"
          >
            Añadir y registrar
          </button>
        </div>
      </div>
    </div>

    <div v-if="showHistoryId" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showHistoryId = null" />
      <div class="relative bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-4">
          Histórico de precios — {{ currentHistory() ? displayName(currentHistory()!) : '' }}
        </h3>
        <div v-if="currentHistory() && currentHistory()!.priceHistory.length > 0" class="space-y-2">
          <div
            v-for="(entry, i) in [...(currentHistory()!.priceHistory)].reverse()"
            :key="i"
            class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]"
          >
            <div>
              <p class="text-xs font-medium text-[var(--text-primary)]">{{ formatDate(entry.date) }}</p>
              <p class="text-[10px] text-[var(--text-muted)]">{{ entry.units }} rollo(s)</p>
            </div>
            <span class="text-sm font-semibold text-emerald-400">{{ entry.price.toFixed(2) }} €</span>
          </div>
        </div>
        <p v-else class="text-xs text-[var(--text-muted)] text-center py-6">
          Sin entradas en el histórico.<br />Usa "Añadir stock" para registrar compras.
        </p>
        <div class="flex justify-end pt-4">
          <button
            @click="showHistoryId = null"
            class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg text-xs transition-all border border-slate-700"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>

    <div v-if="confirmDelete" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="confirmDelete = null" />
      <div class="relative bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-sm p-5 sm:p-6">
        <h3 class="text-sm font-semibold text-[var(--text-primary)] mb-2">¿Eliminar filamento?</h3>
        <p class="text-xs text-[var(--text-muted)] mb-5">
          Esta acción no se puede deshacer. Los proyectos existentes conservarán su coste calculado.
        </p>
        <div class="flex justify-end space-x-2">
          <button
            @click="confirmDelete = null"
            class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg text-xs transition-all border border-slate-700"
          >
            Cancelar
          </button>
          <button
            @click="doRemove(confirmDelete)"
            class="bg-red-600 hover:bg-red-500 text-white font-medium py-2 px-4 rounded-lg text-xs transition-all"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>