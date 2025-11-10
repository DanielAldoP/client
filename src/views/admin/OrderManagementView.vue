<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Order Management</h1>
      <p class="mt-1 text-sm text-gray-600">
        Monitor and manage all platform orders
      </p>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Search orders..."
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select v-model="filters.status" class="input w-full" @change="fetchOrders">
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Date From</label>
          <input
            v-model="filters.dateFrom"
            type="date"
            class="input w-full"
            @change="fetchOrders"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Date To</label>
          <input
            v-model="filters.dateTo"
            type="date"
            class="input w-full"
            @change="fetchOrders"
          />
        </div>
      </div>
    </div>

    <!-- Orders table -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">
            Orders ({{ adminStore.totalOrders }})
          </h3>
          <div class="flex items-center space-x-2">
            <button
              @click="fetchOrders"
              :disabled="loading"
              class="btn btn-outline btn-sm"
            >
              <LoadingSpinner v-if="loading" size="sm" class="mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Order
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Restaurant
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Delivery Date
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading && adminStore.orders.length === 0">
              <td colspan="7" class="px-6 py-12 text-center">
                <LoadingSpinner />
              </td>
            </tr>
            <tr v-else-if="adminStore.orders.length === 0">
              <td colspan="7" class="px-6 py-12">
                <EmptyState
                  title="No orders found"
                  description="No orders match your current filters."
                  action-text="Clear filters"
                  :on-action="clearFilters"
                />
              </td>
            </tr>
            <tr v-for="order in adminStore.orders" :key="order.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">#{{ order.id }}</div>
                <div class="text-sm text-gray-500">{{ formatDate(order.created_at) }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ order.customer_name || 'N/A' }}</div>
                <div class="text-sm text-gray-500">{{ order.customer_email || 'N/A' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ order.restaurant_name || 'N/A' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatDate(order.delivery_date) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatCurrency(order.total_amount) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="getStatusVariant(order.status)">
                  {{ order.status }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  @click="viewOrderDetails(order)"
                  class="btn btn-outline btn-sm"
                >
                  View Details
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Showing {{ adminStore.pagination.orders.from || 0 }} to {{ adminStore.pagination.orders.to || 0 }} of {{ adminStore.totalOrders }} results
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="changePage(adminStore.pagination.orders.current_page - 1)"
              :disabled="!hasPreviousPage"
              class="btn btn-outline btn-sm"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">
              Page {{ adminStore.pagination.orders.current_page }} of {{ adminStore.pagination.orders.last_page }}
            </span>
            <button
              @click="changePage(adminStore.pagination.orders.current_page + 1)"
              :disabled="!hasNextPage"
              class="btn btn-outline btn-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatDate, formatCurrency, debounce } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = computed(() => adminStore.loading)

const filters = ref({
  search: '',
  status: '',
  dateFrom: '',
  dateTo: '',
  page: 1,
  limit: 10
})

const hasPreviousPage = computed(() =>
  adminStore.pagination.orders.current_page > 1
)

const hasNextPage = computed(() =>
  adminStore.pagination.orders.current_page < adminStore.pagination.orders.last_page
)

const debouncedSearch = debounce(() => {
  fetchOrders()
}, 500)

const fetchOrders = async () => {
  try {
    await adminStore.fetchOrders({
      ...filters.value,
      page: filters.value.page
    })
  } catch (error) {
    notificationStore.showError('Failed to fetch orders')
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= adminStore.pagination.orders.last_page) {
    filters.value.page = page
    fetchOrders()
  }
}

const clearFilters = () => {
  filters.value = {
    search: '',
    status: '',
    dateFrom: '',
    dateTo: '',
    page: 1,
    limit: 10
  }
  fetchOrders()
}

const viewOrderDetails = (order) => {
  // This would typically open a modal or navigate to details page
  notificationStore.showInfo(`Viewing details for order #${order.id}`)
}

const getStatusVariant = (status) => {
  const variants = {
    pending: 'warning',
    confirmed: 'primary',
    delivered: 'success',
    cancelled: 'error'
  }
  return variants[status] || 'gray'
}

onMounted(() => {
  fetchOrders()
})
</script>