'use client'

import HealthChecker from '@/components/HealthChecker'
import LoanApplicationForm from '@/components/LoanApplicationForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <LoanApplicationForm />

        {/* Health Checker - moved to bottom for development/testing */}
        <div className="mt-12 flex justify-center">
          <HealthChecker />
        </div>
      </div>
    </div>
  )
}
