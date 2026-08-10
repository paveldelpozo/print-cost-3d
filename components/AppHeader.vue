<script setup lang="ts">
import { CubeIcon, FolderOpenIcon, Cog6ToothIcon, SwatchIcon } from '@heroicons/vue/24/outline'

const route = useRoute()

function navClass(path: string) {
  const isActive = route.path === path
  if (isActive) {
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  }
  return 'bg-[var(--bg-hover)] text-[var(--text-muted)] hover:bg-[var(--bg-input)] hover:text-[var(--text-primary)] border-[var(--border-default)]'
}
</script>

<template>
  <header class="bg-[var(--bg-header)] border-b border-[var(--border-default)] py-4 px-6 shadow-sm sticky top-0 z-50">
    <div class="max-w-6xl mx-auto flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center space-x-3 hover:opacity-90 transition-opacity">
        <div class="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-xl border border-emerald-500/20">
          <CubeIcon class="w-5 h-5" />
        </div>
        <div>
          <h1 class="text-lg font-bold tracking-tight text-[var(--text-primary)]">PrintCost 3D</h1>
          <p class="text-xs text-[var(--text-muted)]">Calculadora Avanzada de Costes</p>
        </div>
      </NuxtLink>

      <div class="flex items-center space-x-2">
        <NuxtLink
          to="/"
          :class="`text-xs px-3 py-2 rounded-lg transition-all border flex items-center space-x-1.5 ${navClass('/')}`"
        >
          <CubeIcon class="w-3.5 h-3.5" />
          <span class="hidden sm:inline">Calculadora</span>
        </NuxtLink>

        <NuxtLink
          to="/projects"
          :class="`text-xs px-3 py-2 rounded-lg transition-all border flex items-center space-x-1.5 ${navClass('/projects')}`"
        >
          <FolderOpenIcon class="w-3.5 h-3.5" />
          <span>Proyectos</span>
        </NuxtLink>

        <NuxtLink
          to="/filamentos"
          :class="`text-xs px-3 py-2 rounded-lg transition-all border flex items-center space-x-1.5 ${navClass('/filamentos')}`"
        >
          <SwatchIcon class="w-3.5 h-3.5" />
          <span class="hidden sm:inline">Filamentos</span>
        </NuxtLink>

        <NuxtLink
          to="/settings"
          :class="`text-xs px-3 py-2 rounded-lg transition-all border flex items-center space-x-1.5 ${navClass('/settings')}`"
        >
          <Cog6ToothIcon class="w-3.5 h-3.5" />
          <span>Configuración</span>
        </NuxtLink>

        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
