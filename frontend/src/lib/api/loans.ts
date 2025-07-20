import apiClient from './client'

export interface Loan {
  fullName: string
  monthlyIncome: number
  loanAmount: number
  loanPurpose: string
  age: number
  phoneNumber: string
  email: string
}

export interface LoanResponse {
  applicationId: string
  eligible: boolean
  reason: string
  timestamp: string
}

export const createLoan = async (loan: Loan): Promise<LoanResponse> => {
  try {
    const response = await apiClient.post<LoanResponse>('/api/v1/loans', loan)
    return response.data
  } catch (error) {
    console.error('Error creating loan:', error)
    return Promise.reject(error)
  }
}
