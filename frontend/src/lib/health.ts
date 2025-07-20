import axios from 'axios'
import apiClient from './api/client'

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
