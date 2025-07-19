import axios from 'axios'

// Configure base URL for API calls
const API_BASE_URL = 'http://localhost:8080'

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000, // 5 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
})

// Export the configured axios instance for other API calls
export default apiClient
