<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Restaurant Management</h1>
      <p class="mt-1 text-sm text-gray-600">
        Manage and verify restaurant applications
      </p>
    </div>

    <!-- Stats cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-blue-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Total Restaurants</dt>
              <dd class="text-lg font-medium text-gray-900">{{ adminStore.totalRestaurants }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Pending Verification</dt>
              <dd class="text-lg font-medium text-gray-900">{{ adminStore.pendingRestaurants.length }}</dd>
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
              <dt class="text-sm font-medium text-gray-500 truncate">Active Restaurants</dt>
              <dd class="text-lg font-medium text-gray-900">{{ activeRestaurants }}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Search restaurants..."
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select v-model="filters.status" class="input w-full" @change="fetchRestaurants">
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="rejected">Rejected</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">City</label>
          <input
            v-model="filters.city"
            type="text"
            placeholder="Filter by city"
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
      </div>
    </div>

    <!-- Restaurants table -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">
            Restaurants ({{ adminStore.totalRestaurants }})
          </h3>
          <div class="flex items-center space-x-2">
            <button
              @click="fetchRestaurants"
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
                Restaurant
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Owner
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                City
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading && adminStore.restaurants.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <LoadingSpinner />
              </td>
            </tr>
            <tr v-else-if="adminStore.restaurants.length === 0">
              <td colspan="6" class="px-6 py-12">
                <EmptyState
                  title="No restaurants found"
                  description="No restaurants match your current filters."
                  action-text="Clear filters"
                  :on-action="clearFilters"
                />
              </td>
            </tr>
            <tr v-for="restaurant in adminStore.restaurants" :key="restaurant.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-10 w-10 flex-shrink-0">
                    <img
                      v-if="restaurant.photo"
                      :src="restaurant.photo"
                      :alt="restaurant.name"
                      class="h-10 w-10 rounded-full object-cover"
                    />
                    <div v-else class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                      <svg class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ restaurant.name }}</div>
                    <div class="text-sm text-gray-500">{{ restaurant.full_address }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ restaurant.owner_name || 'N/A' }}</div>
                <div class="text-sm text-gray-500">{{ restaurant.owner_email || 'N/A' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ restaurant.city || 'N/A' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="getStatusVariant(restaurant.status)">
                  {{ restaurant.status }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(restaurant.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <router-link
                  v-if="restaurant.status === 'pending'"
                  :to="`/admin/restaurants/${restaurant.id}/verify`"
                  class="btn btn-primary btn-sm"
                >
                  Review
                </router-link>
                <button
                  @click="viewRestaurantDetails(restaurant)"
                  class="btn btn-outline btn-sm"
                >
                  View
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
            Showing {{ adminStore.pagination.restaurants.from || 0 }} to {{ adminStore.pagination.restaurants.to || 0 }} of {{ adminStore.totalRestaurants }} results
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="changePage(adminStore.pagination.restaurants.current_page - 1)"
              :disabled="!hasPreviousPage"
              class="btn btn-outline btn-sm"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">
              Page {{ adminStore.pagination.restaurants.current_page }} of {{ adminStore.pagination.restaurants.last_page }}
            </span>
            <button
              @click="changePage(adminStore.pagination.restaurants.current_page + 1)"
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
import { useRouter } from 'vue-router'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatDate, debounce } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const router = useRouter()
const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = computed(() => adminStore.loading)
const activeRestaurants = computed(() =>
  adminStore.restaurants.filter(r => r.status === 'active').length
)

const filters = ref({
  search: '',
  status: '',
  city: '',
  page: 1,
  limit: 10
})

const hasPreviousPage = computed(() =>
  adminStore.pagination.restaurants.current_page > 1
)

const hasNextPage = computed(() =>
  adminStore.pagination.restaurants.current_page < adminStore.pagination.restaurants.last_page
)

const debouncedSearch = debounce(() => {
  fetchRestaurants()
}, 500)

const fetchRestaurants = async () => {
  try {
    await adminStore.fetchRestaurants({
      ...filters.value,
      page: filters.value.page
    })
  } catch (error) {
    notificationStore.showError('Failed to fetch restaurants')
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= adminStore.pagination.restaurants.last_page) {
    filters.value.page = page
    fetchRestaurants()
  }
}

const clearFilters = () => {
  filters.value = {
    search: '',
    status: '',
    city: '',
    page: 1,
    limit: 10
  }
  fetchRestaurants()
}

const viewRestaurantDetails = (restaurant) => {
  // This would typically open a modal or navigate to details page
  notificationStore.showInfo(`Viewing details for ${restaurant.name}`)
}

const getStatusVariant = (status) => {
  const variants = {
    active: 'success',
    pending: 'warning',
    rejected: 'error',
    inactive: 'gray'
  }
  return variants[status] || 'gray'
}

onMounted(() => {
  fetchRestaurants()
})
</script>