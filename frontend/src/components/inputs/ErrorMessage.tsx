interface ErrorMessageProps {
  error?: string
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  if (!error) return null
  return <p className="mt-1 text-sm text-red-600">{error}</p>
}
