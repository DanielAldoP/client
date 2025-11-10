<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Review Moderation</h1>
      <p class="mt-1 text-sm text-gray-600">
        Moderate and manage customer reviews across the platform
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-blue-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Total Reviews</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.totalReviews }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-green-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Average Rating</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.averageRating }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-yellow-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Flagged Reviews</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.flaggedReviews }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white shadow rounded-lg p-6">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-red-100 rounded-lg p-3">
            <svg class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 truncate">Removed Reviews</dt>
              <dd class="text-lg font-medium text-gray-900">{{ stats.removedReviews }}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Search reviews..."
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Rating</label>
          <select v-model="filters.rating" class="input w-full" @change="fetchReviews">
            <option value="">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select v-model="filters.status" class="input w-full" @change="fetchReviews">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="flagged">Flagged</option>
            <option value="removed">Removed</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Restaurant</label>
          <input
            v-model="filters.restaurant"
            type="text"
            placeholder="Filter by restaurant"
            class="input w-full"
            @input="debouncedSearch"
          />
        </div>
      </div>
    </div>

    <!-- Reviews Table -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">
            Reviews ({{ totalReviews }})
          </h3>
          <div class="flex items-center space-x-2">
            <button
              @click="fetchReviews"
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
                Review
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Restaurant
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading && reviews.length === 0">
              <td colspan="7" class="px-6 py-12 text-center">
                <LoadingSpinner />
              </td>
            </tr>
            <tr v-else-if="reviews.length === 0">
              <td colspan="7" class="px-6 py-12">
                <EmptyState
                  title="No reviews found"
                  description="No reviews match your current filters."
                  action-text="Clear filters"
                  :on-action="clearFilters"
                />
              </td>
            </tr>
            <tr v-for="review in reviews" :key="review.id" class="hover:bg-gray-50">
              <td class="px-6 py-4">
                <div class="max-w-xs">
                  <p class="text-sm text-gray-900 truncate">{{ review.review || 'No review text' }}</p>
                  <p v-if="review.review && review.review.length > 50" class="text-xs text-gray-500">
                    Click to view full review
                  </p>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ review.customer_name || 'N/A' }}</div>
                <div class="text-sm text-gray-500">{{ review.customer_email || 'N/A' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ review.restaurant_name || 'N/A' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex text-yellow-400">
                    <svg
                      v-for="i in 5"
                      :key="i"
                      class="h-4 w-4"
                      :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-300'"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <span class="ml-2 text-sm text-gray-900">({{ review.rating }})</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <Badge :variant="getStatusVariant(review.status)">
                  {{ review.status }}
                </Badge>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(review.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <button
                  @click="viewReviewDetails(review)"
                  class="btn btn-outline btn-sm"
                >
                  View
                </button>
                <button
                  v-if="review.status === 'flagged'"
                  @click="removeReview(review)"
                  class="btn btn-error btn-sm"
                >
                  Remove
                </button>
                <button
                  v-if="review.status === 'active'"
                  @click="flagReview(review)"
                  class="btn btn-warning btn-sm"
                >
                  Flag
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
            Showing {{ pagination.from || 0 }} to {{ pagination.to || 0 }} of {{ totalReviews }} results
          </div>
          <div class="flex items-center space-x-2">
            <button
              @click="changePage(pagination.current_page - 1)"
              :disabled="!hasPreviousPage"
              class="btn btn-outline btn-sm"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">
              Page {{ pagination.current_page }} of {{ pagination.last_page }}
            </span>
            <button
              @click="changePage(pagination.current_page + 1)"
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
import { useNotificationStore } from '@/stores'
import { formatDate, debounce } from '@/utils'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Badge from '@/components/common/Badge.vue'

const notificationStore = useNotificationStore()

const loading = ref(false)
const reviews = ref([])
const totalReviews = ref(0)
const pagination = ref({
  current_page: 1,
  last_page: 1,
  from: 0,
  to: 0
})

const stats = ref({
  totalReviews: 0,
  averageRating: 0,
  flaggedReviews: 0,
  removedReviews: 0
})

const filters = ref({
  search: '',
  rating: '',
  status: '',
  restaurant: '',
  page: 1,
  limit: 10
})

const hasPreviousPage = computed(() =>
  pagination.value.current_page > 1
)

const hasNextPage = computed(() =>
  pagination.value.current_page < pagination.value.last_page
)

const debouncedSearch = debounce(() => {
  fetchReviews()
}, 500)

const fetchReviews = async () => {
  loading.value = true
  try {
    // Mock API call - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500))

    // Mock data
    reviews.value = [
      {
        id: 1,
        review: 'Great food and excellent service! Will definitely order again.',
        rating: 5,
        status: 'active',
        customer_name: 'John Doe',
        customer_email: 'john@example.com',
        restaurant_name: 'Tasty Bites',
        created_at: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        review: 'Food was cold and delivery was late.',
        rating: 2,
        status: 'flagged',
        customer_name: 'Jane Smith',
        customer_email: 'jane@example.com',
        restaurant_name: 'Quick Eats',
        created_at: '2024-01-14T18:45:00Z'
      }
    ]

    totalReviews.value = 2
    pagination.value = {
      current_page: 1,
      last_page: 1,
      from: 1,
      to: 2
    }

    stats.value = {
      totalReviews: 2,
      averageRating: 3.5,
      flaggedReviews: 1,
      removedReviews: 0
    }
  } catch (error) {
    notificationStore.showError('Failed to fetch reviews')
  } finally {
    loading.value = false
  }
}

const changePage = (page) => {
  if (page >= 1 && page <= pagination.value.last_page) {
    filters.value.page = page
    fetchReviews()
  }
}

const clearFilters = () => {
  filters.value = {
    search: '',
    rating: '',
    status: '',
    restaurant: '',
    page: 1,
    limit: 10
  }
  fetchReviews()
}

const viewReviewDetails = (review) => {
  notificationStore.showInfo(`Viewing details for review #${review.id}`)
}

const flagReview = async (review) => {
  try {
    // Mock API call
    review.status = 'flagged'
    stats.value.flaggedReviews++
    notificationStore.showSuccess('Review flagged successfully')
  } catch (error) {
    notificationStore.showError('Failed to flag review')
  }
}

const removeReview = async (review) => {
  try {
    // Mock API call
    const index = reviews.value.findIndex(r => r.id === review.id)
    if (index !== -1) {
      reviews.value.splice(index, 1)
      totalReviews.value--
      stats.value.removedReviews++
      if (review.status === 'flagged') {
        stats.value.flaggedReviews--
      }
    }
    notificationStore.showSuccess('Review removed successfully')
  } catch (error) {
    notificationStore.showError('Failed to remove review')
  }
}

const getStatusVariant = (status) => {
  const variants = {
    active: 'success',
    flagged: 'warning',
    removed: 'error'
  }
  return variants[status] || 'gray'
}

onMounted(() => {
  fetchReviews()
})
</script>