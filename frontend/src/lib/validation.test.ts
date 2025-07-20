import {
  validateAge,
  validateEmail,
  validateFullName,
  validateLoanAmount,
  validateLoanPurpose,
  validateMonthlyIncome,
  validatePhoneNumber,
} from './validation'

describe('validateFullName', () => {
  it('returns undefined for valid names', () => {
    expect(validateFullName('John Doe')).toBeUndefined()
    expect(validateFullName('AB')).toBeUndefined() // minimum length
    expect(validateFullName('A'.repeat(255))).toBeUndefined() // maximum length
  })

  it('returns error for empty input', () => {
    expect(validateFullName('')).toBe('Full name is required')
    expect(validateFullName('   ')).toBe('Full name is required')
  })

  it('returns error for names that are too short', () => {
    expect(validateFullName('A')).toBe(`Full name must be at least 2 characters`)
  })

  it('returns error for names that are too long', () => {
    expect(validateFullName('A'.repeat(256))).toBe(`Full name must be less than 255 characters`)
  })
})

describe('validateMonthlyIncome', () => {
  it('returns undefined for valid monthly income', () => {
    expect(validateMonthlyIncome(50000)).toBeUndefined()
    expect(validateMonthlyIncome(5000)).toBeUndefined() // minimum income
    expect(validateMonthlyIncome(5000000)).toBeUndefined() // maximum income
  })

  it('returns error for invalid or missing income', () => {
    expect(validateMonthlyIncome(0)).toBe('Monthly income is required')
    expect(validateMonthlyIncome(-10000)).toBe('Monthly income is required')
  })

  it('returns error for income that is too low', () => {
    expect(validateMonthlyIncome(4999)).toBe('Monthly income must be at least 5,000')
  })

  it('returns error for income that is too high', () => {
    expect(validateMonthlyIncome(5000001)).toBe('Monthly income must be less than or equal to 5,000,000')
  })
})

describe('validateLoanAmount', () => {
  it('returns undefined for valid loan amounts', () => {
    expect(validateLoanAmount(50000)).toBeUndefined()
    expect(validateLoanAmount(1000)).toBeUndefined() // minimum amount
    expect(validateLoanAmount(5000000)).toBeUndefined() // maximum amount
  })

  it('returns error for invalid or missing amounts', () => {
    expect(validateLoanAmount(0)).toBe('Loan amount is required')
    expect(validateLoanAmount(-1000)).toBe('Loan amount is required')
  })

  it('returns error for amounts that are too small', () => {
    const result = validateLoanAmount(500)
    expect(result).toBe('Loan amount must be at least 1,000')
  })

  it('returns error for amounts that are too large', () => {
    const result = validateLoanAmount(6000000)
    expect(result).toBe('Loan amount must be less than or equal to 5,000,000')
  })
})

describe('validateLoanPurpose', () => {
  it('returns undefined for valid loan purposes', () => {
    expect(validateLoanPurpose('education')).toBeUndefined()
    expect(validateLoanPurpose('home')).toBeUndefined()
    expect(validateLoanPurpose('car')).toBeUndefined()
    expect(validateLoanPurpose('business')).toBeUndefined()
    expect(validateLoanPurpose('personal')).toBeUndefined()
  })

  it('returns error for empty or whitespace-only purpose', () => {
    expect(validateLoanPurpose('')).toBe('Loan purpose is required')
    expect(validateLoanPurpose('   ')).toBe('Loan purpose is required')
  })

  it('returns error for invalid loan purpose', () => {
    expect(validateLoanPurpose('invalid')).toBe('Please select a valid loan purpose')
    expect(validateLoanPurpose('vacation')).toBe('Please select a valid loan purpose')
    expect(validateLoanPurpose('shopping')).toBe('Please select a valid loan purpose')
  })
})

describe('validateAge', () => {
  it('returns undefined for valid ages', () => {
    expect(validateAge(1)).toBeUndefined()
    expect(validateAge(200)).toBeUndefined()
  })

  it('returns error for invalid or missing age', () => {
    expect(validateAge(0)).toBe('Age is required')
    expect(validateAge(-1)).toBe('Age is required')
  })
})

describe('validatePhoneNumber', () => {
  it('returns undefined for valid phone numbers', () => {
    expect(validatePhoneNumber('1234567890')).toBeUndefined()
    expect(validatePhoneNumber('0987654321')).toBeUndefined()
    expect(validatePhoneNumber('1111111111')).toBeUndefined()
  })

  it('returns error for empty phone number', () => {
    expect(validatePhoneNumber('')).toBe('Phone number is required')
  })

  it('returns error for phone numbers with wrong length', () => {
    expect(validatePhoneNumber('123456789')).toBe('Phone number must be exactly 10 digits') // too short
    expect(validatePhoneNumber('12345678901')).toBe('Phone number must be exactly 10 digits') // too long
  })

  it('returns error for phone numbers with any non-digit characters', () => {
    expect(validatePhoneNumber('   ')).toBe('Phone number must be exactly 10 digits') // whitespace only
    expect(validatePhoneNumber(' 1234567890')).toBe('Phone number must be exactly 10 digits') // leading space
    expect(validatePhoneNumber('1234567890 ')).toBe('Phone number must be exactly 10 digits') // trailing space
    expect(validatePhoneNumber('123-456-7890')).toBe('Phone number must be exactly 10 digits') // with dashes
    expect(validatePhoneNumber('(123) 456-7890')).toBe('Phone number must be exactly 10 digits') // with parentheses
    expect(validatePhoneNumber('123 456 7890')).toBe('Phone number must be exactly 10 digits') // with spaces
    expect(validatePhoneNumber('123456789a')).toBe('Phone number must be exactly 10 digits') // with letter
    expect(validatePhoneNumber('abcdefghij')).toBe('Phone number must be exactly 10 digits') // all letters
  })
})

describe('validateEmail', () => {
  it('returns undefined for valid email addresses', () => {
    expect(validateEmail('user@example.com')).toBeUndefined()
    expect(validateEmail('test.email@domain.co.uk')).toBeUndefined()
    expect(validateEmail('user123@test-domain.org')).toBeUndefined()
    expect(validateEmail('a@b.co')).toBeUndefined() // minimal valid email
  })

  it('returns error for empty or whitespace-only email', () => {
    expect(validateEmail('')).toBe('Email is required')
    expect(validateEmail('   ')).toBe('Email is required')
  })

  it('returns error for invalid email formats', () => {
    expect(validateEmail('invalid')).toBe('Please enter a valid email address')
    expect(validateEmail('@domain.com')).toBe('Please enter a valid email address') // missing username
    expect(validateEmail('user@')).toBe('Please enter a valid email address') // missing domain
    expect(validateEmail('user@domain')).toBe('Please enter a valid email address') // missing TLD
    expect(validateEmail('user.domain.com')).toBe('Please enter a valid email address') // missing @
    expect(validateEmail('user@domain.')).toBe('Please enter a valid email address') // empty TLD
    expect(validateEmail('user name@domain.com')).toBe('Please enter a valid email address') // space in username
  })
})
