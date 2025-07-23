import { fireEvent, render, screen } from '@testing-library/react'
import LoanAppForm from './LoanAppForm'

const validLoan = {
  fullName: 'John Doe',
  monthlyIncome: 20000,
  loanAmount: 50000,
  loanPurpose: 'education',
  age: 30,
  phoneNumber: '0812345678',
  email: 'john@example.com',
}

const noErrors = {
  fullName: '',
  monthlyIncome: '',
  loanAmount: '',
  loanPurpose: '',
  age: '',
  phoneNumber: '',
  email: '',
}

describe('LoanAppForm', () => {
  it('renders all input fields with correct values', () => {
    render(
      <LoanAppForm
        formData={validLoan}
        errors={noErrors}
        loading={false}
        onInputChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    )

    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('John Doe')
    expect(screen.getByLabelText(/Monthly Income/i)).toHaveValue(20000)
    expect(screen.getByLabelText(/Loan Amount/i)).toHaveValue(50000)
    expect(screen.getByLabelText(/Loan Purpose/i)).toHaveValue('education')
    expect(screen.getByLabelText(/Age/i)).toHaveValue(30)
    expect(screen.getByLabelText(/Phone Number/i)).toHaveValue('0812345678')
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('john@example.com')
  })

  it('displays error messages for invalid fields', () => {
    const errors = {
      fullName: 'Full name is required',
      monthlyIncome: 'Monthly income must be a number',
      loanAmount: 'Loan amount must be greater than 0',
      loanPurpose: 'Loan purpose is required',
      age: 'Age must be a valid number',
      phoneNumber: 'Phone number is invalid',
      email: 'Email is not valid',
    }
    type ErrKey = keyof typeof errors

    render(
      <LoanAppForm
        formData={validLoan}
        errors={errors}
        loading={false}
        onInputChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    )
    ;(Object.keys(errors) as Array<ErrKey>).forEach((key: ErrKey) => {
      expect(screen.getByText(errors[key])).toBeInTheDocument()
    })
  })

  it('calls onInputChange when input values change', () => {
    const onInputChange = jest.fn()
    render(
      <LoanAppForm
        formData={validLoan}
        errors={noErrors}
        loading={false}
        onInputChange={onInputChange}
        onSubmit={jest.fn()}
      />
    )

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Smith' } })
    expect(onInputChange).toHaveBeenNthCalledWith(1, 'fullName', 'Jane Smith')

    fireEvent.change(screen.getByLabelText(/Monthly Income/i), { target: { value: 30000 } })
    expect(onInputChange).toHaveBeenNthCalledWith(2, 'monthlyIncome', 30000)

    fireEvent.change(screen.getByLabelText(/Loan Amount/i), { target: { value: 100000 } })
    expect(onInputChange).toHaveBeenNthCalledWith(3, 'loanAmount', 100000)

    fireEvent.change(screen.getByLabelText(/Loan Purpose/i), { target: { value: 'business' } })
    expect(onInputChange).toHaveBeenNthCalledWith(4, 'loanPurpose', 'business')

    fireEvent.change(screen.getByLabelText(/Age/i), { target: { value: 40 } })
    expect(onInputChange).toHaveBeenNthCalledWith(5, 'age', 40)

    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '0898765432' } })
    expect(onInputChange).toHaveBeenNthCalledWith(6, 'phoneNumber', '0898765432')

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'jane@example.com' } })
    expect(onInputChange).toHaveBeenNthCalledWith(7, 'email', 'jane@example.com')
  })

  it('calls onSubmit when form is submitted', () => {
    const onSubmit = jest.fn((e) => e.preventDefault())
    render(
      <LoanAppForm
        formData={validLoan}
        errors={noErrors}
        loading={false}
        onInputChange={jest.fn()}
        onSubmit={onSubmit}
      />
    )

    fireEvent.click(screen.getByRole('button'))
    expect(onSubmit).toHaveBeenCalled()
  })

  it('disables submit button when loading is true', () => {
    render(
      <LoanAppForm
        formData={validLoan}
        errors={noErrors}
        loading={true}
        onInputChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    )
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
