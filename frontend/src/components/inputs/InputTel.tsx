import { BaseInputProps, baseInputClasses, getErrorClasses } from './base'

interface InputTelProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
  helperText?: string
}

export default function InputTel({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
  required = false,
  helperText,
}: InputTelProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && '*'}
      </label>
      <input
        type="tel"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInputClasses} ${getErrorClasses(error)}`}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}
