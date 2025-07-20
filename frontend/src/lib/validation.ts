// Loan Purpose options - can be moved to a config file if needed
export const LOAN_PURPOSES = ['education', 'home', 'car', 'business', 'personal'] as const

export type LoanPurpose = (typeof LOAN_PURPOSES)[number]

export const validateFullName = (name: string): string | undefined => {
  const MIN_LENGTH = 2
  const MAX_LENGTH = 255

  if (!name.trim()) return 'Full name is required'
  if (name.length < MIN_LENGTH) {
    return `Full name must be at least ${MIN_LENGTH} characters`
  }
  if (name.length > MAX_LENGTH) {
    return `Full name must be less than ${MAX_LENGTH} characters`
  }
  return undefined
}

export const validateMonthlyIncome = (income: number): string | undefined => {
  const MIN_INCOME = 5000
  const MAX_INCOME = 5000000

  if (!income || income <= 0) return 'Monthly income is required'
  if (income < MIN_INCOME) {
    return `Monthly income must be at least ${MIN_INCOME.toLocaleString()}`
  }
  if (income > MAX_INCOME) {
    return `Monthly income must be less than or equal to ${MAX_INCOME.toLocaleString()}`
  }
  return undefined
}

export const validateLoanAmount = (amount: number): string | undefined => {
  const MIN_AMOUNT = 1000
  const MAX_AMOUNT = 5000000

  if (!amount || amount <= 0) return 'Loan amount is required'
  if (amount < MIN_AMOUNT) {
    return `Loan amount must be at least ${MIN_AMOUNT.toLocaleString()}`
  }
  if (amount > MAX_AMOUNT) {
    return `Loan amount must be less than or equal to ${MAX_AMOUNT.toLocaleString()}`
  }
  return undefined
}

export const validateLoanPurpose = (purpose: string): string | undefined => {
  if (!purpose.trim()) return 'Loan purpose is required'
  if (!LOAN_PURPOSES.includes(purpose as LoanPurpose)) {
    return 'Please select a valid loan purpose'
  }
  return undefined
}

export const validateAge = (age: number): string | undefined => {
  const MAX_AGE = 150

  if (!age || age <= 0) return 'Age is required and must be greater than 0'
  if (age > MAX_AGE) return 'Please enter a valid age'
  return undefined
}

export const validatePhoneNumber = (phone: string): string | undefined => {
  const PHONE_LENGTH = 10

  if (!phone.trim()) return 'Phone number is required'
  // Remove any spaces, dashes, or parentheses for validation
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '')
  // Check if it's exactly 10 digits
  if (!/^\d{10}$/.test(cleanPhone)) {
    return `Phone number must be exactly ${PHONE_LENGTH} digits`
  }
  return undefined
}

export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'Email is required'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return 'Please enter a valid email address'
  return undefined
}

// Legacy validators object for backward compatibility
export const validators = {
  fullName: validateFullName,
  monthlyIncome: validateMonthlyIncome,
  loanAmount: validateLoanAmount,
  loanPurpose: validateLoanPurpose,
  age: validateAge,
  phoneNumber: validatePhoneNumber,
  email: validateEmail,
}

// Format phone number for display (adds dashes)
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
  }
  return phone
}

// Format currency for display
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
