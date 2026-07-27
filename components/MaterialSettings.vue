<script setup lang="ts">
import { Cog6ToothIcon, PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/vue/24/outline'

const store = useCostStore()
const { showToast } = useToast()

const editing = ref<string | null>(null)
const showForm = ref(false)

const form = reactive({
  id: '',
  name: '',
  pricePerKg: 20,
  density: 1.24,
  description: '',
})

function resetForm() {
  form.id = `mat_${Date.now()}`
  form.name = ''
  form.pricePerKg = 20
  form.density = 1.24
  form.description = ''
}

function openNew() {
  resetForm()
  showForm.value = true
  editing.value = null
}

function openEdit(m: typeof store.materialProfiles[0]) {
  form.id = m.id
  form.name = m.name
  form.pricePerKg = m.pricePerKg
  form.density = m.density
  form.description = m.description
  editing.value = m.id
  showForm.value = true
}

function cancel() {
  showForm.value = false
  editing.value = null
}

function save() {
  const data = { ...form }
  if (editing.value) {
    store.updateMaterialProfile(form.id, data)
    showToast('Material actualizado')
  } else {
    store.addMaterialProfile(data)
    showToast('Material añadido')
  }
  showForm.value = false
  editing.value = null
}

function remove(id: string) {
  store.removeMaterialProfile(id)
  showToast('Material eliminado')
}
</script>

<template>
  <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
    <div class="flex items-center justify-between mb-4 border-b border-[var(--border-default)] pb-3">
      <div class="flex items-center space-x-3">
        <div class="text-emerald-400"><Cog6ToothIcon class="w-5 h-5" /></div>
        <h2 class="text-base font-semibold text-[var(--text-primary)]">Materiales</h2>
      </div>
      <button
        @click="openNew"
        class="text-emerald-400 hover:text-emerald-300 transition-colors p-1"
        title="Añadir material"
      >
        <PlusIcon class="w-5 h-5" />
      </button>
    </div>

    <div v-if="showForm" class="mb-4 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
      <div>
        <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Nombre</label>
        <input
          v-model="form.name"
          type="text"
          class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
        />
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Precio (€/kg)</label>
          <input
            v-model.number="form.pricePerKg"
            type="number"
            step="0.1"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Densidad (g/cm³)</label>
          <input
            v-model.number="form.density"
            type="number"
            step="0.01"
            min="0"
            class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-[var(--text-muted)] mb-1">Descripción</label>
        <input
          v-model="form.description"
          type="text"
          class="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
        />
      </div>
      <div class="flex space-x-2 pt-1">
        <button
          @click="save"
          class="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-3 rounded-lg text-xs transition-all"
        >
          {{ editing ? 'Actualizar' : 'Añadir' }}
        </button>
        <button
          @click="cancel"
          class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-3 rounded-lg text-xs transition-all border border-slate-700"
        >
          Cancelar
        </button>
      </div>
    </div>

    <div class="space-y-2">
      <p v-if="store.materialProfiles.length === 0" class="text-xs text-[var(--text-muted)] text-center py-4">
        No hay materiales configurados.
      </p>
      <div
        v-for="m in store.materialProfiles"
        :key="m.id"
        class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]"
      >
        <div>
          <h4 class="text-sm font-semibold text-[var(--text-primary)]">{{ m.name }}</h4>
          <span class="text-[11px] text-[var(--text-muted)]">{{ m.pricePerKg }} €/kg · densidad {{ m.density }} g/cm³</span>
        </div>
        <div class="flex items-center space-x-1">
          <button
            @click="openEdit(m)"
            class="text-[var(--text-muted)] hover:text-emerald-400 p-1.5 transition-colors"
          >
            <PencilSquareIcon class="w-3.5 h-3.5" />
          </button>
          <button
            @click="remove(m.id)"
            class="text-[var(--text-muted)] hover:text-red-400 p-1.5 transition-colors"
          >
            <TrashIcon class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
