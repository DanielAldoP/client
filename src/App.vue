<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <RouterView />
    <NotificationToast :toasts="notificationStore.toasts" @remove="notificationStore.removeToast" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useAuthStore, useNotificationStore } from '@/stores'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

onMounted(() => {
  // Initialize auth state on app load
  authStore.initializeAuth()
})
</script>