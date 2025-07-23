'use client'

import { formatCurrency } from '@/lib/format'
import { LOAN_PURPOSES } from '@/lib/validation'
import InputEmail from './inputs/InputEmail'
import InputNumber from './inputs/InputNumber'
import InputTel from './inputs/InputTel'
import InputText from './inputs/InputText'
import SelectInput from './inputs/SelectInput'
import SubmitButton from './SubmitButton'
import { LoanApplicationData, ValidationErrors } from './useLoanApplicationForm'

export default function LoanAppForm({
  formData,
  errors,
  loading,
  onInputChange,
  onSubmit,
}: {
  formData: LoanApplicationData
  errors: ValidationErrors
  loading: boolean
  onInputChange: (field: keyof LoanApplicationData, value: string | number) => void
  onSubmit: (event: React.FormEvent) => void
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <InputText
        id="fullName"
        label="Full Name"
        value={formData.fullName}
        placeholder="Enter your full name"
        error={errors.fullName}
        onChange={(value: string) => onInputChange('fullName', value)}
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
        onChange={(value: number) => onInputChange('monthlyIncome', value)}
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
        onChange={(value: number) => onInputChange('loanAmount', value)}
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
        onChange={(value: string) => onInputChange('loanPurpose', value)}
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
        onChange={(value: number) => onInputChange('age', value)}
        required
      />
      <InputTel
        id="phoneNumber"
        label="Phone Number"
        value={formData.phoneNumber}
        placeholder="Enter your phone number (10 digits)"
        error={errors.phoneNumber}
        onChange={(value: string) => onInputChange('phoneNumber', value)}
        helperText="Example: 0812345678"
        required
      />
      <InputEmail
        id="email"
        label="Email Address"
        value={formData.email}
        placeholder="Enter your email address"
        error={errors.email}
        onChange={(value: string) => onInputChange('email', value)}
        required
      />
      <div className="pt-4">
        <SubmitButton loading={loading} />
      </div>
    </form>
  )
}
