<template>
  <Teleport to="body">
    <div class="fixed top-4 right-4 z-50 space-y-2">
      <Transition
        v-for="toast in toasts"
        :key="toast.id"
        enter-active-class="transition duration-300 ease-out transform"
        enter-from-class="translate-x-full opacity-0"
        enter-to-class="translate-x-0 opacity-100"
        leave-active-class="transition duration-200 ease-in transform"
        leave-from-class="translate-x-0 opacity-100"
        leave-to-class="translate-x-full opacity-0"
        @before-leave="onToastLeave(toast.id)"
      >
        <div
          v-if="visibleToasts.includes(toast.id)"
          :class="[
            'max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden',
            toastClass
          ]"
        >
          <div class="p-4">
            <div class="flex items-start">
              <div class="flex-shrink-0">
                <!-- Success Icon -->
                <svg
                  v-if="toast.type === 'success'"
                  class="h-6 w-6 text-success-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <!-- Error Icon -->
                <svg
                  v-else-if="toast.type === 'error'"
                  class="h-6 w-6 text-error-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <!-- Warning Icon -->
                <svg
                  v-else-if="toast.type === 'warning'"
                  class="h-6 w-6 text-warning-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.82 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <!-- Info Icon -->
                <svg
                  v-else
                  class="h-6 w-6 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="ml-3 w-0 flex-1">
                <p
                  v-if="toast.title"
                  class="text-sm font-medium text-gray-900"
                >
                  {{ toast.title }}
                </p>
                <p
                  :class="[
                    'text-sm',
                    toast.title ? 'text-gray-500 mt-1' : 'text-gray-900'
                  ]"
                >
                  {{ toast.message }}
                </p>
              </div>
              <div class="ml-4 flex-shrink-0 flex">
                <button
                  @click="removeToast(toast.id)"
                  class="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <span class="sr-only">Dismiss</span>
                  <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <!-- Progress bar for auto-dismiss -->
          <div
            v-if="toast.duration > 0"
            class="h-1 bg-gray-200"
          >
            <div
              :class="[
                'h-full transition-all ease-linear',
                getProgressColor(toast.type)
              ]"
              :style="{
                width: `${getProgress(toast.id)}%`,
                transitionDuration: toast.duration + 'ms'
              }"
            />
          </div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  toasts: {
    type: Array,
    default: () => []
  },
  toastClass: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['remove'])

const visibleToasts = ref([])
const progress = ref({})

const startTimer = (toast) => {
  if (toast.duration > 0) {
    progress.value[toast.id] = 100

    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, toast.duration - elapsed)
      progress.value[toast.id] = (remaining / toast.duration) * 100

      if (remaining === 0) {
        clearInterval(interval)
        removeToast(toast.id)
      }
    }, 50)

    return interval
  }
}

const getProgress = (toastId) => {
  return progress.value[toastId] || 100
}

const getProgressColor = (type) => {
  switch (type) {
    case 'success':
      return 'bg-success-500'
    case 'error':
      return 'bg-error-500'
    case 'warning':
      return 'bg-warning-500'
    default:
      return 'bg-blue-500'
  }
}

const removeToast = (toastId) => {
  visibleToasts.value = visibleToasts.value.filter(id => id !== toastId)
  delete progress.value[toastId]
  emit('remove', toastId)
}

const onToastLeave = (toastId) => {
  // Toast is leaving, will be removed from DOM
}

// Watch for new toasts
const timers = new Map()

const startToastTimer = (toast) => {
  if (timers.has(toast.id)) {
    clearInterval(timers.get(toast.id))
  }

  const timer = startTimer(toast)
  if (timer) {
    timers.set(toast.id, timer)
  }

  visibleToasts.value.push(toast.id)
}

// Initialize existing toasts
onMounted(() => {
  props.toasts.forEach(startToastTimer)
})

// Clean up timers on unmount
onUnmounted(() => {
  timers.forEach(timer => clearInterval(timer))
})
</script>