import { Locator, Page } from '@playwright/test'

export interface LoanApplicationData {
  fullName: string
  monthlyIncome: string
  loanAmount: string
  loanPurpose: string
  age: string
  phoneNumber: string
  email: string
}

export default class LoanApplicationPage {
  readonly page: Page

  // Input fields
  readonly fullNameInput: Locator
  readonly monthlyIncomeInput: Locator
  readonly loanAmountInput: Locator
  readonly loanPurposeSelect: Locator
  readonly ageInput: Locator
  readonly phoneNumberInput: Locator
  readonly emailInput: Locator

  // Submit button and messages
  readonly submitButton: Locator
  readonly successMessage: Locator

  constructor(page: Page) {
    this.page = page

    // Input fields using ID selectors
    this.fullNameInput = page.locator('#fullName')
    this.monthlyIncomeInput = page.locator('#monthlyIncome')
    this.loanAmountInput = page.locator('#loanAmount')
    this.loanPurposeSelect = page.locator('#loanPurpose')
    this.ageInput = page.locator('#age')
    this.phoneNumberInput = page.locator('#phoneNumber')
    this.emailInput = page.locator('#email')

    // Submit button and success message
    this.submitButton = page.locator('button[type="submit"]')
    this.successMessage = page.locator('.bg-green-100')
  }

  /**
   * Navigate to the loan application page
   */
  async goto(): Promise<void> {
    await this.page.goto('/')
  }

  /**
   * Fill all form fields and submit
   */
  async fillAndSubmit(data: LoanApplicationData): Promise<void> {
    await this.fullNameInput.fill(data.fullName, { timeout: 5000 })
    await this.monthlyIncomeInput.fill(data.monthlyIncome, { timeout: 5000 })
    await this.loanAmountInput.fill(data.loanAmount, { timeout: 5000 })
    await this.loanPurposeSelect.selectOption(data.loanPurpose, { timeout: 5000 })
    await this.ageInput.fill(data.age, { timeout: 5000 })
    await this.phoneNumberInput.fill(data.phoneNumber, { timeout: 5000 })
    await this.emailInput.fill(data.email, { timeout: 5000 })
    await this.submitButton.click({ timeout: 5000 })
  }

  /**
   * Check if submission was successful
   */
  async isSubmissionSuccessful(): Promise<boolean> {
    await this.successMessage.waitFor({ state: 'visible', timeout: 10000 })
    return await this.successMessage.isVisible()
  }
}
