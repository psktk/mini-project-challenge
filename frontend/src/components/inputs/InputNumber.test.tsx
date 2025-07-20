import { fireEvent, render, screen } from '@testing-library/react'
import InputNumber from './InputNumber'

const defaultProps = {
  id: 'test-input-number',
  label: 'Test Number Input',
  value: 0,
  placeholder: 'Enter a number',
  onChange: jest.fn(),
}

describe('InputNumber', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputNumber {...defaultProps} />)

    expect(screen.getByLabelText(/test number input/i)).toBeInTheDocument()
    expect(screen.getByRole('spinbutton')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter a number')).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<InputNumber {...defaultProps} required />)

    expect(screen.getByLabelText(/test number input \*/i)).toBeInTheDocument()
  })

  it('displays current numeric value', () => {
    render(<InputNumber {...defaultProps} value={42} />)

    expect(screen.getByDisplayValue('42')).toBeInTheDocument()
  })

  it('calls onChange with correct numeric value', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: '123' } })

    expect(onChange).toHaveBeenCalledWith(123)
  })

  it('has correct input type attribute', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveAttribute('type', 'number')
  })

  it('renders helper text when provided', () => {
    render(<InputNumber {...defaultProps} helperText="Enter a number between 1-100" />)

    expect(screen.getByText('Enter a number between 1-100')).toBeInTheDocument()
  })

  it('renders error message when error prop is provided', () => {
    render(<InputNumber {...defaultProps} error="This is an error" />)

    expect(screen.getByText('This is an error')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    const label = screen.getByText('Test Number Input')

    expect(input).toHaveAttribute('id', 'test-input-number')
    expect(input).toHaveAttribute('type', 'number')
    expect(label).toHaveAttribute('for', 'test-input-number')
  })
})
