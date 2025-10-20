import AddTask from '@/views/AddTask.vue'
import AllTasks from '@/views/AllTasks.vue'
import DashboardView from '@/views/DashboardView.vue'
import TaskDetail from '@/views/TaskDetail.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/tasks', name: 'tasks', component: AllTasks },
    { path: '/add-task', name: 'add-task', component: AddTask },
    { path: '/task/:id', name: 'task-detail', component: TaskDetail, props: true },
  ],
})

export default router
