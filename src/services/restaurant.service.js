import api from './api'

export const restaurantService = {
  getRestaurants(params) {
    return api.get('/restaurants', { params })
  },

  getRestaurant(id) {
    return api.get(`/restaurants/${id}`)
  },

  createRestaurant(data) {
    return api.post('/restaurants', data)
  },

  updateRestaurant(id, data) {
    return api.put(`/restaurants/${id}`, data)
  },

  getMyRestaurants(params) {
    return api.get('/restaurants/my/restaurants', { params })
  },

  verifyRestaurant(id, data) {
    return api.put(`/restaurants/${id}/verify`, data)
  }
}