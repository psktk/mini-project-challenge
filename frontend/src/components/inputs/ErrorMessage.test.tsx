import { render, screen } from '@testing-library/react'
import ErrorMessage from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders error message when error is provided', () => {
    render(<ErrorMessage error="This is an error message" />)

    expect(screen.getByText('This is an error message')).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    render(<ErrorMessage error="Error message" />)

    const errorElement = screen.getByText('Error message')
    expect(errorElement).toHaveClass('mt-1', 'text-sm', 'text-red-600')
    expect(errorElement.tagName.toLowerCase()).toBe('p')
  })

  it('does not render anything when no error is provided', () => {
    const { container } = render(<ErrorMessage />)

    expect(container.firstChild).toBeNull()
  })

  it('does not render anything when error is empty string', () => {
    const { container } = render(<ErrorMessage error="" />)

    expect(container.firstChild).toBeNull()
  })

  it('does not render anything when error is undefined', () => {
    const { container } = render(<ErrorMessage error={undefined} />)

    expect(container.firstChild).toBeNull()
  })
})
