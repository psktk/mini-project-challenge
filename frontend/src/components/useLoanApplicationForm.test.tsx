import { createLoan } from '@/lib/api/loans'
import { LOAN_PURPOSES } from '@/lib/validation'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { LoanApplicationData, useLoanApplicationForm, validate, ValidationErrors } from './useLoanApplicationForm'

jest.mock('@/lib/api/loans', () => ({
  createLoan: jest.fn().mockResolvedValue({ eligible: true }),
}))

describe('useLoanApplicationForm', () => {
  function renderLoanFormHook() {
    const queryClient = new QueryClient()
    const { result } = renderHook(() => useLoanApplicationForm(), {
      wrapper: ({ children }) => <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>,
    })
    return result
  }

  function fillForm(result: ReturnType<typeof renderLoanFormHook>, data: LoanApplicationData) {
    act(() => {
      result.current.handleInputChange('fullName', data.fullName)
      result.current.handleInputChange('monthlyIncome', data.monthlyIncome)
      result.current.handleInputChange('loanAmount', data.loanAmount)
      result.current.handleInputChange('loanPurpose', data.loanPurpose)
      result.current.handleInputChange('age', data.age)
      result.current.handleInputChange('phoneNumber', data.phoneNumber)
      result.current.handleInputChange('email', data.email)
    })
  }

  it('submits valid form data and resets state', async () => {
    const result = renderLoanFormHook()
    fillForm(result, {
      fullName: 'John Doe',
      monthlyIncome: 10000,
      loanAmount: 5000,
      loanPurpose: LOAN_PURPOSES[0],
      age: 30,
      phoneNumber: '0812345678',
      email: 'john@example.com',
    })

    expect(result.current.errors).toEqual({})

    act(() => {
      result.current.handleSubmit({ preventDefault: () => {} } as React.FormEvent)
    })

    await waitFor(() => {
      expect(result.current.submitSuccess).toBe(true)
      expect(result.current.submitError).toBe('')
      expect(result.current.formData.fullName).toBe('')
      expect(result.current.formData.email).toBe('')
      expect(result.current.errors).toEqual({})
    })
  })

  it('handles API errors gracefully', async () => {
    const result = renderLoanFormHook()
    ;(createLoan as jest.Mock).mockRejectedValue(new Error('Network error'))
    fillForm(result, {
      fullName: 'Jane Doe',
      monthlyIncome: 20000,
      loanAmount: 10000,
      loanPurpose: LOAN_PURPOSES[1],
      age: 28,
      phoneNumber: '0812345678',
      email: 'jane@example.com',
    })

    act(() => {
      result.current.handleSubmit({ preventDefault: () => {} } as React.FormEvent)
    })

    await waitFor(() => {
      expect(result.current.submitSuccess).toBe(false)
      expect(result.current.submitError).toBe('Network error')
    })
  })

  it('returns display error for invalid input and disappear after edited', async () => {
    const result = renderLoanFormHook()

    act(() => {
      result.current.handleSubmit({ preventDefault: () => {} } as React.FormEvent)
    })

    expect(result.current.errors.fullName).toEqual('Full name is required')

    act(() => {
      result.current.handleInputChange('fullName', 'John Doe')
    })

    expect(result.current.errors.fullName).toBeUndefined()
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
