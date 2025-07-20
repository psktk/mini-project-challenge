import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SelectInput from './SelectInput'

const mockOptions = ['Option 1', 'Option 2', 'Option 3']
const defaultProps = {
  id: 'test-select',
  label: 'Test Select',
  value: '',
  options: mockOptions,
  placeholder: 'Select an option',
  onChange: jest.fn(),
}

describe('SelectInput', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<SelectInput {...defaultProps} />)

    expect(screen.getByLabelText(/test select/i)).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toBeInTheDocument()
    expect(screen.getByText('Select an option')).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<SelectInput {...defaultProps} required />)

    const labelElement = screen.getByText(
      (content, element) => element?.tagName.toLowerCase() === 'label' && content.includes('*')
    )
    expect(labelElement).toBeInTheDocument()
  })

  it('displays current value correctly', () => {
    render(<SelectInput {...defaultProps} value="Option 2" />)

    expect(screen.getByDisplayValue('Option 2')).toBeInTheDocument()
  })

  it('renders all provided options', () => {
    render(<SelectInput {...defaultProps} />)

    mockOptions.forEach((option) => {
      expect(screen.getByText(option)).toBeInTheDocument()
    })
  })

  it('calls onChange with selected value', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    render(<SelectInput {...defaultProps} onChange={onChange} />)

    const select = screen.getByRole('combobox')
    await user.selectOptions(select, 'Option 2')

    expect(onChange).toHaveBeenCalledWith('Option 2')
  })

  it('renders error message when error prop is provided', () => {
    render(<SelectInput {...defaultProps} error="This is an error" />)

    expect(screen.getByText('This is an error')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<SelectInput {...defaultProps} />)

    const select = screen.getByRole('combobox')
    const label = screen.getByText('Test Select')

    expect(select).toHaveAttribute('id', 'test-select')
    expect(label).toHaveAttribute('for', 'test-select')
  })
})
