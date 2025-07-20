import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SelectInput from './SelectInput'

describe('SelectInput', () => {
  const mockOptions = ['Option 1', 'Option 2', 'Option 3']
  const defaultProps = {
    id: 'test-select',
    label: 'Test Select',
    value: '',
    options: mockOptions,
    placeholder: 'Select an option',
    onChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<SelectInput {...defaultProps} />)

    expect(screen.getByLabelText(/test select/i)).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toBeInTheDocument()
    expect(screen.getByText('Select an option')).toBeInTheDocument()
  })

  it('renders label correctly', () => {
    render(<SelectInput {...defaultProps} label="Custom Label" />)

    expect(screen.getByLabelText(/custom label/i)).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<SelectInput {...defaultProps} required />)

    expect(screen.getByText('Test Select *')).toBeInTheDocument()
  })

  it('renders label without asterisk when not required', () => {
    render(<SelectInput {...defaultProps} required={false} />)

    expect(screen.getByText('Test Select')).toBeInTheDocument()
    expect(screen.queryByText('Test Select *')).not.toBeInTheDocument()
  })

  it('renders placeholder option', () => {
    render(<SelectInput {...defaultProps} placeholder="Choose one" />)

    expect(screen.getByText('Choose one')).toBeInTheDocument()
  })

  it('renders all options', () => {
    render(<SelectInput {...defaultProps} />)

    mockOptions.forEach((option) => {
      expect(screen.getByText(option)).toBeInTheDocument()
    })
  })

  it('displays selected value', () => {
    render(<SelectInput {...defaultProps} value="Option 2" />)

    expect(screen.getByDisplayValue('Option 2')).toBeInTheDocument()
  })

  it('calls onChange when option is selected', async () => {
    const user = userEvent.setup()
    const mockOnChange = jest.fn()

    render(<SelectInput {...defaultProps} onChange={mockOnChange} />)

    const select = screen.getByRole('combobox')
    await user.selectOptions(select, 'Option 2')

    expect(mockOnChange).toHaveBeenCalledWith('Option 2')
    expect(mockOnChange).toHaveBeenCalledTimes(1)
  })

  it('renders error message when error prop is provided', () => {
    render(<SelectInput {...defaultProps} error="This field is required" />)

    expect(screen.getByText('This field is required')).toBeInTheDocument()
    expect(screen.getByText('This field is required')).toHaveClass('text-red-600')
  })

  it('does not render error message when no error', () => {
    render(<SelectInput {...defaultProps} />)

    expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
  })

  it('applies error styling when error is present', () => {
    render(<SelectInput {...defaultProps} error="Error message" />)

    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('border-red-500')
  })

  it('applies normal styling when no error', () => {
    render(<SelectInput {...defaultProps} />)

    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('border-gray-300')
    expect(select).not.toHaveClass('border-red-500')
  })

  it('has correct accessibility attributes', () => {
    render(<SelectInput {...defaultProps} />)

    const select = screen.getByRole('combobox')
    const label = screen.getByText('Test Select')

    expect(select).toHaveAttribute('id', 'test-select')
    expect(label).toHaveAttribute('for', 'test-select')
  })

  it('handles empty options array', () => {
    render(<SelectInput {...defaultProps} options={[]} />)

    const select = screen.getByRole('combobox')
    const options = select.querySelectorAll('option')

    // Should only have the placeholder option
    expect(options).toHaveLength(1)
    expect(screen.getByText('Select an option')).toBeInTheDocument()
  })

  it('handles single option', () => {
    render(<SelectInput {...defaultProps} options={['Single Option']} />)

    expect(screen.getByText('Single Option')).toBeInTheDocument()

    const select = screen.getByRole('combobox')
    const options = select.querySelectorAll('option')

    // Placeholder + 1 option
    expect(options).toHaveLength(2)
  })

  it('can be focused and blurred', async () => {
    const user = userEvent.setup()
    render(<SelectInput {...defaultProps} />)

    const select = screen.getByRole('combobox')

    await user.click(select)
    expect(select).toHaveFocus()

    await user.tab()
    expect(select).not.toHaveFocus()
  })

  it('maintains selection after re-render', () => {
    const { rerender } = render(<SelectInput {...defaultProps} value="Option 1" />)

    expect(screen.getByDisplayValue('Option 1')).toBeInTheDocument()

    rerender(<SelectInput {...defaultProps} value="Option 1" label="Updated Label" />)

    expect(screen.getByDisplayValue('Option 1')).toBeInTheDocument()
  })

  it('applies base input classes', () => {
    render(<SelectInput {...defaultProps} />)

    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('w-full', 'rounded-md', 'border', 'px-3', 'py-2')
  })
})
