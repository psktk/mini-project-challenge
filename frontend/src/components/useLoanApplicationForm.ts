import { createLoan } from '@/lib/api/loans'
import {
  validateAge,
  validateEmail,
  validateFullName,
  validateLoanAmount,
  validateLoanPurpose,
  validateMonthlyIncome,
  validatePhoneNumber,
} from '@/lib/validation'
import { useCallback, useMemo, useState } from 'react'

export interface LoanApplicationData {
  fullName: string
  monthlyIncome: number
  loanAmount: number
  loanPurpose: string
  age: number
  phoneNumber: string
  email: string
}

export interface ValidationErrors {
  fullName?: string
  monthlyIncome?: string
  loanAmount?: string
  loanPurpose?: string
  age?: string
  phoneNumber?: string
  email?: string
}

export function useLoanApplicationForm() {
  const initialFormData = useMemo<LoanApplicationData>(
    () => ({
      fullName: '',
      monthlyIncome: 0,
      loanAmount: 0,
      loanPurpose: '',
      age: 0,
      phoneNumber: '',
      email: '',
    }),
    []
  )

  const [formData, setFormData] = useState<LoanApplicationData>(initialFormData)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [loading, setLoading] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string>('')

  const handleInputChange = useCallback(
    (field: keyof LoanApplicationData, value: string | number) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      errors[field] && setErrors((prev) => ({ ...prev, [field]: undefined }))
    },
    [errors]
  )

  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = validate(formData)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData])

  const resetForm = useCallback(() => {
    setFormData(initialFormData)
    setErrors({})
  }, [initialFormData])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      if (!validateForm()) return
      setLoading(true)
      setSubmitError('')
      setSubmitSuccess(false)
      try {
        await createLoan(formData)
        setSubmitSuccess(true)
        resetForm()
      } catch (error) {
        const message =
          error instanceof Error ? error.message : typeof error === 'string' ? error : 'Failed to submit application'
        setSubmitError(message)
      } finally {
        setLoading(false)
      }
    },
    [formData, validateForm, resetForm]
  )

  return {
    formData,
    errors,
    loading,
    submitSuccess,
    submitError,
    handleInputChange,
    handleSubmit,
  }
}

export function validate(formData: LoanApplicationData): ValidationErrors {
  const errors: ValidationErrors = {
    fullName: validateFullName(formData.fullName),
    monthlyIncome: validateMonthlyIncome(formData.monthlyIncome),
    loanAmount: validateLoanAmount(formData.loanAmount),
    loanPurpose: validateLoanPurpose(formData.loanPurpose),
    age: validateAge(formData.age),
    phoneNumber: validatePhoneNumber(formData.phoneNumber),
    email: validateEmail(formData.email),
  }

  Object.keys(errors).forEach((key) => {
    if (errors[key as keyof ValidationErrors] === undefined) {
      delete errors[key as keyof ValidationErrors]
    }
  })

  return errors
}
