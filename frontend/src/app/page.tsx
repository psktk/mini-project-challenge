'use client'

import LoanApplicationForm from '@/components/LoanApplicationForm'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export default function Home() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <LoanApplicationForm />
        </div>
      </div>
    </QueryClientProvider>
  )
}
