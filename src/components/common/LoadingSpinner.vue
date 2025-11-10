<template>
  <div
    :class="[
      'flex items-center justify-center',
      overlay ? 'fixed inset-0 bg-black bg-opacity-50 z-50' : 'w-full h-full',
      containerClass
    ]"
  >
    <div class="flex flex-col items-center space-y-4">
      <div
        :class="[
          'loading-spinner',
          size === 'sm' ? 'w-4 h-4' : '',
          size === 'md' ? 'w-6 h-6' : '',
          size === 'lg' ? 'w-8 h-8' : '',
          size === 'xl' ? 'w-12 h-12' : '',
          sizeClass
        ]"
      />
      <p
        v-if="text"
        :class="[
          'text-sm font-medium',
          overlay ? 'text-white' : 'text-gray-600'
        ]"
      >
        {{ text }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  overlay: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    default: ''
  },
  sizeClass: {
    type: String,
    default: ''
  },
  containerClass: {
    type: String,
    default: ''
  }
})
</script>