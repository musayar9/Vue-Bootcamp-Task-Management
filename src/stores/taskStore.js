import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', () => {
  // state
  const tasks = ref([])
  const categories = ref(['İş', 'Kişisel', 'Alışveriş'])
  const statuses = ref(['Beklemede', 'Devam Ediyor', 'Tamamlandı'])

  // getters

  const totalTasks = computed(() => tasks.value.length)
  const completedTasks = computed(
    () => tasks.value.filter((item) => item.status === 'Tamamalandı').length,
  )

  const pendingTasks = computed(
    () => tasks.value.filter((item) => item.status === 'Beklemede').length,
  )
  const inProgressTasks = computed(
    () => tasks.value.filter((item) => item.status === 'Devam Ediyor').length,
  )

  const statusTasks = (statusVal) => {
    let status = computed(() => tasks.value.filter((item) => item.status === statusVal).length)
    return status
  }

  // actions
  const addTask = (task) => {
    const newTask = {
      id: Date.now() + tasks.value.length,
      title: task.title,
      description: task.description,
      category: task.category,
      status: 'Beklemede',
      priority: task.priority || 'Orta',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    tasks.value.push(newTask)
    saveToLocalStorage()
  }

  const updateTask = (id, updateTask) => {
    const index = tasks.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...updateTask,
        updatedAt: new Date().toISOString(),
      }
      saveToLocalStorage()
    }
  }

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter((task) => task.id !== id)
    saveToLocalStorage()
  }
  const saveToLocalStorage = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  const localFromStorage = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    if (savedTasks.length > 0) {
      tasks.value = savedTasks
    }
  }
  return {
    totalTasks,
    saveToLocalStorage,
    statusTasks,
    localFromStorage,
    deleteTask,
    updateTask,
    addTask,
    tasks,
    categories,
    statuses,
  }
})
