// Base interface for all input components
export interface BaseInputProps {
  id: string
  label: string
  placeholder: string
  error?: string
  required?: boolean
  helperText?: string
}

// Base styling constants
export const baseInputClasses =
  'w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'

// Common error styling helper
export const getErrorClasses = (error?: string) => {
  return error ? 'border-red-500' : 'border-gray-300'
}
