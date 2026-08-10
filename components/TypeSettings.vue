<script setup lang="ts">
import { Cog6ToothIcon, PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { FilamentType } from '~/types/project'

const store = useCostStore()
const { showToast } = useToast()

const editing = ref<string | null>(null)
const showForm = ref(false)
const form = reactive<FilamentType>({ id: '', name: '' })

function resetForm() {
  form.id = `type_${Date.now()}`
  form.name = ''
}

function openNew() {
  resetForm()
  editing.value = null
  showForm.value = true
}

function openEdit(t: FilamentType) {
  form.id = t.id
  form.name = t.name
  editing.value = t.id
  showForm.value = true
}

function cancel() {
  showForm.value = false
  editing.value = null
}

function save() {
  const name = form.name.trim()
  if (!name) return
  if (editing.value) {
    store.updateType(editing.value, { name })
    showToast('Tipo actualizado')
  } else {
    store.addType({ id: form.id, name })
    showToast('Tipo añadido')
  }
  showForm.value = false
  editing.value = null
}

function remove(id: string) {
  store.removeType(id)
  showToast('Tipo eliminado')
}
</script>

<template>
  <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
    <div class="flex items-center justify-between mb-4 border-b border-[var(--border-default)] pb-3">
      <div class="flex items-center space-x-3">
        <div class="text-emerald-400"><Cog6ToothIcon class="w-5 h-5" /></div>
        <h2 class="text-base font-semibold text-[var(--text-primary)]">Tipos de filamento</h2>
      </div>
      <button
        @click="openNew"
        class="text-emerald-400 hover:text-emerald-300 transition-colors p-1"
        title="Añadir tipo"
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
      <p v-if="store.types.length === 0" class="text-xs text-[var(--text-muted)] text-center py-4">
        No hay tipos configurados.
      </p>
      <div
        v-for="t in store.types"
        :key="t.id"
        class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)]"
      >
        <h4 class="text-sm font-semibold text-[var(--text-primary)]">{{ t.name }}</h4>
        <div class="flex items-center space-x-1">
          <button
            @click="openEdit(t)"
            class="text-[var(--text-muted)] hover:text-emerald-400 p-1.5 transition-colors"
          >
            <PencilSquareIcon class="w-3.5 h-3.5" />
          </button>
          <button
            @click="remove(t.id)"
            class="text-[var(--text-muted)] hover:text-red-400 p-1.5 transition-colors"
          >
            <TrashIcon class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>