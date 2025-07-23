import LoanApplicationForm from '@/components/LoanApplicationForm'
import { createLoan } from '@/lib/api/loans'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// Mock the loan API
jest.mock('@/lib/api/loans')
const mockSubmitLoanApplication = jest.fn()

describe('LoanApplicationForm', () => {
  const renderWithQueryClient = (ui: React.ReactElement) => {
    const queryClient = new QueryClient()
    return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(createLoan as jest.Mock).mockImplementation(mockSubmitLoanApplication)
  })

  it('renders all form fields', () => {
    renderWithQueryClient(<LoanApplicationForm />)

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/monthly income/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/loan amount/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/loan purpose/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit application/i })).toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    mockSubmitLoanApplication.mockResolvedValue({
      id: '123',
      status: 'submitted',
      message: 'Application submitted successfully',
      submittedAt: '2024-01-01T00:00:00Z',
    })

    renderWithQueryClient(<LoanApplicationForm />)

    // Fill out all fields with valid data
    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/monthly income/i), '50000')
    await user.type(screen.getByLabelText(/loan amount/i), '100000')
    await user.selectOptions(screen.getByLabelText(/loan purpose/i), 'home')
    await user.type(screen.getByLabelText(/age/i), '30')
    await user.type(screen.getByLabelText(/phone number/i), '0812345678')
    await user.type(screen.getByLabelText(/email address/i), 'john.doe@example.com')

    await user.click(screen.getByRole('button', { name: /submit application/i }))

    await waitFor(() => {
      expect(mockSubmitLoanApplication).toHaveBeenCalledWith({
        fullName: 'John Doe',
        monthlyIncome: 50000,
        loanAmount: 100000,
        loanPurpose: 'home',
        age: 30,
        phoneNumber: '0812345678',
        email: 'john.doe@example.com',
      })
    })

    expect(screen.getByText('Application Submitted Successfully!')).toBeInTheDocument()
  })
})
