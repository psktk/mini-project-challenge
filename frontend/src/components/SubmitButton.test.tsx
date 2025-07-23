import { render, screen } from '@testing-library/react'
import SubmitButton from './SubmitButton'

describe('SubmitButton', () => {
  it('renders with "Submit Application" when loading is false', () => {
    render(<SubmitButton loading={false} />)
    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Submit Application')
    expect(button).toBeEnabled()
    expect(button).toHaveClass('bg-blue-600')
  })

  it('renders with "Submitting Application..." when loading is true', () => {
    render(<SubmitButton loading={true} />)
    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Submitting Application...')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('bg-gray-400')
    expect(button).toHaveClass('cursor-not-allowed')
  })

  it('has type submit', () => {
    render(<SubmitButton loading={false} />)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'submit')
  })

  it('has full width and rounded corners', () => {
    render(<SubmitButton loading={false} />)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('w-full')
    expect(button).toHaveClass('rounded-md')
  })
})
