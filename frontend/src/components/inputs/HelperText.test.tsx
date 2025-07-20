import { render, screen } from '@testing-library/react'
import HelperText from './HelperText'

describe('HelperText', () => {
  it('renders helper text when text is provided', () => {
    render(<HelperText text="This is helper text" />)

    expect(screen.getByText('This is helper text')).toBeInTheDocument()
  })

  it('does not render anything when text is not provided', () => {
    const { container } = render(<HelperText />)

    expect(container.firstChild).toBeNull()
  })

  it('does not render anything when text is empty string', () => {
    const { container } = render(<HelperText text="" />)

    expect(container.firstChild).toBeNull()
  })

  it('has correct styling classes', () => {
    render(<HelperText text="Styled text" />)

    expect(screen.getByText('Styled text')).toHaveClass('mt-1', 'text-xs', 'text-gray-500')
  })
})
