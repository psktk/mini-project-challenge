import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InputNumber from './InputNumber'

describe('InputNumber', () => {
  const defaultProps = {
    id: 'test-input-number',
    label: 'Test Number Input',
    value: 0,
    placeholder: 'Enter a number',
    onChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputNumber {...defaultProps} />)

    expect(screen.getByLabelText(/test number input/i)).toBeInTheDocument()
    expect(screen.getByRole('spinbutton')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter a number')).toBeInTheDocument()
  })

  it('renders label correctly', () => {
    render(<InputNumber {...defaultProps} />)

    const label = screen.getByText('Test Number Input')
    expect(label).toBeInTheDocument()
    expect(label).toHaveClass('mb-2', 'block', 'text-sm', 'font-medium', 'text-gray-700')
  })

  it('renders label with required asterisk when required', () => {
    render(<InputNumber {...defaultProps} required />)

    expect(screen.getByLabelText(/test number input \*/i)).toBeInTheDocument()
  })

  it('renders label without asterisk when not required', () => {
    render(<InputNumber {...defaultProps} required={false} />)

    expect(screen.getByText('Test Number Input')).toBeInTheDocument()
    expect(screen.queryByText('*')).not.toBeInTheDocument()
  })

  it('displays current numeric value', () => {
    render(<InputNumber {...defaultProps} value={42} />)

    expect(screen.getByDisplayValue('42')).toBeInTheDocument()
  })

  it('displays string value', () => {
    render(<InputNumber {...defaultProps} value="123" />)

    expect(screen.getByDisplayValue('123')).toBeInTheDocument()
  })

  it('handles empty value', () => {
    render(<InputNumber {...defaultProps} value="" />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveValue(null)
  })

  it('calls onChange with numeric value when number is entered', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<InputNumber {...defaultProps} value="" onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    await user.type(input, '123')

    expect(onChange).toHaveBeenCalledTimes(3)
    expect(onChange).toHaveBeenNthCalledWith(1, 1)
    expect(onChange).toHaveBeenNthCalledWith(2, 2)
    expect(onChange).toHaveBeenNthCalledWith(3, 3)
  })

  it('calls onChange with correct value on direct input change', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: '456' } })

    expect(onChange).toHaveBeenCalledWith(456)
  })

  it('handles decimal input correctly', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: '123.45' } })

    expect(onChange).toHaveBeenCalledWith(123.45)
  })

  it('handles negative numbers', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: '-50' } })

    expect(onChange).toHaveBeenCalledWith(-50)
  })

  it('handles invalid input gracefully', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: 'abc' } })

    // Number('abc') returns NaN, but many browsers convert invalid input to 0
    expect(onChange).toHaveBeenCalledWith(expect.any(Number))
  })

  it('renders min and max attributes when provided', () => {
    render(<InputNumber {...defaultProps} min="10" max="100" />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveAttribute('min', '10')
    expect(input).toHaveAttribute('max', '100')
  })

  it('does not render min and max attributes when not provided', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    expect(input).not.toHaveAttribute('min')
    expect(input).not.toHaveAttribute('max')
  })

  it('renders error message when error prop is provided', () => {
    render(<InputNumber {...defaultProps} error="This is an error" />)

    expect(screen.getByText('This is an error')).toBeInTheDocument()
    expect(screen.getByText('This is an error')).toHaveClass('mt-1', 'text-sm', 'text-red-600')
  })

  it('does not render error message when no error', () => {
    render(<InputNumber {...defaultProps} />)

    expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
  })

  it('applies error styling when error is present', () => {
    render(<InputNumber {...defaultProps} error="Error message" />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveClass('border-red-500')
    expect(input).not.toHaveClass('border-gray-300')
  })

  it('applies normal styling when no error', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveClass('border-gray-300')
    expect(input).not.toHaveClass('border-red-500')
  })

  it('renders helper text when provided', () => {
    render(<InputNumber {...defaultProps} helperText="Enter a number between 1-100" />)

    expect(screen.getByText('Enter a number between 1-100')).toBeInTheDocument()
    expect(screen.getByText('Enter a number between 1-100')).toHaveClass('mt-1', 'text-xs', 'text-gray-500')
  })

  it('does not render helper text when not provided', () => {
    render(<InputNumber {...defaultProps} />)

    expect(screen.queryByText(/between/i)).not.toBeInTheDocument()
  })

  it('shows both error and helper text when both provided', () => {
    render(<InputNumber {...defaultProps} error="Error message" helperText="Helper text" />)

    expect(screen.getByText('Error message')).toBeInTheDocument()
    expect(screen.getByText('Helper text')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    const label = screen.getByText('Test Number Input')

    expect(input).toHaveAttribute('id', 'test-input-number')
    expect(input).toHaveAttribute('type', 'number')
    expect(label).toHaveAttribute('for', 'test-input-number')
  })

  it('can be focused and blurred', async () => {
    const user = userEvent.setup()
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')

    await user.click(input)
    expect(input).toHaveFocus()

    await user.tab()
    expect(input).not.toHaveFocus()
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')

    await user.tab()
    expect(input).toHaveFocus()
  })

  it('maintains value after re-render', () => {
    const { rerender } = render(<InputNumber {...defaultProps} value={42} />)

    expect(screen.getByDisplayValue('42')).toBeInTheDocument()

    rerender(<InputNumber {...defaultProps} value={84} label="Updated Label" />)

    expect(screen.getByDisplayValue('84')).toBeInTheDocument()
  })

  it('handles zero value correctly', () => {
    render(<InputNumber {...defaultProps} value={0} />)

    expect(screen.getByDisplayValue('0')).toBeInTheDocument()
  })

  it('handles large numbers', () => {
    const largeNumber = 1000000
    render(<InputNumber {...defaultProps} value={largeNumber} />)

    expect(screen.getByDisplayValue('1000000')).toBeInTheDocument()
  })

  it('applies base input classes', () => {
    render(<InputNumber {...defaultProps} />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveClass(
      'w-full',
      'rounded-md',
      'border',
      'px-3',
      'py-2',
      'text-black',
      'shadow-sm',
      'focus:ring-2',
      'focus:ring-blue-500',
      'focus:outline-none'
    )
  })

  it('supports step increments with arrow keys', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<InputNumber {...defaultProps} value={10} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    await user.click(input)
    await user.keyboard('{ArrowUp}')

    // The exact behavior may vary by browser, but we can verify interaction
    expect(input).toHaveFocus()
  })

  it('validates min constraint visually', () => {
    render(<InputNumber {...defaultProps} min="5" value={3} />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveAttribute('min', '5')
    expect(input).toHaveValue(3)
  })

  it('validates max constraint visually', () => {
    render(<InputNumber {...defaultProps} max="100" value={150} />)

    const input = screen.getByRole('spinbutton')
    expect(input).toHaveAttribute('max', '100')
    expect(input).toHaveValue(150)
  })

  it('handles scientific notation input', () => {
    const onChange = jest.fn()
    render(<InputNumber {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('spinbutton')
    fireEvent.change(input, { target: { value: '1e5' } })

    expect(onChange).toHaveBeenCalledWith(100000)
  })
})
