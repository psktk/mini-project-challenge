import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InputText from './InputText'

describe('InputText', () => {
  const defaultProps = {
    id: 'test-input',
    label: 'Test Input',
    value: '',
    placeholder: 'Enter text here',
    onChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputText {...defaultProps} />)

    expect(screen.getByLabelText(/test input/i)).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter text here')).toBeInTheDocument()
  })

  it('renders label correctly', () => {
    render(<InputText {...defaultProps} />)

    const label = screen.getByText('Test Input')
    expect(label).toBeInTheDocument()
    expect(label).toHaveClass('mb-2', 'block', 'text-sm', 'font-medium', 'text-gray-700')
  })

  it('renders label with required asterisk when required', () => {
    render(<InputText {...defaultProps} required />)

    const label = screen.getByLabelText(/test input/i)
    expect(label).toBeInTheDocument()

    // Check that label element contains an asterisk
    const labelElement = screen.getByText(
      (content, element) => element?.tagName.toLowerCase() === 'label' && content.includes('*')
    )
    expect(labelElement).toBeInTheDocument()
  })

  it('renders label without asterisk when not required', () => {
    render(<InputText {...defaultProps} required={false} />)

    expect(screen.getByText('Test Input')).toBeInTheDocument()
    expect(screen.queryByText(/\*/)).not.toBeInTheDocument()
  })

  it('displays current value', () => {
    render(<InputText {...defaultProps} value="Current value" />)

    expect(screen.getByDisplayValue('Current value')).toBeInTheDocument()
  })

  it('calls onChange when text is entered', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<InputText {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello')

    expect(onChange).toHaveBeenCalled()
    expect(onChange).toHaveBeenCalledTimes(5) // Once for each character
  })

  it('calls onChange with correct value on input change', () => {
    const onChange = jest.fn()
    render(<InputText {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'New text' } })

    expect(onChange).toHaveBeenCalledWith('New text')
  })

  it('renders error message when error prop is provided', () => {
    render(<InputText {...defaultProps} error="This is an error" />)

    expect(screen.getByText('This is an error')).toBeInTheDocument()
    expect(screen.getByText('This is an error')).toHaveClass('mt-1', 'text-sm', 'text-red-600')
  })

  it('does not render error message when no error', () => {
    render(<InputText {...defaultProps} />)

    expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
  })

  it('applies error styling when error is present', () => {
    render(<InputText {...defaultProps} error="Error message" />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-red-500')
    expect(input).not.toHaveClass('border-gray-300')
  })

  it('applies normal styling when no error', () => {
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-gray-300')
    expect(input).not.toHaveClass('border-red-500')
  })

  it('has correct accessibility attributes', () => {
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Test Input')

    expect(input).toHaveAttribute('id', 'test-input')
    expect(input).toHaveAttribute('type', 'text')
    expect(label).toHaveAttribute('for', 'test-input')
  })

  it('can be focused and blurred', async () => {
    const user = userEvent.setup()
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')

    await user.click(input)
    expect(input).toHaveFocus()

    await user.tab()
    expect(input).not.toHaveFocus()
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')

    await user.tab()
    expect(input).toHaveFocus()
  })

  it('maintains value after re-render', () => {
    const { rerender } = render(<InputText {...defaultProps} value="Initial" />)

    expect(screen.getByDisplayValue('Initial')).toBeInTheDocument()

    rerender(<InputText {...defaultProps} value="Updated" label="Updated Label" />)

    expect(screen.getByDisplayValue('Updated')).toBeInTheDocument()
  })

  it('handles empty string value', () => {
    render(<InputText {...defaultProps} value="" />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveValue('')
  })

  it('handles long text values', () => {
    const longText = 'This is a very long text value that exceeds normal input lengths to test component behavior'
    render(<InputText {...defaultProps} value={longText} />)

    expect(screen.getByDisplayValue(longText)).toBeInTheDocument()
  })

  it('applies base input classes', () => {
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')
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

  it('handles special characters in input', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<InputText {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    await user.type(input, '!@#')

    expect(onChange).toHaveBeenCalled()
    expect(onChange).toHaveBeenCalledWith('!')
    expect(onChange).toHaveBeenCalledWith('@')
    expect(onChange).toHaveBeenCalledWith('#')
  })

  it('handles Unicode characters', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<InputText {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'café')

    expect(onChange).toHaveBeenCalled()
    expect(onChange).toHaveBeenCalledWith('c')
    expect(onChange).toHaveBeenCalledWith('a')
    expect(onChange).toHaveBeenCalledWith('f')
    expect(onChange).toHaveBeenCalledWith('é')
  })
})
