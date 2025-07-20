import { healthCheck } from '@/lib/api/health'
import { useState } from 'react'

export default function HealthChecker() {
  const [status, setStatus] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const handleHealthCheck = async () => {
    setLoading(true)
    setError('')
    setStatus('')

    try {
      const result = await healthCheck()
      setStatus(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-bold text-gray-800">API Health Check</h2>

      <button
        onClick={handleHealthCheck}
        disabled={loading}
        className={`w-full rounded-md px-4 py-2 font-medium transition-colors ${
          loading ? 'cursor-not-allowed bg-gray-400' : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        {loading ? 'Checking...' : 'Check Health'}
      </button>

      {status && (
        <div className="mt-4 rounded border border-green-400 bg-green-100 p-3 text-green-700">
          <strong>Status:</strong> {status}
        </div>
      )}

      {error && (
        <div className="mt-4 rounded border border-red-400 bg-red-100 p-3 text-red-700">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  )
}
