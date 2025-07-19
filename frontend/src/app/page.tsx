'use client'

import HealthChecker from '@/components/HealthChecker'

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">Hello, world!</h1>
        <HealthChecker />
      </div>
    </div>
  )
}
