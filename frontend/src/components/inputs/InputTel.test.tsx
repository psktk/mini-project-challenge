import { fireEvent, render, screen } from '@testing-library/react'
import InputTel from './InputTel'

const defaultProps = {
  id: 'test-input-tel',
  label: 'Test Phone Input',
  value: '',
  placeholder: 'Enter phone number',
  onChange: jest.fn(),
}

describe('InputTel', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders with all basic elements', () => {
    render(<InputTel {...defaultProps} />)

    expect(screen.getByLabelText(/test phone input/i)).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter phone number')).toBeInTheDocument()
  })

  it('renders label with required asterisk when required', () => {
    render(<InputTel {...defaultProps} required />)

    const labelElement = screen.getByText(
      (content, element) => element?.tagName.toLowerCase() === 'label' && content.includes('*')
    )
    expect(labelElement).toBeInTheDocument()
  })

  it('displays current value', () => {
    render(<InputTel {...defaultProps} value="0812345678" />)

    expect(screen.getByDisplayValue('0812345678')).toBeInTheDocument()
  })

  it('calls onChange with correct value', () => {
    const onChange = jest.fn()
    render(<InputTel {...defaultProps} onChange={onChange} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '0812345678' } })

    expect(onChange).toHaveBeenCalledWith('0812345678')
  })

  it('has correct input type attribute', () => {
    render(<InputTel {...defaultProps} />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'tel')
  })

  it('renders helper text when provided', () => {
    render(<InputTel {...defaultProps} helperText="Example: 0812345678" />)

    expect(screen.getByText('Example: 0812345678')).toBeInTheDocument()
  })

  it('has correct accessibility attributes', () => {
    render(<InputTel {...defaultProps} />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Test Phone Input')

    expect(input).toHaveAttribute('id', 'test-input-tel')
    expect(input).toHaveAttribute('type', 'tel')
    expect(label).toHaveAttribute('for', 'test-input-tel')
  })
})
