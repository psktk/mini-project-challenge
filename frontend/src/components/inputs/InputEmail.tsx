interface BaseInputProps {
  id: string
  label: string
  placeholder: string
  error?: string
  required?: boolean
  helperText?: string
}

interface InputEmailProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
}

// Base styling constants
const baseInputClasses =
  'w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'

export default function InputEmail({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
  required = false,
  helperText,
}: InputEmailProps) {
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
