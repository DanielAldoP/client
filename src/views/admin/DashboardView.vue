<template>
  <div>
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p class="mt-1 text-sm text-gray-600">
        Welcome back! Here's an overview of your platform.
      </p>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <div
        v-for="stat in stats"
        :key="stat.name"
        class="bg-white overflow-hidden shadow rounded-lg"
      >
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <component
                :is="stat.icon"
                :class="[
                  'h-6 w-6',
                  stat.iconColor
                ]"
              />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  {{ stat.name }}
                </dt>
                <dd class="flex items-baseline">
                  <div class="text-2xl font-semibold text-gray-900">
                    {{ stat.value }}
                  </div>
                  <div
                    v-if="stat.change"
                    :class="[
                      'ml-2 flex items-baseline text-sm font-semibold',
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    ]"
                  >
                    <svg
                      v-if="stat.changeType === 'increase'"
                      class="self-center flex-shrink-0 h-5 w-5 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                    </svg>
                    <svg
                      v-else
                      class="self-center flex-shrink-0 h-5 w-5 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    <span class="ml-1">{{ stat.change }}</span>
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-5 py-3">
          <div class="text-sm">
            <a href="#" class="font-medium text-primary-700 hover:text-primary-600">
              View all
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts and tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Recent orders -->
      <div class="bg-white shadow rounded-lg">
        <div class="px-4 py-5 sm:p-6">
          <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Orders
          </h3>
          <div class="flow-root">
            <ul class="-my-5 divide-y divide-gray-200">
              <li v-for="order in recentOrders" :key="order.id" class="py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                      <span class="text-xs font-medium text-primary-600">
                        #{{ order.id?.toString().slice(-4) }}
                      </span>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      {{ order.customer_name || `Order #${order.id}` }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ order.restaurant_name }} • {{ formatCurrency(order.total_amount) }}
                    </p>
                  </div>
                  <div>
                    <Badge :variant="getOrderStatusVariant(order.status)">
                      {{ order.status }}
                    </Badge>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div class="mt-6">
            <router-link
              to="/admin/orders"
              class="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              View all orders
            </router-link>
          </div>
        </div>
      </div>

      <!-- Pending restaurants -->
      <div class="bg-white shadow rounded-lg">
        <div class="px-4 py-5 sm:p-6">
          <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
            Pending Restaurant Verifications
          </h3>
          <div class="flow-root">
            <ul class="-my-5 divide-y divide-gray-200">
              <li v-for="restaurant in pendingRestaurants" :key="restaurant.id" class="py-4">
                <div class="flex items-center space-x-4">
                  <div class="flex-shrink-0">
                    <img
                      v-if="restaurant.photo"
                      :src="restaurant.photo"
                      :alt="restaurant.name"
                      class="h-8 w-8 rounded-full object-cover"
                    />
                    <div v-else class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      {{ restaurant.name }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ restaurant.city }} • {{ restaurant.owner_name }}
                    </p>
                  </div>
                  <div>
                    <router-link
                      :to="`/admin/restaurants/${restaurant.id}/verify`"
                      class="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-full text-primary-700 bg-primary-100 hover:bg-primary-200"
                    >
                      Review
                    </router-link>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div class="mt-6">
            <router-link
              to="/admin/restaurants"
              class="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              View all restaurants
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:p-6">
        <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            v-for="action in quickActions"
            :key="action.name"
            @click="action.handler"
            class="relative block w-full p-6 border-2 border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <component
              :is="action.icon"
              class="h-6 w-6 text-gray-600"
            />
            <span class="mt-2 block text-sm font-medium text-gray-900">
              {{ action.name }}
            </span>
            <span class="mt-1 block text-xs text-gray-500">
              {{ action.description }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, h } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores'
import Badge from '@/components/common/Badge.vue'
import EmptyState from '@/components/common/EmptyState.vue'

const router = useRouter()
const adminStore = useAdminStore()

const loading = computed(() => adminStore.loading)
const dashboardStats = computed(() => adminStore.dashboardStats)
const recentOrders = computed(() => adminStore.recentOrders)
const pendingRestaurants = computed(() => adminStore.pendingRestaurants)

const stats = computed(() => [
  {
    name: 'Total Users',
    value: (dashboardStats.value?.users?.customers || 0) + (dashboardStats.value?.users?.merchants || 0),
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' })
    ]),
    iconColor: 'text-blue-600',
    change: dashboardStats.value?.users_growth || '+0%',
    changeType: 'increase'
  },
  {
    name: 'Total Restaurants',
    value: (dashboardStats.value?.restaurants?.active || 0) + (dashboardStats.value?.restaurants?.pending || 0),
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' })
    ]),
    iconColor: 'text-green-600',
    change: dashboardStats.value?.restaurants_growth || '+0%',
    changeType: 'increase'
  },
  {
    name: 'Total Orders',
    value: dashboardStats.value?.orders?.total || 0,
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' })
    ]),
    iconColor: 'text-yellow-600',
    change: dashboardStats.value?.orders_growth || '+0%',
    changeType: 'increase'
  },
  {
    name: 'Total Wallet Balance',
    value: formatCurrency((dashboardStats.value?.wallets?.totalUserBalance || 0) + (dashboardStats.value?.wallets?.totalRestaurantBalance || 0)),
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })
    ]),
    iconColor: 'text-purple-600',
    change: dashboardStats.value?.revenue_growth || '+0%',
    changeType: 'increase'
  }
])

const quickActions = [
  {
    name: 'Verify Restaurant',
    description: 'Review new restaurant applications',
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' })
    ]),
    handler: () => router.push('/admin/restaurants')
  },
  {
    name: 'Manage Users',
    description: 'View and manage user accounts',
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' })
    ]),
    handler: () => router.push('/admin/users')
  },
  {
    name: 'View Orders',
    description: 'Monitor and manage orders',
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' })
    ]),
    handler: () => router.push('/admin/orders')
  },
  {
    name: 'Support Chat',
    description: 'Handle customer support requests',
    icon: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' })
    ]),
    handler: () => router.push('/admin/support')
  }
]

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

const getOrderStatusVariant = (status) => {
  const variants = {
    pending: 'warning',
    confirmed: 'primary',
    delivered: 'success',
    cancelled: 'error'
  }
  return variants[status] || 'gray'
}

onMounted(async () => {
  await Promise.all([
    adminStore.fetchDashboardStats(),
    adminStore.fetchOrders({ limit: 5 }),
    adminStore.fetchRestaurants({ status: 'pending' })
  ])
})
</script>