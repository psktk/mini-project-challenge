import { validateFullName, VALIDATION_RULES } from './validation'

describe('validateFullName', () => {
  it('returns undefined for valid names', () => {
    expect(validateFullName('John Doe')).toBeUndefined()
    expect(validateFullName('AB')).toBeUndefined() // minimum length
    expect(validateFullName('A'.repeat(255))).toBeUndefined() // maximum length
  })

  it('returns error for empty input', () => {
    expect(validateFullName('')).toBe('Full name is required')
  })

  it('returns error for names that are too short', () => {
    expect(validateFullName('A')).toBe(`Full name must be at least ${VALIDATION_RULES.fullName.minLength} characters`)
  })

  it('returns error for names that are too long', () => {
    expect(validateFullName('A'.repeat(256))).toBe(
      `Full name must be less than ${VALIDATION_RULES.fullName.maxLength} characters`
    )
  })
})
