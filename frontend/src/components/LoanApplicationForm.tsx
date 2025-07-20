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

interface BaseInputProps {
  id: string
  label: string
  placeholder: string
  error?: string
  required?: boolean
  helperText?: string
}

interface InputTextProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
}

interface InputNumberProps extends BaseInputProps {
  value: number | string
  onChange: (value: number) => void
  min?: string
  max?: string
}

interface InputEmailProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
}

interface InputTelProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
}

interface SelectFieldProps {
  id: string
  label: string
  value: string
  options: readonly string[]
  placeholder: string
  error?: string
  onChange: (value: string) => void
  required?: boolean
}

// Base styling constants
const baseInputClasses =
  'w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'

// Text Input Component
function InputText({ id, label, value, placeholder, error, onChange, required = false, helperText }: InputTextProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${errorClasses}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}

// Number Input Component
function InputNumber({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
  min,
  max,
  required = false,
  helperText,
}: InputNumberProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="number"
        id={id}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`${baseInputClasses} ${errorClasses}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}

// Email Input Component
function InputEmail({ id, label, value, placeholder, error, onChange, required = false, helperText }: InputEmailProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="email"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${errorClasses}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}

// Phone Input Component
function InputTel({ id, label, value, placeholder, error, onChange, required = false, helperText }: InputTelProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="tel"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${errorClasses}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}

// Select Field Component
function SelectField({ id, label, value, options, placeholder, error, onChange, required = false }: SelectFieldProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${errorClasses}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

// Status Message Component
function StatusMessage({ type, title, message }: { type: 'success' | 'error'; title: string; message: string }) {
  const isSuccess = type === 'success'
  const bgColor = isSuccess ? 'bg-green-100' : 'bg-red-100'
  const borderColor = isSuccess ? 'border-green-400' : 'border-red-400'
  const textColor = isSuccess ? 'text-green-700' : 'text-red-700'

  return (
    <div className={`mt-4 rounded border ${borderColor} ${bgColor} p-4 ${textColor}`}>
      <h3 className="font-medium">{title}</h3>
      <p>{message}</p>
    </div>
  )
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
      await submitLoanApplication(formData)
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

        <SelectField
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
