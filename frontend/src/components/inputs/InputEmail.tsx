import { BaseInputProps, baseInputClasses, getErrorClasses } from './base'
import ErrorMessage from './ErrorMessage'

interface InputEmailProps extends BaseInputProps {
  value: string
  onChange: (value: string) => void
}

export default function InputEmail({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
  required = false,
}: InputEmailProps) {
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
        className={`${baseInputClasses} ${getErrorClasses(error)}`}
        placeholder={placeholder}
      />
      <ErrorMessage error={error} />
    </div>
  )
}
