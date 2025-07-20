import apiClient from './client'

export const healthCheck = async (): Promise<string> => {
  try {
    const response = await apiClient.get('/health')
    return response.data
  } catch (error) {
    console.error('Error checking health:', error)
    return Promise.reject(error)
  }
}
