import { formatCurrency } from './format'

describe('formatCurrency', () => {
  it('formats positive amounts correctly in Thai Baht', () => {
    expect(formatCurrency(1000)).toBe('฿1,000')
    expect(formatCurrency(50000)).toBe('฿50,000')
    expect(formatCurrency(1000000)).toBe('฿1,000,000')
  })

  it('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('฿0')
  })

  it('formats negative amounts correctly', () => {
    expect(formatCurrency(-1000)).toBe('-฿1,000')
    expect(formatCurrency(-50000)).toBe('-฿50,000')
  })

  it('formats large amounts correctly', () => {
    expect(formatCurrency(5000000)).toBe('฿5,000,000')
    expect(formatCurrency(10000000)).toBe('฿10,000,000')
  })
})
