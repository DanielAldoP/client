<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">User Management</h1>
      <p class="mt-1 text-sm text-gray-600">
        Manage and monitor all platform users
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
            placeholder="Search users..."
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <select v-model="filters.role" class="input w-full" @change="fetchUsers">
            <option value="">All Roles</option>
            <option value="customer">Customer</option>
            <option value="merchant">Merchant</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select v-model="filters.status" class="input w-full" @change="fetchUsers">
            <option value="">All Status</option>
            <option value="active">Active</option>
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

    <!-- Users table -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">
            Users ({{ adminStore.totalUsers }})
          </h3>
          <div class="flex items-center space-x-2">
            <button
              @click="fetchUsers"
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
                User
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                City
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Joined
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading && adminStore.users.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <LoadingSpinner />
              </td>
            </tr>
            <tr v-else-if="adminStore.users.length === 0">
              <td colspan="6" class="px-6 py-12">
                <EmptyState
                  title="No users found"
                  description="No users match your current filters."
                  action-text="Clear filters"
                  :on-action="clearFilters"
                />
              </td>
            </tr>
            <tr v-for="user in adminStore.users" :key="user.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-10 w-10 flex-shrink-0">
                    <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <span class="text-sm font-medium text-primary-600">
                        {{ getInitials(user.name) }}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                    <div class="text-sm text-gray-500">{{ user.email }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="getRoleVariant(user.role)">
                  {{ user.role }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ user.city || 'N/A' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="user.is_active ? 'success' : 'error'">
                  {{ user.is_active ? 'Active' : 'Inactive' }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(user.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  @click="toggleUserStatus(user)"
                  :class="[
                    'btn btn-sm',
                    user.is_active ? 'btn-error' : 'btn-success'
                  ]"
                  :disabled="loading"
                >
                  {{ user.is_active ? 'Deactivate' : 'Activate' }}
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
            Showing {{ adminStore.pagination.users.from || 0 }} to {{ adminStore.pagination.users.to || 0 }} of {{ adminStore.totalUsers }} results
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="changePage(adminStore.pagination.users.current_page - 1)"
              :disabled="!hasPreviousPage"
              class="btn btn-outline btn-sm"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">
              Page {{ adminStore.pagination.users.current_page }} of {{ adminStore.pagination.users.last_page }}
            </span>
            <button
              @click="changePage(adminStore.pagination.users.current_page + 1)"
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
import { formatDate, getInitials, debounce } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = computed(() => adminStore.loading)

const filters = ref({
  search: '',
  role: '',
  status: '',
  city: '',
  page: 1,
  limit: 10
})

const hasPreviousPage = computed(() =>
  adminStore.pagination.users.current_page > 1
)

const hasNextPage = computed(() =>
  adminStore.pagination.users.current_page < adminStore.pagination.users.last_page
)

const debouncedSearch = debounce(() => {
  fetchUsers()
}, 500)

const fetchUsers = async () => {
  try {
    await adminStore.fetchUsers({
      ...filters.value,
      page: filters.value.page
    })
  } catch (error) {
    notificationStore.showError('Failed to fetch users')
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= adminStore.pagination.users.last_page) {
    filters.value.page = page
    fetchUsers()
  }
}

const clearFilters = () => {
  filters.value = {
    search: '',
    role: '',
    status: '',
    city: '',
    page: 1,
    limit: 10
  }
  fetchUsers()
}

const toggleUserStatus = async (user) => {
  const newStatus = !user.is_active
  const action = newStatus ? 'activate' : 'deactivate'

  try {
    await adminStore.updateUserStatus(user.id, { is_active: newStatus })
    notificationStore.showSuccess(`User ${action}d successfully`)
  } catch (error) {
    notificationStore.showError(`Failed to ${action} user`)
  }
}

const getRoleVariant = (role) => {
  const variants = {
    admin: 'error',
    merchant: 'warning',
    customer: 'primary'
  }
  return variants[role] || 'gray'
}

onMounted(() => {
  fetchUsers()
})
</script>