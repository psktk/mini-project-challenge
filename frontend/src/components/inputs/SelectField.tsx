import { baseInputClasses, getErrorClasses } from './base'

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
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${getErrorClasses(error)}`}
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
