import { ref } from 'vue'

/**
 * Composable for handling API calls with loading and error states
 * @param {Function} apiFunction - The API function to call
 * @returns {Object} Reactive state and execute function
 */
export function useApi(apiFunction) {
  const loading = ref(false)
  const error = ref(null)
  const data = ref(null)

  const execute = async (...args) => {
    loading.value = true
    error.value = null
    data.value = null

    try {
      const result = await apiFunction(...args)
      data.value = result
      return result
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    loading.value = false
    error.value = null
    data.value = null
  }

  return {
    loading: readonly(loading),
    error: readonly(error),
    data: readonly(data),
    execute,
    reset
  }
}