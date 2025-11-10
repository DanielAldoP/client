/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number (international format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone number
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validatePassword = (password) => {
  const errors = []

  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }

  if (!/(?=.*[a-z])/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }

  if (!/(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one number')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Validate required fields
 * @param {Object} data - Object with field values
 * @param {Array} requiredFields - Array of required field names
 * @returns {Object} Validation result
 */
export const validateRequired = (data, requiredFields) => {
  const errors = {}
  const missingFields = []

  requiredFields.forEach(field => {
    const value = data[field]

    if (value === null || value === undefined || value === '' ||
        (Array.isArray(value) && value.length === 0)) {
      errors[field] = `${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} is required`
      missingFields.push(field)
    }
  })

  return {
    isValid: missingFields.length === 0,
    errors,
    missingFields
  }
}

/**
 * Validate string length
 * @param {string} value - String to validate
 * @param {number} min - Minimum length
 * @param {number} max - Maximum length
 * @returns {boolean} True if valid length
 */
export const isValidLength = (value, min = 0, max = Infinity) => {
  if (typeof value !== 'string') return false
  return value.length >= min && value.length <= max
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid URL
 */
export const isValidUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Validate numeric value
 * @param {any} value - Value to validate
 * @param {Object} options - Validation options
 * @returns {boolean} True if valid number
 */
export const isValidNumber = (value, options = {}) => {
  const { min = -Infinity, max = Infinity, integer = false } = options

  const num = Number(value)

  if (isNaN(num)) return false
  if (num < min || num > max) return false
  if (integer && !Number.isInteger(num)) return false

  return true
}

/**
 * Validate date
 * @param {string|Date} date - Date to validate
 * @param {Object} options - Validation options
 * @returns {boolean} True if valid date
 */
export const isValidDate = (date, options = {}) => {
  const { minDate, maxDate, notPast = false, notFuture = false } = options

  const dateObj = new Date(date)
  if (isNaN(dateObj.getTime())) return false

  const now = new Date()

  if (notPast && dateObj < now) return false
  if (notFuture && dateObj > now) return false

  if (minDate && dateObj < new Date(minDate)) return false
  if (maxDate && dateObj > new Date(maxDate)) return false

  return true
}

/**
 * Validate file type
 * @param {File} file - File to validate
 * @param {Array} allowedTypes - Array of allowed MIME types
 * @returns {boolean} True if valid file type
 */
export const isValidFileType = (file, allowedTypes) => {
  if (!file || !file.type) return false
  return allowedTypes.includes(file.type)
}

/**
 * Validate file size
 * @param {File} file - File to validate
 * @param {number} maxSizeInMB - Maximum size in MB
 * @returns {boolean} True if valid file size
 */
export const isValidFileSize = (file, maxSizeInMB) => {
  if (!file || !file.size) return false
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024
  return file.size <= maxSizeInBytes
}