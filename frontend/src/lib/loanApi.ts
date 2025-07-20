import apiClient from './api'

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
  id: string
  status: string
  message: string
  submittedAt: string
}

/**
 * Submit a loan application to the backend
 */
export const submitLoanApplication = async (applicationData: LoanApplicationData): Promise<LoanApplicationResponse> => {
  try {
    const response = await apiClient.post<LoanApplicationResponse>('/api/loans/apply', applicationData)
    return response.data
  } catch (error) {
    // Handle different types of errors
    // if (error && typeof error === 'object' && 'response' in error) {
    //   const axiosError = error as any
    //   if (axiosError.response?.status === 400) {
    //     throw new Error('Invalid application data. Please check your inputs.')
    //   } else if (axiosError.response?.status === 500) {
    //     throw new Error('Server error. Please try again later.')
    //   } else if (axiosError.response?.data?.message) {
    //     throw new Error(axiosError.response.data.message)
    //   }
    // }

    console.error('Error submitting loan application:', error)
    throw new Error('Failed to submit loan application. Please try again.')
  }
}

/**
 * Get loan application status by ID
 */
export const getLoanApplicationStatus = async (applicationId: string): Promise<LoanApplicationResponse> => {
  try {
    const response = await apiClient.get<LoanApplicationResponse>(`/api/loans/status/${applicationId}`)
    return response.data
  } catch (error) {
    // if (error && typeof error === 'object' && 'response' in error) {
    //   const axiosError = error as any
    //   if (axiosError.response?.status === 404) {
    //     throw new Error('Application not found.')
    //   }
    // }

    console.error('Error fetching loan application status:', error)
    throw new Error('Failed to fetch application status.')
  }
}
