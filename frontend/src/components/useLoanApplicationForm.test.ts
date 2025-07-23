import { LOAN_PURPOSES } from '@/lib/validation'
import { act, renderHook, waitFor } from '@testing-library/react'
import { useLoanApplicationForm } from './useLoanApplicationForm'

// Mock createLoan API
jest.mock('@/lib/api/loans', () => ({
  createLoan: jest.fn().mockResolvedValue({ eligible: true }),
}))

describe('useLoanApplicationForm', () => {
  it('submits valid form data and resets state', async () => {
    const { result } = renderHook(() => useLoanApplicationForm())

    // Fill out the form
    act(() => {
      result.current.handleInputChange('fullName', 'John Doe')
      result.current.handleInputChange('monthlyIncome', 10000)
      result.current.handleInputChange('loanAmount', 5000)
      result.current.handleInputChange('loanPurpose', LOAN_PURPOSES[0])
      result.current.handleInputChange('age', 30)
      result.current.handleInputChange('phoneNumber', '0812345678')
      result.current.handleInputChange('email', 'john@example.com')
    })

    // Ensure no validation errors before submit
    expect(result.current.errors).toEqual({})

    // Submit the form
    await act(async () => {
      await result.current.handleSubmit({ preventDefault: () => {} } as React.FormEvent)
    })

    // Wait for state updates
    await waitFor(() => {
      expect(result.current.submitSuccess).toBe(true)
      expect(result.current.submitError).toBe('')
      expect(result.current.loading).toBe(false)
      // Form should be reset
      expect(result.current.formData.fullName).toBe('')
      expect(result.current.formData.email).toBe('')
      expect(result.current.errors).toEqual({})
    })
  })
})
