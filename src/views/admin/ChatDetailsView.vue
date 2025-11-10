<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <router-link
        to="/admin/support"
        class="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <svg class="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Support
      </router-link>
      <h1 class="text-2xl font-bold text-gray-900 mt-4">Chat Details</h1>
      <p class="mt-1 text-sm text-gray-600">
        Conversation with {{ chat?.user_name || 'Loading...' }}
      </p>
    </div>

    <div v-if="loading" class="flex justify-center py-12">
      <LoadingSpinner />
    </div>

    <div v-else-if="!chat" class="bg-white shadow rounded-lg p-6">
      <EmptyState
        title="Chat not found"
        description="The chat you're looking for doesn't exist or has been removed."
        action-text="Back to Support"
        :on-action="() => $router.push('/admin/support')"
      />
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Chat Info Sidebar -->
      <div class="lg:col-span-1 space-y-6">
        <!-- User Info -->
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">User Information</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700">Name</label>
              <p class="mt-1 text-sm text-gray-900">{{ chat.user_name }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <p class="mt-1 text-sm text-gray-900">{{ chat.user_email }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Role</label>
              <p class="mt-1 text-sm text-gray-900">{{ chat.user_role }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Status</label>
              <Badge :variant="getStatusVariant(chat.status)">
                {{ chat.status }}
              </Badge>
            </div>
          </div>
        </div>

        <!-- Chat Info -->
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Chat Details</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700">Subject</label>
              <p class="mt-1 text-sm text-gray-900">{{ chat.subject }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Created</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDateTime(chat.created_at) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Last Message</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatRelativeTime(chat.last_message_at) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Total Messages</label>
              <p class="mt-1 text-sm text-gray-900">{{ messages.length }}</p>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Actions</h3>
          <div class="space-y-3">
            <button
              v-if="chat.status === 'active'"
              @click="closeChat"
              :disabled="processing"
              class="w-full btn btn-outline"
            >
              Close Chat
            </button>
            <button
              @click="assignToMe"
              :disabled="processing"
              class="w-full btn btn-primary"
            >
              Assign to Me
            </button>
            <router-link
              to="/admin/support"
              class="w-full btn btn-outline"
            >
              Back to All Chats
            </router-link>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <div class="lg:col-span-3">
        <div class="bg-white shadow rounded-lg">
          <!-- Chat Header -->
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span class="text-sm font-medium text-primary-600">
                    {{ getInitials(chat.user_name) }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ chat.user_name }}</p>
                  <p class="text-xs text-gray-500">{{ chat.subject }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <Badge :variant="getStatusVariant(chat.status)">
                  {{ chat.status }}
                </Badge>
                <span class="text-xs text-gray-500">
                  {{ formatRelativeTime(chat.last_message_at) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Messages List -->
          <div class="h-96 overflow-y-auto p-6 space-y-4">
            <div v-if="loadingMessages" class="flex justify-center">
              <LoadingSpinner />
            </div>
            <div v-else-if="messages.length === 0" class="text-center text-gray-500">
              No messages in this chat yet.
            </div>
            <div v-else>
              <div
                v-for="message in messages"
                :key="message.id"
                :class="[
                  'flex',
                  message.sender_type === 'admin' ? 'justify-end' : 'justify-start'
                ]"
              >
                <div class="flex items-start space-x-2 max-w-lg">
                  <div
                    v-if="message.sender_type === 'user'"
                    class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0"
                  >
                    <span class="text-xs font-medium text-gray-600">
                      {{ getInitials(chat.user_name) }}
                    </span>
                  </div>
                  <div>
                    <div
                      :class="[
                        'px-4 py-2 rounded-lg max-w-xs lg:max-w-md',
                        message.sender_type === 'admin'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      ]"
                    >
                      <p class="text-sm whitespace-pre-wrap">{{ message.message }}</p>
                    </div>
                    <p
                      :class="[
                        'text-xs mt-1',
                        message.sender_type === 'admin' ? 'text-right text-gray-500' : 'text-gray-500'
                      ]"
                    >
                      {{ formatDateTime(message.created_at) }}
                    </p>
                  </div>
                  <div
                    v-if="message.sender_type === 'admin'"
                    class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0"
                  >
                    <span class="text-xs font-medium text-primary-600">A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Input -->
          <div v-if="chat.status === 'active'" class="px-6 py-4 border-t border-gray-200">
            <div class="flex space-x-3">
              <textarea
                v-model="newMessage"
                placeholder="Type your message..."
                rows="3"
                class="input flex-1 resize-none"
                @keydown.ctrl.enter="sendMessage"
              ></textarea>
              <div class="flex flex-col space-y-2">
                <button
                  @click="sendMessage"
                  :disabled="!newMessage.trim() || sendingMessage"
                  class="btn btn-primary"
                >
                  <LoadingSpinner v-if="sendingMessage" size="sm" class="mr-2" />
                  Send
                </button>
                <span class="text-xs text-gray-500 text-center">
                  Ctrl+Enter to send
                </span>
              </div>
            </div>
          </div>
          <div v-else class="px-6 py-4 border-t border-gray-200">
            <div class="text-center text-gray-500">
              This chat is {{ chat.status }}. No new messages can be sent.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatDateTime, formatRelativeTime, getInitials } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = ref(false)
const loadingMessages = ref(false)
const sendingMessage = ref(false)
const processing = ref(false)

const chat = ref(null)
const messages = ref([])
const newMessage = ref('')

const fetchChat = async () => {
  loading.value = true
  try {
    // Mock data - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    chat.value = {
      id: parseInt(route.params.id),
      user_name: 'John Doe',
      user_email: 'john@example.com',
      user_role: 'customer',
      subject: 'Order delivery issue',
      status: 'active',
      created_at: '2024-01-15T10:00:00Z',
      last_message_at: '2024-01-15T10:30:00Z'
    }

    await fetchMessages()
  } catch (error) {
    notificationStore.showError('Failed to fetch chat details')
  } finally {
    loading.value = false
  }
}

const fetchMessages = async () => {
  loadingMessages.value = true
  try {
    // Mock data - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 300))

    messages.value = [
      {
        id: 1,
        message: 'Hi, I have an issue with my order delivery. It was supposed to arrive 30 minutes ago but still no sign of it.',
        sender_type: 'user',
        created_at: '2024-01-15T10:00:00Z'
      },
      {
        id: 2,
        message: 'Hello! I\'d be happy to help you with your delivery issue. Can you please provide your order number so I can check the status?',
        sender_type: 'admin',
        created_at: '2024-01-15T10:05:00Z'
      },
      {
        id: 3,
        message: 'My order number is #12345. I ordered from Tasty Bites and it was supposed to be delivered at 9:30 AM.',
        sender_type: 'user',
        created_at: '2024-01-15T10:30:00Z'
      }
    ]
  } catch (error) {
    notificationStore.showError('Failed to fetch messages')
  } finally {
    loadingMessages.value = false
  }
}

const sendMessage = async () => {
  if (!newMessage.value.trim() || !chat.value) return

  sendingMessage.value = true
  try {
    // Mock API call - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    const message = {
      id: Date.now(),
      message: newMessage.value,
      sender_type: 'admin',
      created_at: new Date().toISOString()
    }

    messages.value.push(message)
    newMessage.value = ''
    chat.value.last_message_at = message.created_at
    notificationStore.showSuccess('Message sent successfully')
  } catch (error) {
    notificationStore.showError('Failed to send message')
  } finally {
    sendingMessage.value = false
  }
}

const closeChat = async () => {
  processing.value = true
  try {
    // Mock API call - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    chat.value.status = 'closed'
    notificationStore.showSuccess('Chat closed successfully')
  } catch (error) {
    notificationStore.showError('Failed to close chat')
  } finally {
    processing.value = false
  }
}

const assignToMe = async () => {
  processing.value = true
  try {
    // Mock API call - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    notificationStore.showSuccess('Chat assigned to you successfully')
  } catch (error) {
    notificationStore.showError('Failed to assign chat')
  } finally {
    processing.value = false
  }
}

const getStatusVariant = (status) => {
  const variants = {
    active: 'success',
    pending: 'warning',
    closed: 'gray'
  }
  return variants[status] || 'gray'
}

onMounted(() => {
  fetchChat()
})
</script>