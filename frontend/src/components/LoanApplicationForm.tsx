'use client'

import { createLoanApplication } from '@/lib/api/loans'
import { formatCurrency } from '@/lib/format'
import {
  LOAN_PURPOSES,
  validateAge,
  validateEmail,
  validateFullName,
  validateLoanAmount,
  validateLoanPurpose,
  validateMonthlyIncome,
  validatePhoneNumber,
} from '@/lib/validation'
import { useState } from 'react'
import InputEmail from './inputs/InputEmail'
import InputNumber from './inputs/InputNumber'
import InputTel from './inputs/InputTel'
import InputText from './inputs/InputText'
import SelectInput from './inputs/SelectInput'
import StatusMessage from './StatusMessage'

interface LoanApplicationData {
  fullName: string
  monthlyIncome: number
  loanAmount: number
  loanPurpose: string
  age: number
  phoneNumber: string
  email: string
}

interface ValidationErrors {
  fullName?: string
  monthlyIncome?: string
  loanAmount?: string
  loanPurpose?: string
  age?: string
  phoneNumber?: string
  email?: string
}

export default function LoanApplicationForm() {
  // Initial form state
  const initialFormData: LoanApplicationData = {
    fullName: '',
    monthlyIncome: 0,
    loanAmount: 0,
    loanPurpose: '',
    age: 0,
    phoneNumber: '',
    email: '',
  }

  // State management
  const [formData, setFormData] = useState<LoanApplicationData>(initialFormData)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [loading, setLoading] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string>('')

  // Form handlers
  const handleInputChange = (field: keyof LoanApplicationData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {
      fullName: validateFullName(formData.fullName),
      monthlyIncome: validateMonthlyIncome(formData.monthlyIncome),
      loanAmount: validateLoanAmount(formData.loanAmount),
      loanPurpose: validateLoanPurpose(formData.loanPurpose),
      age: validateAge(formData.age),
      phoneNumber: validatePhoneNumber(formData.phoneNumber),
      email: validateEmail(formData.email),
    }

    // Remove undefined errors
    Object.keys(newErrors).forEach((key) => {
      if (newErrors[key as keyof ValidationErrors] === undefined) {
        delete newErrors[key as keyof ValidationErrors]
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const resetForm = () => {
    setFormData(initialFormData)
    setErrors({})
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSubmitError('')
    setSubmitSuccess(false)

    try {
      await createLoanApplication(formData)
      setSubmitSuccess(true)
      resetForm()
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-lg">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">Loan Pre-Qualification Application</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <InputText
          id="fullName"
          label="Full Name"
          value={formData.fullName}
          placeholder="Enter your full name"
          error={errors.fullName}
          onChange={(value) => handleInputChange('fullName', value)}
          required
        />

        <InputNumber
          id="monthlyIncome"
          label="Monthly Income (THB)"
          min="5000"
          max="5000000"
          value={formData.monthlyIncome || ''}
          placeholder="Enter your monthly income"
          error={errors.monthlyIncome}
          onChange={(value) => handleInputChange('monthlyIncome', value)}
          helperText={`Range: ${formatCurrency(5000)} - ${formatCurrency(5000000)}`}
          required
        />

        <InputNumber
          id="loanAmount"
          label="Loan Amount (THB)"
          min="1000"
          max="5000000"
          value={formData.loanAmount || ''}
          placeholder="Enter desired loan amount"
          error={errors.loanAmount}
          onChange={(value) => handleInputChange('loanAmount', value)}
          helperText={`Range: ${formatCurrency(1000)} - ${formatCurrency(5000000)}`}
          required
        />

        <SelectInput
          id="loanPurpose"
          label="Loan Purpose"
          value={formData.loanPurpose}
          options={LOAN_PURPOSES}
          placeholder="Select loan purpose"
          error={errors.loanPurpose}
          onChange={(value) => handleInputChange('loanPurpose', value)}
          required
        />

        <InputNumber
          id="age"
          label="Age"
          min="1"
          max="150"
          value={formData.age || ''}
          placeholder="Enter your age"
          error={errors.age}
          onChange={(value) => handleInputChange('age', value)}
          required
        />

        <InputTel
          id="phoneNumber"
          label="Phone Number"
          value={formData.phoneNumber}
          placeholder="Enter your phone number (10 digits)"
          error={errors.phoneNumber}
          onChange={(value) => handleInputChange('phoneNumber', value)}
          helperText="Example: 0812345678"
          required
        />

        <InputEmail
          id="email"
          label="Email Address"
          value={formData.email}
          placeholder="Enter your email address"
          error={errors.email}
          onChange={(value) => handleInputChange('email', value)}
          required
        />

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-md px-4 py-3 font-medium transition-colors ${
              loading
                ? 'cursor-not-allowed bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            } text-white`}
          >
            {loading ? 'Submitting Application...' : 'Submit Application'}
          </button>
        </div>

        {/* Status Messages */}
        {submitSuccess && (
          <StatusMessage
            type="success"
            title="Application Submitted Successfully!"
            message="Your loan pre-qualification application has been received. We will review it and get back to you soon."
          />
        )}

        {submitError && <StatusMessage type="error" title="Submission Failed" message={submitError} />}
      </form>
    </div>
  )
}
