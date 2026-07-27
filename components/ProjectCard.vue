<script setup lang="ts">
import { TrashIcon } from '@heroicons/vue/20/solid'

const props = defineProps<{
  projectKey: string
  projectName: string
  updatedAt: string
}>()

const emit = defineEmits<{
  load: [key: string]
  delete: [key: string]
}>()
</script>

<template>
  <div class="flex items-center justify-between p-3 bg-[var(--bg-hover)] rounded-xl border border-[var(--border-subtle)] hover:border-emerald-500/40 transition-colors">
    <div>
      <h4 class="text-sm font-semibold text-[var(--text-primary)]">{{ projectName }}</h4>
      <span class="text-[11px] text-[var(--text-muted)]">Actualizado: {{ updatedAt || 'N/A' }}</span>
    </div>
    <div class="flex items-center space-x-2">
      <button
        @click="emit('load', projectKey)"
        class="bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
      >
        Cargar
      </button>
      <button
        @click="emit('delete', projectKey)"
        class="text-[var(--text-muted)] hover:text-red-400 p-1.5 transition-colors"
      >
        <TrashIcon class="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
</template>
