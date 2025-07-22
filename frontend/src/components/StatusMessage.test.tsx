import { render, screen } from '@testing-library/react'
import StatusMessage from './StatusMessage'

describe('StatusMessage', () => {
  const defaultProps = {
    title: 'Test Title',
    message: 'Test message content',
  }

  describe('Success state', () => {
    it('renders success message with correct content', () => {
      render(<StatusMessage {...defaultProps} type="success" />)

      expect(screen.getByText('Test Title')).toBeInTheDocument()
      expect(screen.getByText('Test message content')).toBeInTheDocument()
    })

    it('applies correct CSS classes for success state', () => {
      render(<StatusMessage {...defaultProps} type="success" />)

      const container = screen.getByText('Test Title').closest('div')
      expect(container).toHaveClass('bg-green-100', 'border-green-400', 'text-green-700')
    })
  })

  describe('Error state', () => {
    it('renders error message with correct content', () => {
      render(<StatusMessage {...defaultProps} type="error" />)

      expect(screen.getByText('Test Title')).toBeInTheDocument()
      expect(screen.getByText('Test message content')).toBeInTheDocument()
    })

    it('applies correct CSS classes for error state', () => {
      render(<StatusMessage {...defaultProps} type="error" />)

      const container = screen.getByText('Test Title').closest('div')
      expect(container).toHaveClass('bg-red-100', 'border-red-400', 'text-red-700')
    })
  })
})
