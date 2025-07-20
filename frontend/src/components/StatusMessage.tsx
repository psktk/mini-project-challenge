interface StatusMessageProps {
  type: 'success' | 'error'
  title: string
  message: string
}

export default function StatusMessage({ type, title, message }: StatusMessageProps) {
  const isSuccess = type === 'success'
  const bgColor = isSuccess ? 'bg-green-100' : 'bg-red-100'
  const borderColor = isSuccess ? 'border-green-400' : 'border-red-400'
  const textColor = isSuccess ? 'text-green-700' : 'text-red-700'

  return (
    <div className={`mt-4 rounded border ${borderColor} ${bgColor} p-4 ${textColor}`}>
      <h3 className="font-medium">{title}</h3>
      <p>{message}</p>
    </div>
  )
}
