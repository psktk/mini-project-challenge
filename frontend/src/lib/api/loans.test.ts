import apiClient from './client'
import { createLoanApplication, LoanApplicationData, LoanApplicationResponse } from './loans'

jest.mock('./client')
const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>

describe('createLoanApplication', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const mockedData: LoanApplicationData = {
    fullName: 'John Doe',
    monthlyIncome: 50000,
    loanAmount: 100000,
    loanPurpose: 'home',
    age: 30,
    phoneNumber: '0812345678',
    email: 'john.doe@example.com',
  }

  const mockSuccessResponse: LoanApplicationResponse = {
    id: 'loan-123',
    status: 'pending',
    message: 'Application submitted successfully',
    submittedAt: '2025-07-20T10:30:00Z',
  }

  describe('success cases', () => {
    it('should successfully create a loan application with valid data', async () => {
      mockedApiClient.post.mockResolvedValue({
        data: mockSuccessResponse,
      } as any)

      const result = await createLoanApplication(mockedData)

      expect(mockedApiClient.post).toHaveBeenCalledWith('/api/v1/loans', mockedData)
      expect(result).toEqual(mockSuccessResponse)
    })
  })

  describe('error cases', () => {
    it('should reject promise when API call fails', async () => {
      const networkError = new Error('Network Error')
      mockedApiClient.post.mockRejectedValue(networkError)
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      await expect(createLoanApplication(mockedData)).rejects.toThrow('Network Error')
      expect(consoleSpy).toHaveBeenCalledWith('Error creating loan application:', networkError)

      consoleSpy.mockRestore()
    })

    it('should reject promise when API returns server error', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' },
        },
      }
      mockedApiClient.post.mockRejectedValue(serverError)
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      await expect(createLoanApplication(mockedData)).rejects.toEqual(serverError)
      expect(consoleSpy).toHaveBeenCalledWith('Error creating loan application:', serverError)

      consoleSpy.mockRestore()
    })
  })
})
