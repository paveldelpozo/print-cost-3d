<script setup lang="ts">
import { ArrowPathIcon } from '@heroicons/vue/24/outline'
import { FolderOpenIcon } from '@heroicons/vue/24/outline'

const store = useCostStore()
const { showToast } = useToast()

const projects = ref<Record<string, { name: string; updatedAt: string }>>({})

function refreshProjects() {
  projects.value = store.getSavedProjects()
}

function loadProject(name: string) {
  store.loadProject(name)
  showToast(`Proyecto "${name}" cargado`)
  navigateTo('/')
}

function deleteProject(name: string) {
  store.deleteProject(name)
  refreshProjects()
  showToast(`Proyecto eliminado`)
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
      <button
        @click="refreshProjects"
        class="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1"
        title="Actualizar"
      >
        <ArrowPathIcon class="w-4 h-4" />
      </button>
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
        @delete="deleteProject"
      />
    </div>
  </section>
</template>
