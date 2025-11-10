import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores'

// Lazy load components
const AdminLayout = () => import('@/layouts/AdminLayout.vue')
const LoginView = () => import('@/views/auth/LoginView.vue')

// Admin views
const DashboardView = () => import('@/views/admin/DashboardView.vue')
const UserManagementView = () => import('@/views/admin/UserManagementView.vue')
const RestaurantManagementView = () => import('@/views/admin/RestaurantManagementView.vue')
const RestaurantVerificationView = () => import('@/views/admin/RestaurantVerificationView.vue')
const OrderManagementView = () => import('@/views/admin/OrderManagementView.vue')
const WalletManagementView = () => import('@/views/admin/WalletManagementView.vue')
const ReviewModerationView = () => import('@/views/admin/ReviewModerationView.vue')
const AdminSupportView = () => import('@/views/admin/AdminSupportView.vue')
const ChatDetailsView = () => import('@/views/admin/ChatDetailsView.vue')

const routes = [
  {
    path: '/',
    redirect: '/admin/dashboard'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guest: true, title: 'Login - Sangu Time Admin' }
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, roles: ['admin'] },
    children: [
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: DashboardView,
        meta: { title: 'Dashboard - Sangu Time Admin' }
      },
      {
        path: 'users',
        name: 'user-management',
        component: UserManagementView,
        meta: { title: 'User Management - Sangu Time Admin' }
      },
      {
        path: 'restaurants',
        name: 'restaurant-management',
        component: RestaurantManagementView,
        meta: { title: 'Restaurant Management - Sangu Time Admin' }
      },
      {
        path: 'restaurants/:id/verify',
        name: 'restaurant-verification',
        component: RestaurantVerificationView,
        meta: { title: 'Restaurant Verification - Sangu Time Admin' }
      },
      {
        path: 'orders',
        name: 'order-management',
        component: OrderManagementView,
        meta: { title: 'Order Management - Sangu Time Admin' }
      },
      {
        path: 'wallets',
        name: 'wallet-management',
        component: WalletManagementView,
        meta: { title: 'Wallet Management - Sangu Time Admin' }
      },
      {
        path: 'reviews',
        name: 'review-moderation',
        component: ReviewModerationView,
        meta: { title: 'Review Moderation - Sangu Time Admin' }
      },
      {
        path: 'support',
        name: 'admin-support',
        component: AdminSupportView,
        meta: { title: 'Support - Sangu Time Admin' }
      },
      {
        path: 'chats/:id',
        name: 'chat-details',
        component: ChatDetailsView,
        meta: { title: 'Chat Details - Sangu Time Admin' }
      }
    ]
  },
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('@/views/error/UnauthorizedView.vue'),
    meta: { title: 'Unauthorized - Sangu Time Admin' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/error/NotFoundView.vue'),
    meta: { title: 'Page Not Found - Sangu Time Admin' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Route guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Initialize auth state if not already done
  if (!authStore.is_authenticated && localStorage.getItem('token')) {
    authStore.initializeAuth()
  }

  // Update document title
  if (to.meta.title) {
    document.title = to.meta.title
  }

  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.is_authenticated) {
    next('/login')
    return
  }

  // Check if route is guest only
  if (to.meta.guest && authStore.is_authenticated) {
    // Redirect based on user role
    if (authStore.is_admin) {
      next('/admin/dashboard')
    } else {
      next('/unauthorized')
    }
    return
  }

  // Check role-based access
  if (to.meta.roles && !to.meta.roles.includes(authStore.user_role)) {
    next('/unauthorized')
    return
  }

  // Fetch user profile if authenticated but no user data
  if (authStore.is_authenticated && !authStore.user) {
    try {
      await authStore.fetchProfile()
    } catch (error) {
      console.error('Failed to fetch user profile:', error)
      await authStore.logout()
      next('/login')
      return
    }
  }

  next()
})

export default router