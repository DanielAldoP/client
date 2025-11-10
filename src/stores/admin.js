import { defineStore } from 'pinia'
import { adminService } from '@/services'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    dashboardStats: null,
    users: [],
    restaurants: [],
    orders: [],
    walletTransactions: [],
    supportChats: [],
    currentChat: null,
    chatMessages: [],
    loading: false,
    error: null,
    pagination: {
      users: {},
      restaurants: {},
      orders: {},
      transactions: {}
    }
  }),

  getters: {
    totalUsers: (state) => state.pagination.users.total || 0,
    totalRestaurants: (state) => state.pagination.restaurants.total || 0,
    totalOrders: (state) => state.pagination.orders.total || 0,
    pendingRestaurants: (state) => state.restaurants.filter(r => r.status === 'pending'),
    activeUsers: (state) => state.users.filter(u => u.is_active),
    inactiveUsers: (state) => state.users.filter(u => !u.is_active),
    recentOrders: (state) => state.orders.slice(0, 10),
    unreadChats: (state) => state.supportChats.filter(chat => chat.unread_count > 0)
  },

  actions: {
    async fetchDashboardStats() {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getDashboardStats()

        // The API interceptor returns response.data directly
        // If we have data, consider it a success regardless of status field
        if (response && response.data) {
          this.dashboardStats = response.data
          return response.data
        } else {
          // No data received, but don't throw error - just set empty stats
          this.dashboardStats = null
        }
      } catch (error) {
        this.error = error.message
        // Don't throw the error for dashboard stats - let dashboard load with empty data
        console.error('Dashboard stats error:', error)
        this.dashboardStats = null
      } finally {
        this.loading = false
      }
    },

    async fetchUsers(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getUsers(params)

        if (response.status === true) {
          this.users = response.data.data || response.data
          this.pagination.users = {
            current_page: response.data.current_page || 1,
            last_page: response.data.last_page || 1,
            per_page: response.data.per_page || 10,
            total: response.data.total || 0,
            from: response.data.from || 0,
            to: response.data.to || 0
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch users')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateUserStatus(userId, statusData) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.updateUserStatus(userId, statusData)

        if (response.status === true) {
          // Update user in local state
          const userIndex = this.users.findIndex(u => u.id === userId)
          if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...statusData }
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to update user status')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchRestaurants(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getRestaurants(params)

        if (response.status === true) {
          this.restaurants = response.data.data || response.data
          this.pagination.restaurants = {
            current_page: response.data.current_page || 1,
            last_page: response.data.last_page || 1,
            per_page: response.data.per_page || 10,
            total: response.data.total || 0,
            from: response.data.from || 0,
            to: response.data.to || 0
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch restaurants')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async verifyRestaurant(restaurantId, verificationData) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.verifyRestaurant(restaurantId, verificationData)

        if (response.status === true) {
          // Update restaurant in local state
          const restaurantIndex = this.restaurants.findIndex(r => r.id === restaurantId)
          if (restaurantIndex !== -1) {
            this.restaurants[restaurantIndex] = { ...this.restaurants[restaurantIndex], ...verificationData }
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to verify restaurant')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchOrders(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getOrders(params)

        if (response.status === true) {
          this.orders = response.data.data || response.data
          this.pagination.orders = {
            current_page: response.data.current_page || 1,
            last_page: response.data.last_page || 1,
            per_page: response.data.per_page || 10,
            total: response.data.total || 0,
            from: response.data.from || 0,
            to: response.data.to || 0
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch orders')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchWalletTransactions(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getUserWalletTransactions(params)

        if (response.status === true) {
          this.walletTransactions = response.data.data || response.data
          this.pagination.transactions = {
            current_page: response.data.current_page || 1,
            last_page: response.data.last_page || 1,
            per_page: response.data.per_page || 10,
            total: response.data.total || 0,
            from: response.data.from || 0,
            to: response.data.to || 0
          }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch transactions')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async manageUserWallet(userId, walletData) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.manageUserWallet(userId, walletData)

        if (response.status === true) {
          // Refresh transactions
          await this.fetchWalletTransactions()
          return response.data
        } else {
          throw new Error(response.message || 'Failed to manage user wallet')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchSupportChats(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getSupportChats(params)

        if (response.status === true) {
          this.supportChats = response.data.data || response.data
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch support chats')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchChatMessages(chatId, params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getChatMessages(chatId, params)

        if (response.status === true) {
          this.chatMessages = response.data.data || response.data
          this.currentChat = { id: chatId }
          return response.data
        } else {
          throw new Error(response.message || 'Failed to fetch chat messages')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async sendChatMessage(chatId, messageData) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.sendChatMessage(chatId, messageData)

        if (response.status === true) {
          // Add message to local state
          this.chatMessages.push(response.data)
          return response.data
        } else {
          throw new Error(response.message || 'Failed to send message')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async createSupportChat(supportData) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.createSupportChat(supportData)

        if (response.status === true) {
          // Refresh support chats
          await this.fetchSupportChats()
          return response.data
        } else {
          throw new Error(response.message || 'Failed to create support chat')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    clearError() {
      this.error = null
    }
  }
})