import { LOAN_PURPOSES } from '@/lib/validation'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { useLoanApplicationForm, validate, ValidationErrors } from './useLoanApplicationForm'

// Mock createLoan API
jest.mock('@/lib/api/loans', () => ({
  createLoan: jest.fn().mockResolvedValue({ eligible: true }),
}))

describe('useLoanApplicationForm', () => {
  it('submits valid form data and resets state', async () => {
    const queryClient = new QueryClient()
    const { result } = renderHook(() => useLoanApplicationForm(), {
      wrapper: ({ children }) => <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>,
    })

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

describe('form validation', () => {
  it('returns zero error key for valid input', () => {
    const errors: ValidationErrors = validate({
      fullName: 'Somkanit Jitsanook',
      monthlyIncome: 5000,
      loanAmount: 10000,
      loanPurpose: 'home',
      age: 25,
      phoneNumber: '0851234567',
      email: 'demo@example.com',
    })

    expect(Object.keys(errors)).toHaveLength(0)
  })

  it('returns maximum error keys for empty input', () => {
    const errors: ValidationErrors = validate({
      fullName: '',
      monthlyIncome: 0,
      loanAmount: 0,
      loanPurpose: '',
      age: 0,
      phoneNumber: '',
      email: '',
    })

    expect(Object.keys(errors)).toHaveLength(7)
  })

  it('returns specific error messages for invalid inputs', () => {
    const errors: ValidationErrors = validate({
      fullName: 'S',
      monthlyIncome: 5000,
      loanAmount: 10000,
      loanPurpose: 'home',
      age: 25,
      phoneNumber: '0851234567',
      email: 'demo@example.com',
    })

    expect(errors.fullName).toBe('Full name must be at least 2 characters')
  })
})
