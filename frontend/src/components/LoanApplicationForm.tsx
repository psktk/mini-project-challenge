'use client'

import { submitLoanApplication } from '@/lib/loanApi'
import { formatCurrency, LOAN_PURPOSES, validators } from '@/lib/validation'
import { useState } from 'react'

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
  const [formData, setFormData] = useState<LoanApplicationData>({
    fullName: '',
    monthlyIncome: 0,
    loanAmount: 0,
    loanPurpose: '',
    age: 0,
    phoneNumber: '',
    email: '',
  })

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [loading, setLoading] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string>('')

  // Handle input changes
  const handleInputChange = (field: keyof LoanApplicationData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  // Validate all fields
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {
      fullName: validators.fullName(formData.fullName),
      monthlyIncome: validators.monthlyIncome(formData.monthlyIncome),
      loanAmount: validators.loanAmount(formData.loanAmount),
      loanPurpose: validators.loanPurpose(formData.loanPurpose),
      age: validators.age(formData.age),
      phoneNumber: validators.phoneNumber(formData.phoneNumber),
      email: validators.email(formData.email),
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

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSubmitError('')
    setSubmitSuccess(false)

    try {
      await submitLoanApplication(formData)
      setSubmitSuccess(true)
      // Reset form
      setFormData({
        fullName: '',
        monthlyIncome: 0,
        loanAmount: 0,
        loanPurpose: '',
        age: 0,
        phoneNumber: '',
        email: '',
      })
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
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-700">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.fullName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your full name"
          />
          {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
        </div>

        {/* Monthly Income */}
        <div>
          <label htmlFor="monthlyIncome" className="mb-2 block text-sm font-medium text-gray-700">
            Monthly Income (THB) *
          </label>
          <input
            type="number"
            id="monthlyIncome"
            min="5000"
            max="5000000"
            value={formData.monthlyIncome || ''}
            onChange={(e) => handleInputChange('monthlyIncome', Number(e.target.value))}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.monthlyIncome ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your monthly income"
          />
          {errors.monthlyIncome && <p className="mt-1 text-sm text-red-600">{errors.monthlyIncome}</p>}
          <p className="mt-1 text-xs text-gray-500">
            Range: {formatCurrency(5000)} - {formatCurrency(5000000)}
          </p>
        </div>

        {/* Loan Amount */}
        <div>
          <label htmlFor="loanAmount" className="mb-2 block text-sm font-medium text-gray-700">
            Loan Amount (THB) *
          </label>
          <input
            type="number"
            id="loanAmount"
            min="1000"
            max="5000000"
            value={formData.loanAmount || ''}
            onChange={(e) => handleInputChange('loanAmount', Number(e.target.value))}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.loanAmount ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter desired loan amount"
          />
          {errors.loanAmount && <p className="mt-1 text-sm text-red-600">{errors.loanAmount}</p>}
          <p className="mt-1 text-xs text-gray-500">
            Range: {formatCurrency(1000)} - {formatCurrency(5000000)}
          </p>
        </div>

        {/* Loan Purpose */}
        <div>
          <label htmlFor="loanPurpose" className="mb-2 block text-sm font-medium text-gray-700">
            Loan Purpose *
          </label>
          <select
            id="loanPurpose"
            value={formData.loanPurpose}
            onChange={(e) => handleInputChange('loanPurpose', e.target.value)}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.loanPurpose ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select loan purpose</option>
            {LOAN_PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </select>
          {errors.loanPurpose && <p className="mt-1 text-sm text-red-600">{errors.loanPurpose}</p>}
        </div>

        {/* Age */}
        <div>
          <label htmlFor="age" className="mb-2 block text-sm font-medium text-gray-700">
            Age *
          </label>
          <input
            type="number"
            id="age"
            min="1"
            max="150"
            value={formData.age || ''}
            onChange={(e) => handleInputChange('age', Number(e.target.value))}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.age ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your age"
          />
          {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phoneNumber" className="mb-2 block text-sm font-medium text-gray-700">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phoneNumber"
            value={formData.phoneNumber}
            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your phone number (10 digits)"
          />
          {errors.phoneNumber && <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>}
          <p className="mt-1 text-xs text-gray-500">Example: 0812345678</p>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your email address"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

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

        {/* Success Message */}
        {submitSuccess && (
          <div className="mt-4 rounded border border-green-400 bg-green-100 p-4 text-green-700">
            <h3 className="font-medium">Application Submitted Successfully!</h3>
            <p>
              Your loan pre-qualification application has been received. We will review it and get back to you soon.
            </p>
          </div>
        )}

        {/* Error Message */}
        {submitError && (
          <div className="mt-4 rounded border border-red-400 bg-red-100 p-4 text-red-700">
            <h3 className="font-medium">Submission Failed</h3>
            <p>{submitError}</p>
          </div>
        )}
      </form>
    </div>
  )
}
