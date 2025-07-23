'use client'

import { formatCurrency } from '@/lib/format'
import { LOAN_PURPOSES } from '@/lib/validation'
import InputEmail from './inputs/InputEmail'
import InputNumber from './inputs/InputNumber'
import InputTel from './inputs/InputTel'
import InputText from './inputs/InputText'
import SelectInput from './inputs/SelectInput'
import StatusMessage from './StatusMessage'
import { useLoanApplicationForm } from './useLoanApplicationForm'

export default function LoanApplicationForm() {
  const { formData, errors, loading, submitSuccess, submitError, handleInputChange, handleSubmit } =
    useLoanApplicationForm()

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
          onChange={(value: string) => handleInputChange('fullName', value)}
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
          onChange={(value: number) => handleInputChange('monthlyIncome', value)}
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
          onChange={(value: number) => handleInputChange('loanAmount', value)}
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
          onChange={(value: string) => handleInputChange('loanPurpose', value)}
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
          onChange={(value: number) => handleInputChange('age', value)}
          required
        />
        <InputTel
          id="phoneNumber"
          label="Phone Number"
          value={formData.phoneNumber}
          placeholder="Enter your phone number (10 digits)"
          error={errors.phoneNumber}
          onChange={(value: string) => handleInputChange('phoneNumber', value)}
          helperText="Example: 0812345678"
          required
        />
        <InputEmail
          id="email"
          label="Email Address"
          value={formData.email}
          placeholder="Enter your email address"
          error={errors.email}
          onChange={(value: string) => handleInputChange('email', value)}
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
