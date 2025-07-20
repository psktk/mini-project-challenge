import apiClient from './client'
import { healthCheck } from './health'

jest.mock('./client')
const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>

describe('healthCheck', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const mockHealthResponse = 'OK'

  describe('success cases', () => {
    it('should successfully perform health check', async () => {
      mockedApiClient.get.mockResolvedValue({
        data: mockHealthResponse,
      } as any)

      const result = await healthCheck()

      expect(mockedApiClient.get).toHaveBeenCalledWith('/health')
      expect(result).toEqual(mockHealthResponse)
    })
  })

  describe('error cases', () => {
    it('should reject promise when API call fails', async () => {
      const networkError = new Error('Network Error')
      mockedApiClient.get.mockRejectedValue(networkError)
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      await expect(healthCheck()).rejects.toThrow('Network Error')
      expect(consoleSpy).toHaveBeenCalledWith('Error checking health:', networkError)

      consoleSpy.mockRestore()
    })

    it('should reject promise when API returns server error', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' },
        },
      }
      mockedApiClient.get.mockRejectedValue(serverError)
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      await expect(healthCheck()).rejects.toEqual(serverError)
      expect(consoleSpy).toHaveBeenCalledWith('Error checking health:', serverError)

      consoleSpy.mockRestore()
    })
  })
})
