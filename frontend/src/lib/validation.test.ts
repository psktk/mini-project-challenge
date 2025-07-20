import { validateFullName, validateMonthlyIncome } from './validation'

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
