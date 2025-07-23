'use client'

import LoanApplicationForm from './LoanApplicationForm'
import StatusMessage from './StatusMessage'
import { useLoanApplicationForm } from './useLoanApplicationForm'

export default function LoanAppPage() {
  const { formData, errors, loading, submitSuccess, submitError, handleInputChange, handleSubmit } =
    useLoanApplicationForm()

  return (
    <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-lg">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">Loan Pre-Qualification Application</h1>
      <LoanApplicationForm
        formData={formData}
        errors={errors}
        loading={loading}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
      {submitSuccess && (
        <StatusMessage
          type="success"
          title="Application Submitted Successfully!"
          message="Your loan pre-qualification application has been received. We will review it and get back to you soon."
        />
      )}
      {submitError && <StatusMessage type="error" title="Submission Failed" message={submitError} />}
    </div>
  )
}
