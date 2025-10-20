<template>
  <header class="bg-white shadow-sm border-b">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center space-x-4">
          <h1 class="text-xl font-bold text-gray-900">Task Manager</h1>
        </div>

        <nav class="flex space-x-4">
          <router-link
            to="/"
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
            :class="{ 'bg-blue-100 text-blue-700': $route.name === 'dashboard' }"
          >
            Dashboard
          </router-link>
          <router-link
            to="/tasks"
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
            :class="{ 'bg-blue-100 text-blue-700': $route.name === 'tasks' }"
          >
            Görevler
          </router-link>
          <router-link
            to="/add-task"
            class="px-3 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Yeni Görev
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup></script>

<style  scoped></style>
