import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
    unread_count: 0,
    loading: false,
    toasts: []
  }),

  getters: {
    unreadNotifications: (state) => state.notifications.filter(n => !n.is_read),
    hasUnreadNotifications: (state) => state.unread_count > 0,
    recentToasts: (state) => state.toasts.slice(-5)
  },

  actions: {
    // Simulate notification fetching (since /notifications endpoint is not in admin service)
    async fetchNotifications(params = {}) {
      this.loading = true

      try {
        // This would normally be an API call
        // For now, we'll use mock data
        this.notifications = []
        this.unread_count = 0
      } catch (error) {
        console.error('Failed to fetch notifications:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchUnreadCount() {
      try {
        // This would normally be an API call
        this.unread_count = this.unreadNotifications.length
      } catch (error) {
        console.error('Failed to fetch unread count:', error)
      }
    },

    async markAsRead(notificationId) {
      try {
        const notification = this.notifications.find(n => n.id === notificationId)
        if (notification) {
          notification.is_read = true
          this.unread_count = Math.max(0, this.unread_count - 1)
        }
      } catch (error) {
        console.error('Failed to mark notification as read:', error)
      }
    },

    async markAllAsRead() {
      try {
        this.notifications.forEach(notification => {
          notification.is_read = true
        })
        this.unread_count = 0
      } catch (error) {
        console.error('Failed to mark all notifications as read:', error)
      }
    },

    async deleteNotification(notificationId) {
      try {
        const index = this.notifications.findIndex(n => n.id === notificationId)
        if (index !== -1) {
          const notification = this.notifications[index]
          if (!notification.is_read) {
            this.unread_count = Math.max(0, this.unread_count - 1)
          }
          this.notifications.splice(index, 1)
        }
      } catch (error) {
        console.error('Failed to delete notification:', error)
      }
    },

    // Toast notifications for immediate feedback
    showToast(message, type = 'info', duration = 5000) {
      const toast = {
        id: Date.now() + Math.random(),
        message,
        type,
        duration,
        timestamp: new Date().toISOString()
      }

      this.toasts.push(toast)

      // Auto remove toast after duration
      if (duration > 0) {
        setTimeout(() => {
          this.removeToast(toast.id)
        }, duration)
      }

      return toast.id
    },

    removeToast(toastId) {
      const index = this.toasts.findIndex(t => t.id === toastId)
      if (index !== -1) {
        this.toasts.splice(index, 1)
      }
    },

    clearAllToasts() {
      this.toasts = []
    },

    // Convenience methods for different toast types
    showSuccess(message, duration = 5000) {
      return this.showToast(message, 'success', duration)
    },

    showError(message, duration = 7000) {
      return this.showToast(message, 'error', duration)
    },

    showWarning(message, duration = 6000) {
      return this.showToast(message, 'warning', duration)
    },

    showInfo(message, duration = 5000) {
      return this.showToast(message, 'info', duration)
    }
  }
})