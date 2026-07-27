<script setup lang="ts">
const { initTheme } = useTheme()

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
    <AppHeader />
    <main class="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
      <slot />
    </main>
    <AppFooter />
    <ToastNotification />
  </div>
</template>
