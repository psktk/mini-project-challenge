import { BaseInputProps, baseInputClasses, getErrorClasses } from './base'
import ErrorMessage from './ErrorMessage'

interface InputNumberProps extends BaseInputProps {
  value: number | string
  onChange: (value: number) => void
  min?: string
  max?: string
  helperText?: string
}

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
        className={`${baseInputClasses} ${getErrorClasses(error)}`}
        placeholder={placeholder}
      />
      <ErrorMessage error={error} />
      {helperText && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
    </div>
  )
}
