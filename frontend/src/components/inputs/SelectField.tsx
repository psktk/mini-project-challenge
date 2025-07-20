interface SelectFieldProps {
  id: string
  label: string
  value: string
  options: readonly string[]
  placeholder: string
  error?: string
  onChange: (value: string) => void
  required?: boolean
}

// Base styling constants
const baseInputClasses =
  'w-full rounded-md border px-3 py-2 text-black shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'

export default function SelectField({
  id,
  label,
  value,
  options,
  placeholder,
  error,
  onChange,
  required = false,
}: SelectFieldProps) {
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${errorClasses}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}
