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
      <StatCard
        title="Tamamlanan"
        color="green"
        icon="✅"
        :value="taskStore.statusTasks('Tamamlanan')"
      />
      <StatCard
        title="Devam Eden"
        color="yellow"
        icon="⏳"
        :value="taskStore.statusTasks('Devam Ediyor')"
      />
      <StatCard
        title="Toplam Görev"
        color="red"
        icon="⏸️"
        :value="taskStore.statusTasks('Beklemede')"
      />
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold mb-4">Son Eklenen Görevler</h3>
      <div v-if="recentTasks.length === 0" class="text-gray-500 text-center py-8">
        Henüz görev eklenmemiş
      </div>
      <div v-else class="space-y-3">
        <TaskCard
          v-for="task in recentTasks"
          :key="task.id"
          :task="task"
          @update="handleTaskUpdate"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import StatCard from '../components/common/StatCard.vue'
import { useTaskStore } from '../stores/taskStore.js'
import TaskCard from "../components/tasks/TaskCard.vue"
const taskStore = useTaskStore()

const recentTasks = computed(() =>
  taskStore.tasks
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
)

const handleTaskUpdate = (taskId, updates) => {
  taskStore.updateTask(taskId, updates)
}
</script>
<style scoped></style>
