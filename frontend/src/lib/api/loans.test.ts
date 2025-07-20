import apiClient from './client'
import { createLoan, Loan, LoanResponse } from './loans'

jest.mock('./client')
const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>

describe('createLoan', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const validLoanData: Loan = {
    fullName: 'John Doe',
    monthlyIncome: 50000,
    loanAmount: 100000,
    loanPurpose: 'home',
    age: 30,
    phoneNumber: '0812345678',
    email: 'john.doe@example.com',
  }

  const mockLoanResponse: LoanResponse = {
    applicationId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    eligible: true,
    reason: 'Eligible under base rules',
    timestamp: '2025-07-19T19:34:56+07:00',
  }

  describe('success cases', () => {
    it('should successfully create a loan with valid data', async () => {
      mockedApiClient.post.mockResolvedValue({
        data: mockLoanResponse,
      } as any)

      const result = await createLoan(validLoanData)

      expect(mockedApiClient.post).toHaveBeenCalledWith('/api/v1/loans', validLoanData)
      expect(result).toEqual(mockLoanResponse)
    })
  })

  describe('error cases', () => {
    it('should reject promise when API call fails', async () => {
      const networkError = new Error('Network Error')
      mockedApiClient.post.mockRejectedValue(networkError)
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      await expect(createLoan(validLoanData)).rejects.toThrow('Network Error')
      expect(consoleSpy).toHaveBeenCalledWith('Error creating loan:', networkError)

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

      await expect(createLoan(validLoanData)).rejects.toEqual(serverError)
      expect(consoleSpy).toHaveBeenCalledWith('Error creating loan:', serverError)

      consoleSpy.mockRestore()
    })
  })
})
