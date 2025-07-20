import { fireEvent, render, screen } from '@testing-library/react'
import InputText from './InputText'

const defaultProps = {
  id: 'test-input',
  label: 'Test Input',
  value: '',
  placeholder: 'Enter text here',
  onChange: jest.fn(),
}

describe('InputText', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputText {...defaultProps} />)

    expect(screen.getByLabelText(/test input/i)).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter text here')).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<InputText {...defaultProps} required />)

    const labelElement = screen.getByText(
      (content, element) => element?.tagName.toLowerCase() === 'label' && content.includes('*')
    )
    expect(labelElement).toBeInTheDocument()
  })

  it('displays current value', () => {
    render(<InputText {...defaultProps} value="Current value" />)

    expect(screen.getByDisplayValue('Current value')).toBeInTheDocument()
  })

  it('calls onChange with correct value on input change', () => {
    const onChange = jest.fn()
    render(<InputText {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'New text' } })

    expect(onChange).toHaveBeenCalledWith('New text')
  })

  it('has correct input type attribute', () => {
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'text')
  })

  it('renders error message when error prop is provided', () => {
    render(<InputText {...defaultProps} error="This is an error" />)

    expect(screen.getByText('This is an error')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<InputText {...defaultProps} />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Test Input')

    expect(input).toHaveAttribute('id', 'test-input')
    expect(input).toHaveAttribute('type', 'text')
    expect(label).toHaveAttribute('for', 'test-input')
  })
})
