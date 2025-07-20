// Loan Purpose options - can be moved to a config file if needed
export const LOAN_PURPOSES = ['education', 'home', 'car', 'business', 'personal'] as const

export type LoanPurpose = (typeof LOAN_PURPOSES)[number]

// Validation constants
export const VALIDATION_RULES = {
  fullName: {
    minLength: 2,
    maxLength: 255,
  },
  monthlyIncome: {
    min: 5000,
    max: 5000000,
  },
  loanAmount: {
    min: 1000,
    max: 5000000,
  },
  age: {
    min: 1,
    max: 150,
  },
  phoneNumber: {
    length: 10,
  },
} as const

export const validateFullName = (name: string): string | undefined => {
  if (!name.trim()) return 'Full name is required'
  if (name.length < VALIDATION_RULES.fullName.minLength) {
    return `Full name must be at least ${VALIDATION_RULES.fullName.minLength} characters`
  }
  if (name.length > VALIDATION_RULES.fullName.maxLength) {
    return `Full name must be less than ${VALIDATION_RULES.fullName.maxLength} characters`
  }
  return undefined
}

export const validateMonthlyIncome = (income: number): string | undefined => {
  if (!income || income <= 0) return 'Monthly income is required'
  if (income < VALIDATION_RULES.monthlyIncome.min) {
    return `Monthly income must be at least ${VALIDATION_RULES.monthlyIncome.min.toLocaleString()}`
  }
  if (income > VALIDATION_RULES.monthlyIncome.max) {
    return `Monthly income must be less than or equal to ${VALIDATION_RULES.monthlyIncome.max.toLocaleString()}`
  }
  return undefined
}

export const validateLoanAmount = (amount: number): string | undefined => {
  if (!amount || amount <= 0) return 'Loan amount is required'
  if (amount < VALIDATION_RULES.loanAmount.min) {
    return `Loan amount must be at least ${VALIDATION_RULES.loanAmount.min.toLocaleString()}`
  }
  if (amount > VALIDATION_RULES.loanAmount.max) {
    return `Loan amount must be less than or equal to ${VALIDATION_RULES.loanAmount.max.toLocaleString()}`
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
  if (!age || age <= 0) return 'Age is required and must be greater than 0'
  if (age > VALIDATION_RULES.age.max) return 'Please enter a valid age'
  return undefined
}

export const validatePhoneNumber = (phone: string): string | undefined => {
  if (!phone.trim()) return 'Phone number is required'
  // Remove any spaces, dashes, or parentheses for validation
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '')
  // Check if it's exactly 10 digits
  if (!/^\d{10}$/.test(cleanPhone)) {
    return `Phone number must be exactly ${VALIDATION_RULES.phoneNumber.length} digits`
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
