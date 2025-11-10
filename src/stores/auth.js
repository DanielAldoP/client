import { defineStore } from 'pinia'
import { authService } from '@/services'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    is_authenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null
  }),

  getters: {
    is_customer: (state) => state.user?.role === 'customer',
    is_merchant: (state) => state.user?.role === 'merchant',
    is_admin: (state) => state.user?.role === 'admin',
    user_role: (state) => state.user?.role,
    user_name: (state) => state.user?.name,
    user_email: (state) => state.user?.email
  },

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.login(credentials)

        if (response.status) {
          this.token = response.data.token
          this.user = response.data.user
          this.is_authenticated = true

          // Store in localStorage
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))

          return response.data
        } else {
          throw new Error(response.message || 'Login failed')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.register(userData)

        if (response.status) {
          return response.data
        } else {
          throw new Error(response.message || 'Registration failed')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async logout() {
      this.user = null
      this.token = null
      this.is_authenticated = false
      this.error = null

      // Clear localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },

    async fetchProfile() {
      if (!this.token) return

      this.loading = true

      try {
        const response = await authService.getProfile()

        if (response.status) {
          this.user = response.data
          localStorage.setItem('user', JSON.stringify(response.data))
        }
      } catch (error) {
        this.error = error.message
        // If profile fetch fails, token might be invalid
        await this.logout()
      } finally {
        this.loading = false
      }
    },

    async updateProfile(userData) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.updateProfile(userData)

        if (response.status) {
          this.user = response.data
          localStorage.setItem('user', JSON.stringify(response.data))
          return response.data
        } else {
          throw new Error(response.message || 'Profile update failed')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async changePassword(passwordData) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.changePassword(passwordData)

        if (response.status) {
          return response.data
        } else {
          throw new Error(response.message || 'Password change failed')
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // Initialize auth state from localStorage
    initializeAuth() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')

      if (token && user) {
        this.token = token
        this.user = JSON.parse(user)
        this.is_authenticated = true
      }
    }
  }
})