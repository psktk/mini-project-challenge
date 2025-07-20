interface BaseInputProps {
  id: string
  label: string
  placeholder: string
  error?: string
  required?: boolean
  helperText?: string
}

interface InputNumberProps extends BaseInputProps {
  value: number | string
  onChange: (value: number) => void
  min?: string
  max?: string
}

// Base styling constants
const baseInputClasses =
  'w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'

export default function InputNumber({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
  min,
  max,
  required = false,
  helperText,
}: InputNumberProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="number"
        id={id}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`${baseInputClasses} ${errorClasses}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}
