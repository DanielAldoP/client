<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Support Center</h1>
      <p class="mt-1 text-sm text-gray-600">
        Handle customer support requests and chat with users
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-blue-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Total Chats</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.totalChats }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Unread Chats</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.unreadChats }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-green-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Resolved Today</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.resolvedToday }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-purple-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Avg Response Time</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.avgResponseTime }}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Chat List -->
      <div class="lg:col-span-1">
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">Active Chats</h3>
          </div>
          <div class="overflow-y-auto max-h-96">
            <div v-if="loading" class="p-6 text-center">
              <LoadingSpinner />
            </div>
            <div v-else-if="chats.length === 0" class="p-6">
              <EmptyState
                title="No active chats"
                description="No support chats are currently active."
              />
            </div>
            <div v-else>
              <div
                v-for="chat in chats"
                :key="chat.id"
                @click="selectChat(chat)"
                :class="[
                  'px-6 py-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50',
                  selectedChat?.id === chat.id ? 'bg-primary-50' : ''
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-3">
                    <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                      <span class="text-xs font-medium text-primary-600">
                        {{ getInitials(chat.user_name) }}
                      </span>
                    </div>
                    <div>
                      <p class="text-sm font-medium text-gray-900">{{ chat.user_name }}</p>
                      <p class="text-xs text-gray-500">{{ chat.subject }}</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <Badge
                      v-if="chat.unread_count > 0"
                      variant="error"
                      class="mb-1"
                    >
                      {{ chat.unread_count }}
                    </Badge>
                    <p class="text-xs text-gray-500">{{ formatRelativeTime(chat.last_message_at) }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Chat Messages -->
      <div class="lg:col-span-2">
        <div v-if="!selectedChat" class="bg-white shadow rounded-lg h-96 flex items-center justify-center">
          <EmptyState
            title="Select a chat"
            description="Choose a chat from the list to start messaging."
          />
        </div>

        <div v-else class="bg-white shadow rounded-lg">
          <!-- Chat Header -->
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <span class="text-xs font-medium text-primary-600">
                    {{ getInitials(selectedChat.user_name) }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ selectedChat.user_name }}</p>
                  <p class="text-xs text-gray-500">{{ selectedChat.subject }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <Badge :variant="getStatusVariant(selectedChat.status)">
                  {{ selectedChat.status }}
                </Badge>
                <button
                  @click="closeChat"
                  class="text-gray-400 hover:text-gray-500"
                >
                  <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Messages -->
          <div class="h-96 overflow-y-auto p-6 space-y-4">
            <div v-if="loadingMessages" class="flex justify-center">
              <LoadingSpinner />
            </div>
            <div v-else-if="messages.length === 0" class="text-center text-gray-500">
              No messages yet. Start the conversation!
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
                <div
                  :class="[
                    'max-w-xs lg:max-w-md px-4 py-2 rounded-lg',
                    message.sender_type === 'admin'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  ]"
                >
                  <p class="text-sm">{{ message.message }}</p>
                  <p
                    :class="[
                      'text-xs mt-1',
                      message.sender_type === 'admin' ? 'text-primary-200' : 'text-gray-500'
                    ]"
                  >
                    {{ formatDateTime(message.created_at) }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Input -->
          <div class="px-6 py-4 border-t border-gray-200">
            <div class="flex space-x-3">
              <input
                v-model="newMessage"
                type="text"
                placeholder="Type your message..."
                class="input flex-1"
                @keyup.enter="sendMessage"
              />
              <button
                @click="sendMessage"
                :disabled="!newMessage.trim() || sendingMessage"
                class="btn btn-primary"
              >
                <LoadingSpinner v-if="sendingMessage" size="sm" class="mr-2" />
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatRelativeTime, formatDateTime, getInitials } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = computed(() => adminStore.loading)
const loadingMessages = ref(false)
const sendingMessage = ref(false)

const selectedChat = ref(null)
const chats = ref([])
const messages = ref([])
const newMessage = ref('')

const stats = ref({
  totalChats: 0,
  unreadChats: 0,
  resolvedToday: 0,
  avgResponseTime: '2m'
})

const fetchChats = async () => {
  try {
    // Mock data - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    chats.value = [
      {
        id: 1,
        user_name: 'John Doe',
        subject: 'Order delivery issue',
        status: 'active',
        unread_count: 2,
        last_message_at: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        user_name: 'Jane Smith',
        subject: 'Payment problem',
        status: 'active',
        unread_count: 0,
        last_message_at: '2024-01-15T09:15:00Z'
      },
      {
        id: 3,
        user_name: 'Bob Johnson',
        subject: 'Restaurant quality complaint',
        status: 'pending',
        unread_count: 1,
        last_message_at: '2024-01-14T16:45:00Z'
      }
    ]

    stats.value = {
      totalChats: chats.value.length,
      unreadChats: chats.value.reduce((sum, chat) => sum + chat.unread_count, 0),
      resolvedToday: 5,
      avgResponseTime: '2m'
    }
  } catch (error) {
    notificationStore.showError('Failed to fetch chats')
  }
}

const selectChat = async (chat) => {
  selectedChat.value = chat
  await fetchMessages(chat.id)
}

const fetchMessages = async (chatId) => {
  loadingMessages.value = true
  try {
    // Mock data - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 300))

    messages.value = [
      {
        id: 1,
        message: 'Hi, I have an issue with my order delivery',
        sender_type: 'user',
        created_at: '2024-01-15T10:00:00Z'
      },
      {
        id: 2,
        message: 'Hello! I\'d be happy to help you with your delivery issue. Can you please provide your order number?',
        sender_type: 'admin',
        created_at: '2024-01-15T10:05:00Z'
      },
      {
        id: 3,
        message: 'My order number is #12345',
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
  if (!newMessage.value.trim() || !selectedChat.value) return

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
    notificationStore.showSuccess('Message sent successfully')
  } catch (error) {
    notificationStore.showError('Failed to send message')
  } finally {
    sendingMessage.value = false
  }
}

const closeChat = () => {
  selectedChat.value = null
  messages.value = []
  newMessage.value = ''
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
  fetchChats()
})
</script>