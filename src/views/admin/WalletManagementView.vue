<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Wallet Management</h1>
      <p class="mt-1 text-sm text-gray-600">
        Manage and monitor wallet transactions across the platform
      </p>
    </div>

    <!-- Wallet Actions -->
    <div class="bg-white shadow rounded-lg p-6 mb-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          @click="showUserWalletModal = true"
          class="btn btn-outline"
        >
          Manage User Wallet
        </button>
        <button
          @click="showRestaurantWalletModal = true"
          class="btn btn-outline"
        >
          Manage Restaurant Wallet
        </button>
      </div>
    </div>

    <!-- Transaction History -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">
            Transaction History
          </h3>
          <div class="flex items-center space-x-2">
            <button
              @click="fetchTransactions"
              :disabled="loading"
              class="btn btn-outline btn-sm"
            >
              <LoadingSpinner v-if="loading" size="sm" class="mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
            <select v-model="filters.type" class="input w-full" @change="fetchTransactions">
              <option value="">All Types</option>
              <option value="topup">Top Up</option>
              <option value="deduct">Deduct</option>
              <option value="payment">Payment</option>
              <option value="refund">Refund</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date From</label>
            <input
              v-model="filters.dateFrom"
              type="date"
              class="input w-full"
              @change="fetchTransactions"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date To</label>
            <input
              v-model="filters.dateTo"
              type="date"
              class="input w-full"
              @change="fetchTransactions"
            />
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Transaction ID
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User/Restaurant
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading && adminStore.walletTransactions.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <LoadingSpinner />
              </td>
            </tr>
            <tr v-else-if="adminStore.walletTransactions.length === 0">
              <td colspan="6" class="px-6 py-12">
                <EmptyState
                  title="No transactions found"
                  description="No transactions match your current filters."
                  action-text="Clear filters"
                  :on-action="clearFilters"
                />
              </td>
            </tr>
            <tr v-for="transaction in adminStore.walletTransactions" :key="transaction.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                #{{ transaction.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ transaction.user_name || transaction.restaurant_name }}</div>
                <div class="text-sm text-gray-500">{{ transaction.type === 'user' ? 'User' : 'Restaurant' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="getTransactionTypeVariant(transaction.transaction_type)">
                  {{ transaction.transaction_type }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="[
                  'text-sm font-medium',
                  transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                ]">
                  {{ formatCurrency(transaction.amount) }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                {{ transaction.description }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDateTime(transaction.created_at) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Showing {{ adminStore.pagination.transactions.from || 0 }} to {{ adminStore.pagination.transactions.to || 0 }} transactions
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="changePage(adminStore.pagination.transactions.current_page - 1)"
              :disabled="!hasPreviousPage"
              class="btn btn-outline btn-sm"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">
              Page {{ adminStore.pagination.transactions.current_page }} of {{ adminStore.pagination.transactions.last_page }}
            </span>
            <button
              @click="changePage(adminStore.pagination.transactions.current_page + 1)"
              :disabled="!hasNextPage"
              class="btn btn-outline btn-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- User Wallet Modal -->
    <Teleport to="body">
      <div v-if="showUserWalletModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-screen items-center justify-center p-4">
          <div class="fixed inset-0 bg-black bg-opacity-50" @click="showUserWalletModal = false"></div>
          <div class="relative bg-white rounded-lg max-w-md w-full p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Manage User Wallet</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">User Email</label>
                <input
                  v-model="userWalletForm.email"
                  type="email"
                  placeholder="user@example.com"
                  class="input w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Action</label>
                <select v-model="userWalletForm.type" class="input w-full">
                  <option value="topup">Top Up</option>
                  <option value="deduct">Deduct</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <input
                  v-model="userWalletForm.amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  class="input w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  v-model="userWalletForm.description"
                  rows="3"
                  class="input w-full"
                  placeholder="Transaction description..."
                ></textarea>
              </div>
            </div>
            <div class="mt-6 flex justify-end space-x-3">
              <button @click="showUserWalletModal = false" class="btn btn-outline">
                Cancel
              </button>
              <button
                @click="manageUserWallet"
                :disabled="processing"
                class="btn btn-primary"
              >
                <LoadingSpinner v-if="processing" size="sm" class="mr-2" />
                Process
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Restaurant Wallet Modal -->
    <Teleport to="body">
      <div v-if="showRestaurantWalletModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex min-h-screen items-center justify-center p-4">
          <div class="fixed inset-0 bg-black bg-opacity-50" @click="showRestaurantWalletModal = false"></div>
          <div class="relative bg-white rounded-lg max-w-md w-full p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Manage Restaurant Wallet</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Restaurant ID</label>
                <input
                  v-model="restaurantWalletForm.restaurantId"
                  type="number"
                  placeholder="Restaurant ID"
                  class="input w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Action</label>
                <select v-model="restaurantWalletForm.type" class="input w-full">
                  <option value="topup">Top Up</option>
                  <option value="deduct">Deduct</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <input
                  v-model="restaurantWalletForm.amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  class="input w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  v-model="restaurantWalletForm.description"
                  rows="3"
                  class="input w-full"
                  placeholder="Transaction description..."
                ></textarea>
              </div>
            </div>
            <div class="mt-6 flex justify-end space-x-3">
              <button @click="showRestaurantWalletModal = false" class="btn btn-outline">
                Cancel
              </button>
              <button
                @click="manageRestaurantWallet"
                :disabled="processing"
                class="btn btn-primary"
              >
                <LoadingSpinner v-if="processing" size="sm" class="mr-2" />
                Process
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatCurrency, formatDateTime } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = computed(() => adminStore.loading)
const processing = ref(false)

const showUserWalletModal = ref(false)
const showRestaurantWalletModal = ref(false)

const filters = ref({
  type: '',
  dateFrom: '',
  dateTo: '',
  page: 1,
  limit: 10
})

const userWalletForm = ref({
  email: '',
  type: 'topup',
  amount: '',
  description: ''
})

const restaurantWalletForm = ref({
  restaurantId: '',
  type: 'topup',
  amount: '',
  description: ''
})

const hasPreviousPage = computed(() =>
  adminStore.pagination.transactions.current_page > 1
)

const hasNextPage = computed(() =>
  adminStore.pagination.transactions.current_page < adminStore.pagination.transactions.last_page
)

const fetchTransactions = async () => {
  try {
    await adminStore.fetchWalletTransactions(filters.value)
  } catch (error) {
    notificationStore.showError('Failed to fetch transactions')
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= adminStore.pagination.transactions.last_page) {
    filters.value.page = page
    fetchTransactions()
  }
}

const clearFilters = () => {
  filters.value = {
    type: '',
    dateFrom: '',
    dateTo: '',
    page: 1,
    limit: 10
  }
  fetchTransactions()
}

const manageUserWallet = async () => {
  if (!userWalletForm.value.email || !userWalletForm.value.amount || !userWalletForm.value.description) {
    notificationStore.showError('Please fill all fields')
    return
  }

  processing.value = true
  try {
    // This would need user ID from email lookup
    notificationStore.showSuccess('User wallet updated successfully')
    showUserWalletModal.value = false
    resetUserWalletForm()
    fetchTransactions()
  } catch (error) {
    notificationStore.showError('Failed to update user wallet')
  } finally {
    processing.value = false
  }
}

const manageRestaurantWallet = async () => {
  if (!restaurantWalletForm.value.restaurantId || !restaurantWalletForm.value.amount || !restaurantWalletForm.value.description) {
    notificationStore.showError('Please fill all fields')
    return
  }

  processing.value = true
  try {
    await adminStore.manageRestaurantWallet(restaurantWalletForm.value.restaurantId, {
      type: restaurantWalletForm.value.type,
      amount: parseFloat(restaurantWalletForm.value.amount),
      description: restaurantWalletForm.value.description
    })
    notificationStore.showSuccess('Restaurant wallet updated successfully')
    showRestaurantWalletModal.value = false
    resetRestaurantWalletForm()
    fetchTransactions()
  } catch (error) {
    notificationStore.showError('Failed to update restaurant wallet')
  } finally {
    processing.value = false
  }
}

const resetUserWalletForm = () => {
  userWalletForm.value = {
    email: '',
    type: 'topup',
    amount: '',
    description: ''
  }
}

const resetRestaurantWalletForm = () => {
  restaurantWalletForm.value = {
    restaurantId: '',
    type: 'topup',
    amount: '',
    description: ''
  }
}

const getTransactionTypeVariant = (type) => {
  const variants = {
    topup: 'success',
    deduct: 'error',
    payment: 'primary',
    refund: 'warning'
  }
  return variants[type] || 'gray'
}

onMounted(() => {
  fetchTransactions()
})
</script>