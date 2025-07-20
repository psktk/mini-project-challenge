import { fireEvent, render, screen } from '@testing-library/react'
import InputEmail from './InputEmail'

const defaultProps = {
  id: 'test-input-email',
  label: 'Test Email Input',
  value: '',
  placeholder: 'Enter email address',
  onChange: jest.fn(),
}

describe('InputEmail', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputEmail {...defaultProps} />)

    expect(screen.getByLabelText(/test email input/i)).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter email address')).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<InputEmail {...defaultProps} required />)

    const labelElement = screen.getByText(
      (content, element) => element?.tagName.toLowerCase() === 'label' && content.includes('*')
    )
    expect(labelElement).toBeInTheDocument()
  })

  it('displays current value', () => {
    render(<InputEmail {...defaultProps} value="test@example.com" />)

    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument()
  })

  it('calls onChange with correct value', () => {
    const onChange = jest.fn()
    render(<InputEmail {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'user@domain.com' } })

    expect(onChange).toHaveBeenCalledWith('user@domain.com')
  })

  it('has correct input type attribute', () => {
    render(<InputEmail {...defaultProps} />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'email')
  })

  it('renders error message when error prop is provided', () => {
    render(<InputEmail {...defaultProps} error="Invalid email format" />)

    expect(screen.getByText('Invalid email format')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<InputEmail {...defaultProps} />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Test Email Input')

    expect(input).toHaveAttribute('id', 'test-input-email')
    expect(input).toHaveAttribute('type', 'email')
    expect(label).toHaveAttribute('for', 'test-input-email')
  })
})
