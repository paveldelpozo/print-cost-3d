<script setup lang="ts">
useHead({ title: 'PrintCost 3D — Filamentos' })

const store = useCostStore()

onMounted(() => {
  store.initFilamentData()
  store.initMaterialProfiles()
})
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <FilamentManager />
  </div>
</template>