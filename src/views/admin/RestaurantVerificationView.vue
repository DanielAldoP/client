<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <router-link
        to="/admin/restaurants"
        class="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <svg class="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Restaurants
      </router-link>
      <h1 class="text-2xl font-bold text-gray-900 mt-4">Restaurant Verification</h1>
      <p class="mt-1 text-sm text-gray-600">
        Review and verify restaurant application
      </p>
    </div>

    <div v-if="loading" class="flex justify-center py-12">
      <LoadingSpinner />
    </div>

    <div v-else-if="!restaurant" class="bg-white shadow rounded-lg p-6">
      <EmptyState
        title="Restaurant not found"
        description="The restaurant you're looking for doesn't exist or has been removed."
        action-text="Back to Restaurants"
        :on-action="() => $router.push('/admin/restaurants')"
      />
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Restaurant Details -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Basic Information -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Basic Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700">Restaurant Name</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.name }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">City</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.city }}</p>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700">Full Address</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.full_address }}</p>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700">Description</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.description || 'No description provided' }}</p>
            </div>
          </div>

          <!-- Restaurant Photo -->
          <div v-if="restaurant.photo" class="mt-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">Restaurant Photo</label>
            <img
              :src="restaurant.photo"
              :alt="restaurant.name"
              class="h-64 w-full object-cover rounded-lg"
            />
          </div>
        </div>

        <!-- Owner Information -->
        <div class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Owner Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700">Owner Name</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.owner_name || 'N/A' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.owner_email || 'N/A' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Phone Number</label>
              <p class="mt-1 text-sm text-gray-900">{{ restaurant.owner_phone || 'N/A' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Member Since</label>
              <p class="mt-1 text-sm text-gray-900">{{ formatDate(restaurant.created_at) }}</p>
            </div>
          </div>
        </div>

        <!-- Verification Status -->
        <div v-if="restaurant.status !== 'pending'" class="bg-white shadow rounded-lg p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Verification Status</h2>
          <div class="flex items-center space-x-3">
            <Badge :variant="getStatusVariant(restaurant.status)">
              {{ restaurant.status }}
            </Badge>
            <span class="text-sm text-gray-500">
              {{ formatDate(restaurant.updated_at) }}
            </span>
          </div>
          <div v-if="restaurant.rejection_reason" class="mt-4">
            <label class="block text-sm font-medium text-gray-700">Rejection Reason</label>
            <p class="mt-1 text-sm text-gray-900">{{ restaurant.rejection_reason }}</p>
          </div>
        </div>
      </div>

      <!-- Actions Sidebar -->
      <div class="space-y-6">
        <!-- Quick Actions -->
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Actions</h3>
          <div class="space-y-3">
            <button
              v-if="restaurant.status === 'pending'"
              @click="approveRestaurant"
              :disabled="processing"
              class="w-full btn btn-success"
            >
              <LoadingSpinner v-if="processing" size="sm" class="mr-2" />
              Approve Restaurant
            </button>
            <button
              v-if="restaurant.status === 'pending'"
              @click="showRejectDialog = true"
              :disabled="processing"
              class="w-full btn btn-error"
            >
              Reject Application
            </button>
            <button
              v-if="restaurant.status === 'active'"
              @click="deactivateRestaurant"
              :disabled="processing"
              class="w-full btn btn-warning"
            >
              Deactivate Restaurant
            </button>
            <router-link
              to="/admin/restaurants"
              class="w-full btn btn-outline"
            >
              Back to List
            </router-link>
          </div>
        </div>

        <!-- Status Timeline -->
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Status Timeline</h3>
          <div class="space-y-3">
            <div class="flex items-center space-x-3">
              <div class="h-2 w-2 bg-blue-500 rounded-full"></div>
              <div>
                <p class="text-sm font-medium text-gray-900">Application Submitted</p>
                <p class="text-xs text-gray-500">{{ formatDate(restaurant.created_at) }}</p>
              </div>
            </div>
            <div v-if="restaurant.status !== 'pending'" class="flex items-center space-x-3">
              <div :class="[
                'h-2 w-2 rounded-full',
                restaurant.status === 'active' ? 'bg-green-500' : 'bg-red-500'
              ]"></div>
              <div>
                <p class="text-sm font-medium text-gray-900">
                  {{ restaurant.status === 'active' ? 'Approved' : 'Rejected' }}
                </p>
                <p class="text-xs text-gray-500">{{ formatDate(restaurant.updated_at) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reject Dialog -->
    <ConfirmDialog
      v-if="showRejectDialog"
      :show="showRejectDialog"
      title="Reject Restaurant Application"
      message="Are you sure you want to reject this restaurant application? Please provide a reason for rejection."
      confirm-text="Reject Application"
      cancel-text="Cancel"
      type="danger"
      :loading="processing"
      @confirm="rejectRestaurant"
      @cancel="showRejectDialog = false"
    >
      <template #default>
        <div class="mt-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">Rejection Reason</label>
          <textarea
            v-model="rejectionReason"
            rows="3"
            class="input w-full"
            placeholder="Please provide a reason for rejection..."
          ></textarea>
        </div>
      </template>
    </ConfirmDialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore, useNotificationStore } from '@/stores'
import { formatDate } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'

const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()
const notificationStore = useNotificationStore()

const loading = ref(false)
const processing = ref(false)
const showRejectDialog = ref(false)
const rejectionReason = ref('')

const restaurant = computed(() => {
  // This would typically come from a specific API call or from the store
  return adminStore.restaurants.find(r => r.id === parseInt(route.params.id)) || null
})

const fetchRestaurant = async () => {
  loading.value = true
  try {
    // Fetch specific restaurant details
    await adminStore.fetchRestaurants()
  } catch (error) {
    notificationStore.showError('Failed to fetch restaurant details')
  } finally {
    loading.value = false
  }
}

const approveRestaurant = async () => {
  processing.value = true
  try {
    await adminStore.verifyRestaurant(restaurant.value.id, {
      status: 'active'
    })
    notificationStore.showSuccess('Restaurant approved successfully')
    router.push('/admin/restaurants')
  } catch (error) {
    notificationStore.showError('Failed to approve restaurant')
  } finally {
    processing.value = false
  }
}

const rejectRestaurant = async () => {
  if (!rejectionReason.value.trim()) {
    notificationStore.showError('Please provide a rejection reason')
    return
  }

  processing.value = true
  try {
    await adminStore.verifyRestaurant(restaurant.value.id, {
      status: 'rejected',
      rejection_reason: rejectionReason.value
    })
    notificationStore.showSuccess('Restaurant application rejected')
    showRejectDialog.value = false
    rejectionReason.value = ''
    router.push('/admin/restaurants')
  } catch (error) {
    notificationStore.showError('Failed to reject restaurant')
  } finally {
    processing.value = false
  }
}

const deactivateRestaurant = async () => {
  processing.value = true
  try {
    await adminStore.verifyRestaurant(restaurant.value.id, {
      status: 'inactive'
    })
    notificationStore.showSuccess('Restaurant deactivated successfully')
    router.push('/admin/restaurants')
  } catch (error) {
    notificationStore.showError('Failed to deactivate restaurant')
  } finally {
    processing.value = false
  }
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
  fetchRestaurant()
})
</script>