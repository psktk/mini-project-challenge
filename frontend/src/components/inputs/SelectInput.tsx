import { baseInputClasses, getErrorClasses } from './base'
import ErrorMessage from './ErrorMessage'

interface SelectInputProps {
  id: string
  label: string
  value: string
  options: readonly string[]
  placeholder: string
  error?: string
  onChange: (value: string) => void
  required?: boolean
}

export default function SelectInput({
  id,
  label,
  value,
  options,
  placeholder,
  error,
  onChange,
  required = false,
}: SelectInputProps) {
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
      <ErrorMessage error={error} />
    </div>
  )
}
