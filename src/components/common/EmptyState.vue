<template>
  <div class="text-center py-12">
    <component
      :is="icon"
      v-if="icon"
      :class="[
        'mx-auto h-12 w-12 text-gray-400',
        iconClass
      ]"
    />
    <h3
      v-if="title"
      class="mt-4 text-lg font-medium text-gray-900"
    >
      {{ title }}
    </h3>
    <p
      v-if="description"
      class="mt-2 text-sm text-gray-500"
    >
      {{ description }}
    </p>
    <div class="mt-6" v-if="$slots.action">
      <slot name="action" />
    </div>
    <div class="mt-6" v-else-if="actionText && onAction">
      <button
        @click="onAction"
        class="btn btn-primary"
      >
        {{ actionText }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: [String, Object],
    default: null
  },
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  actionText: {
    type: String,
    default: ''
  },
  onAction: {
    type: Function,
    default: null
  },
  iconClass: {
    type: String,
    default: ''
  }
})
</script>