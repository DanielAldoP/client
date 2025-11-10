import api from './api'

export const adminService = {
  // Dashboard
  getDashboardStats() {
    return api.get('/admin/dashboard/stats')
  },

  // User Management
  getUsers(params) {
    return api.get('/admin/users', { params })
  },

  updateUserStatus(userId, statusData) {
    return api.put(`/admin/users/${userId}/status`, statusData)
  },

  // Restaurant Management
  getRestaurants(params) {
    return api.get('/admin/restaurants', { params })
  },

  verifyRestaurant(restaurantId, verificationData) {
    return api.put(`/restaurants/${restaurantId}/verify`, verificationData)
  },

  // Order Management
  getOrders(params) {
    return api.get('/admin/orders', { params })
  },

  updateOrderStatus(orderId, statusData) {
    return api.put(`/orders/daily/${orderId}/status`, statusData)
  },

  // Wallet Management
  getUserWalletTransactions(params) {
    return api.get('/admin/wallets/transactions', { params })
  },

  manageUserWallet(userId, walletData) {
    return api.post(`/admin/wallets/users/${userId}/manage`, walletData)
  },

  manageRestaurantWallet(restaurantId, walletData) {
    return api.post(`/admin/wallets/restaurants/${restaurantId}/manage`, walletData)
  },

  // Support Chat
  getSupportChats(params) {
    return api.get('/admin/chats', { params })
  },

  getChatMessages(chatId, params) {
    return api.get(`/admin/chats/${chatId}/messages`, { params })
  },

  sendChatMessage(chatId, messageData) {
    return api.post(`/admin/chats/${chatId}/messages`, messageData)
  },

  createSupportChat(supportData) {
    return api.post('/admin/support/chat', supportData)
  }
}