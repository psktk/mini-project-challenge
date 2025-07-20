import apiClient from './client'

export interface LoanApplicationData {
  fullName: string
  monthlyIncome: number
  loanAmount: number
  loanPurpose: string
  age: number
  phoneNumber: string
  email: string
}

export interface LoanApplicationResponse {
  applicationId: string
  eligible: boolean
  reason: string
  timestamp: string
}

export const createLoanApplication = async (data: LoanApplicationData): Promise<LoanApplicationResponse> => {
  try {
    const response = await apiClient.post<LoanApplicationResponse>('/api/v1/loans', data)
    return response.data
  } catch (error) {
    console.error('Error creating loan application:', error)
    return Promise.reject(error)
  }
}
