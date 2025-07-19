import axios from 'axios'

const getApiBaseUrl = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost'
  const port = process.env.NEXT_PUBLIC_BACKEND_PORT || '8080'
  return `${baseUrl}:${port}`
}

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 5000, // 5 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
})

// Export the configured axios instance for other API calls
export default apiClient
