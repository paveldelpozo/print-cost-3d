<script setup lang="ts">
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    @click="toggleTheme"
    class="text-xs bg-[var(--bg-hover)] hover:bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)] p-2 rounded-lg transition-all border border-[var(--border-default)]"
    :aria-label="`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`"
  >
    <SunIcon v-if="theme === 'dark'" class="w-4 h-4" />
    <MoonIcon v-else class="w-4 h-4" />
  </button>
</template>
