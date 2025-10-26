<template>
  <div class="bg-white border rounded-lg p-4 hove:shadow-md transition-shadow">
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <h4 class="font-semibolf text-gray-900">{{ task.title }}</h4>
        <p class="text-gray-600 text-sm mt-1">{{ task.description }}</p>

        <div class="flex items-center space-x-4 mt-3">
          <span class="px-2 py-1 text-xs rounded-full" :categoryClass>
            {{ task.category }}
          </span>
          <span class="px-2 py-1 text-xs rounded-full" :statusClass>
            {{ task.status }}
          </span>

          <span class="text-xs text-gray-500">
            {{ formDate(task.createdAt) }}
          </span>
        </div>
      </div>

      <div class="flex items-center space-x-2 ml-4">
        <button
          class="p-1 text-gray-400 hover:text-blue-600"
          :title="`${nextStatus} olarak iaşretle`"
          @click="$emit('update', task.id, { status: nextStatus })"
        >
          ⏭️
        </button>
        <router-link
          :to="`/task/${task.id}`"
          class="p-1 text-gray-400 hover:text-blue-600"
          title="Detayları görüntüle"
          >👁️</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  task: Object,
})
defineEmits(['update'])

const categoryClass = computed(() => {
  const classes = {
    iş: 'bg-blue-100 text-blue-800',
    Kişisel: 'bg-green-100 text-green-800',
    Alışveriş: 'bg-pruple-100 text-purple-800',
  }
  return classes[props.task.category] || 'bg-gray-100 text-gray-800'
})

const statusClass = computed(() => {
  const classes = {
    Beklemede: 'bg-red-100 text-red-800',
    'Devam Ediyor': 'bg-yellow-100 text-yellow-800',
    Tamamlandı: 'bg-green-100 text-green-800',
  }

  return classes[props.task.status] || 'bg-gray-100 text-gray-800'
})

const nextStatus = computed(() => {
  const statusFlow = {
    Beklemede: 'Devam Ediyor',
    'Devam Ediyor': 'Tamamlandı',
    Tamamlandı: 'Beklemede',
  }
  return statusFlow[props.task.status]
})

const formDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('tr-TR')
}
</script>

<style lang="scss" scoped></style>
