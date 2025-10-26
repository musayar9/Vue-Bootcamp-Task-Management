<template>
  <div v-if="task" class="max-w-4xl mx-auto">
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex items-start justify-between mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ task.title }}</h1>
          <div class="flex items-center space-x-4 mt-2">
            <span class="px-3 py-1 text-sm rounded-full" :class="categoryClass">
              {{ task.category }}
            </span>
            <span class="px-3 py-1 text-sm rounded-full" :class="statusClass">
              {{ task.status }}
            </span>
            <span class="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-800">
              {{ task.priority }} Öncelik
            </span>
          </div>
        </div>
        
        <div class="flex items-center space-x-2">
          <button 
            @click="updateStatus"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {{ nextStatus }} Yap
          </button>
          <button 
            @click="deleteTask"
            class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Sil
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <h3 class="text-lg font-semibold mb-3">Açıklama</h3>
          <p class="text-gray-700 leading-relaxed">
            {{ task.description || 'Açıklama eklenmemiş.' }}
          </p>
        </div>
        
        <div class="space-y-4">
          <div>
            <h4 class="font-semibold text-gray-900">Oluşturulma Tarihi</h4>
            <p class="text-gray-600">{{ formatDate(task.createdAt) }}</p>
          </div>
          <div>
            <h4 class="font-semibold text-gray-900">Son Güncelleme</h4>
            <p class="text-gray-600">{{ formatDate(task.updatedAt) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div v-else class="text-center py-12">
    <p class="text-gray-500">Görev bulunamadı</p>
    <router-link to="/tasks" class="text-blue-600 hover:underline mt-2 inline-block">
      Görevlere dön
    </router-link>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore.js'

const route = useRoute()
const router = useRouter()
const taskStore = useTaskStore()

console.log('route', route.params.id)
const task = computed(() => taskStore.tasks.find((t) => t.id === parseInt(route.params.id)))
const categoryClass = computed(() => {
  const classes = {
    İş: 'bg-blue-100 text-blue-800',
    Kişisel: 'bg-green-100 text-green-800',
    Alışveriş: 'bg-purple-100 text-purple-800',
  }
  return classes[task.value?.category] || 'bg-gray-100 text-gray-800'
})

const statusClass = computed(() => {
  const classes = {
    Beklemede: 'bg-red-100 text-red-800',
    'Devam Ediyor': 'bg-yellow-100 text-yellow-800',
    Tamamlandı: 'bg-green-100 text-green-800',
  }
  return classes[task.value?.status] || 'bg-gray-100 text-gray-800'
})

const nextStatus = computed(() => {
  const statusFlow = {
    Beklemede: 'Devam Ediyor',
    'Devam Ediyor': 'Tamamlandı',
    Tamamlandı: 'Beklemede',
  }
  return statusFlow[task.value?.status]
})

const updateStatus = () => {
  if (task.value) {
    taskStore.updateTask(task.value.id, { status: nextStatus.value })
  }
}
const deleteTask = () => {
  if (task.value && confirm('Bu görevi silmek istediğinizden emin misiniz?')) {
    taskStore.deleteTask(task.value.id)
    router.push('/')
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style lang="scss" scoped></style>
