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
import { useMutation } from '@tanstack/react-query'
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
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleInputChange = useCallback(
    (field: keyof LoanApplicationData, value: string | number) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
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

  const {
    mutate: submitLoan,
    isPending: loading,
    error: submitError,
  } = useMutation({
    mutationFn: () => createLoan(formData),
    onSuccess: () => {
      setSubmitSuccess(true)
      resetForm()
    },
    onError: () => {
      setSubmitSuccess(false)
    },
  })

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!validateForm()) return
      submitLoan()
    },
    [submitLoan, validateForm]
  )

  return {
    formData,
    errors,
    loading,
    submitSuccess,
    submitError: submitError instanceof Error ? submitError.message : '',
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
