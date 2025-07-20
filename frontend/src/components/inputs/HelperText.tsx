interface HelperTextProps {
  text?: string
}

export default function HelperText({ text }: HelperTextProps) {
  if (!text) return null

  return <p className="mt-1 text-xs text-gray-500">{text}</p>
}
