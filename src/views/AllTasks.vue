<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-gray-900">Görevler</h2>
      <router-link
        to="/add-task"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Yeni Görev Ekle
      </router-link>
    </div>

    <!-- Filtreler -->

    <div class="bg-white rounded-lg shadow p-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Arama</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Görev Ara"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
          <select
            v-model="selectedCategory"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tüm Kategoriler</option>
            <option v-for="category in taskStore.categories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
        
        
         <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Durum</label>
          <select
            v-model="selectedStatus"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tüm Durumlar</option>
            <option v-for="status in taskStore.statuses" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="bg-white rounded-lg shadow">
      <div v-if="filteredTasks.length === 0" class="text-center py-12">
      <p class="text-gray-500">Görev Bulunamadı</p>
        
      </div>
      <div v-else class="divide-y divide-emerald-300 p-4 space-y-8">
        <TaskCard v-for="task in filteredTasks" :key="task.id" :task="task" @update="handleTaskUpdate" class="p-4"/>
      </div>
    </div>
    
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/taskStore.js'
import TaskCard from "../components/tasks/TaskCard.vue"
const taskStore = useTaskStore()

const searchQuery = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')

const filteredTasks = computed(() => {
  let filtered = taskStore.tasks

  if (searchQuery.value) {
    filtered = filtered.filter(
      (task) =>
        task.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.value.toLowerCase()),
    )
  }

  if (selectedCategory.value) {
    filtered = filtered.filter((task) => task.category === selectedCategory.value)
  }

  if (selectedStatus.value) {
    filtered = filtered.filter((task) => task.status === selectedStatus.value)
  }

  return filtered.sort((a, b) => new Date(b.updateAt) - new Date(a.updateAt))
})

const handleTaskUpdate = (taskId, updates) => {
  taskStore.updateTask(taskId, updates)
}
</script>

<style scoped></style>
