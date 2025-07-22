interface StatusMessageProps {
  type: 'success' | 'error'
  title: string
  message: string
}

export default function StatusMessage({ type, title, message }: StatusMessageProps) {
  const Content = () => (
    <>
      <h3 className="font-medium">{title}</h3>
      <p>{message}</p>
    </>
  )

  switch (type) {
    case 'success':
      return (
        <div className="mt-4 rounded border border-green-400 bg-green-100 p-4 text-green-700">
          <Content />
        </div>
      )
    case 'error':
      return (
        <div className="mt-4 rounded border border-red-400 bg-red-100 p-4 text-red-700">
          <Content />
        </div>
      )
  }
}
