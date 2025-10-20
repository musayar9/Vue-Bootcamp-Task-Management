<template>
  <div id="app">
    <AppHeader />
    <main class="min-h-screen bg-gray-50 py-8">
      <div class="container mx-auto px-4">
        <router-view />
      </div>
    </main>
  </div>
</template>
<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import { useTaskStore } from './stores/taskStore.js'
import { onMounted } from 'vue'

const taskStore = useTaskStore()
onMounted(() => {
  taskStore.loadFromLocalStorage()
})
</script>
<style scoped></style>
