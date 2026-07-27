<script setup lang="ts">
import { CheckCircleIcon } from '@heroicons/vue/20/solid'

const { toastMessage, toastVisible } = useToast()
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 text-sm z-50 transition-all duration-300"
      :class="toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'"
    >
      <CheckCircleIcon class="w-5 h-5 flex-shrink-0" />
      <span>{{ toastMessage }}</span>
    </div>
  </Teleport>
</template>
