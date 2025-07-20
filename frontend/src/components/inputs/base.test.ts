import { getErrorClasses } from './base'

describe('getErrorClasses', () => {
  it('returns error border class when error is provided', () => {
    expect(getErrorClasses('This is an error')).toBe('border-red-500')
  })

  it('returns normal border class when no error is provided', () => {
    expect(getErrorClasses()).toBe('border-gray-300')
  })

  it('returns normal border class when error is undefined', () => {
    expect(getErrorClasses(undefined)).toBe('border-gray-300')
  })

  it('returns error border class when error is empty string', () => {
    expect(getErrorClasses('')).toBe('border-gray-300')
  })
})
