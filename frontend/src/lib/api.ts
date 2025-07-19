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

// Health check API function
export const healthCheck = async (): Promise<string> => {
  try {
    const response = await apiClient.get('/health')
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Health check failed: ${error.message}`)
    }
    throw new Error('Health check failed: Unknown error')
  }
}

// Export the configured axios instance for other API calls
export default apiClient
