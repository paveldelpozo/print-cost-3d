<script setup lang="ts">
import { ArrowPathIcon } from '@heroicons/vue/24/outline'
import { FolderOpenIcon, ArrowDownTrayIcon, ArrowUpTrayIcon } from '@heroicons/vue/24/outline'

const store = useCostStore()
const { showToast } = useToast()

const projects = ref<Record<string, { name: string; updatedAt: string }>>({})
const confirmDelete = ref<string | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

function refreshProjects() {
  projects.value = store.getSavedProjects()
}

function loadProject(name: string) {
  store.loadProject(name)
  showToast(`Proyecto "${name}" cargado`)
  navigateTo('/')
}

function askDelete(name: string) {
  confirmDelete.value = name
}

function cancelDelete() {
  confirmDelete.value = null
}

function confirmDeleteProject() {
  if (!confirmDelete.value) return
  store.deleteProject(confirmDelete.value)
  refreshProjects()
  showToast(`Proyecto "${confirmDelete.value}" eliminado`)
  confirmDelete.value = null
}

function handleExport() {
  const json = store.exportAllProjects()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `printcost3d_proyectos_${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  showToast('Proyectos exportados como JSON')
}

function handleImport(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string)
      store.importProjects(data)
      refreshProjects()
      showToast(`Proyectos importados correctamente (${Object.keys(data).length} proyectos)`)
    } catch {
      showToast('Error: archivo JSON inválido')
    }
  }
  reader.readAsText(file)
  target.value = ''
}

onMounted(refreshProjects)
</script>

<template>
  <section class="bg-[var(--bg-card)] backdrop-blur border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 shadow-xl">
    <div class="flex items-center justify-between mb-4 border-b border-[var(--border-default)] pb-3">
      <h3 class="font-bold text-[var(--text-primary)] text-base flex items-center space-x-2">
        <FolderOpenIcon class="w-5 h-5 text-emerald-400" />
        <span>Proyectos Guardados</span>
      </h3>
      <div class="flex items-center space-x-1">
        <button
          @click="handleExport"
          class="text-[var(--text-muted)] hover:text-emerald-400 transition-colors p-1.5"
          title="Exportar JSON"
        >
          <ArrowDownTrayIcon class="w-4 h-4" />
        </button>
        <button
          @click="fileInput?.click()"
          class="text-[var(--text-muted)] hover:text-emerald-400 transition-colors p-1.5"
          title="Importar JSON"
        >
          <ArrowUpTrayIcon class="w-4 h-4" />
        </button>
        <button
          @click="refreshProjects"
          class="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1.5"
          title="Actualizar"
        >
          <ArrowPathIcon class="w-4 h-4" />
        </button>
        <input
          ref="fileInput"
          type="file"
          accept=".json"
          class="hidden"
          @change="handleImport"
        />
      </div>
    </div>

    <div class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
      <p
        v-if="Object.keys(projects).length === 0"
        class="text-xs text-[var(--text-muted)] text-center py-6"
      >
        No hay proyectos guardados todavía.
      </p>
      <ProjectCard
        v-for="(proj, key) in projects"
        v-else
        :key="key"
        :project-key="key"
        :project-name="proj.name"
        :updated-at="proj.updatedAt"
        @load="loadProject"
        @delete="askDelete"
      />
    </div>

    <Teleport to="body">
      <div
        v-if="confirmDelete"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        @click.self="cancelDelete"
      >
        <div class="bg-[var(--bg-card)] border border-[var(--border-default)] rounded-2xl p-6 max-w-sm mx-4 shadow-2xl">
          <h4 class="text-base font-semibold text-[var(--text-primary)] mb-2">¿Eliminar proyecto?</h4>
          <p class="text-sm text-[var(--text-muted)] mb-6">
            Se eliminará <strong class="text-[var(--text-secondary)]">{{ confirmDelete }}</strong> de forma permanente. No se puede deshacer.
          </p>
          <div class="flex space-x-3">
            <button
              @click="cancelDelete"
              class="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-4 rounded-xl text-xs transition-all border border-slate-700"
            >
              Cancelar
            </button>
            <button
              @click="confirmDeleteProject"
              class="flex-1 bg-red-600 hover:bg-red-500 text-white font-medium py-2.5 px-4 rounded-xl text-xs transition-all shadow-lg shadow-red-900/30"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>
