'use client'

import LoanApplicationForm from '@/components/LoanApplicationForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <LoanApplicationForm />
      </div>
    </div>
  )
}
