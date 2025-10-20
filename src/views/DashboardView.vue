<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-gray-900">Dashboard</h2>
      <router-link
        to="/add-task"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >Yeni Görev Ekle</router-link
      >
    </div>

    <!-- İstatistik Kartları -->

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatCard title="Toplam Görev" color="blue" icon="📋" :value="taskStore.totalTasks" />
      <StatCard title="Tamamlanan" color="green" icon="✅" :value="taskStore.statusTasks('Tamamlanan')" />
      <StatCard title="Devam Eden" color="yellow" icon="⏳" :value="taskStore.statusTasks('Devam Ediyor')" />
      <StatCard title="Toplam Görev" color="red" icon="⏸️" :value="taskStore.statusTasks('Beklemede')" />
    </div>
  </div>
</template>
<script setup>
import StatCard from '../components/common/StatCard.vue'
import { useTaskStore } from '../stores/taskStore.js'
const taskStore = useTaskStore()
</script>
<style scoped></style>
