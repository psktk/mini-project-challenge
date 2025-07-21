import { expect, test } from '@playwright/test'
import { validLoanApplicationData } from '../fixtures/loanData'
import LoanApplicationPage from '../src/pages/LoanApplicationPage'

test.describe('Loan Application', () => {
  test('should successfully submit a valid loan application', async ({ page }) => {
    const loanAppPage = new LoanApplicationPage(page)
    await loanAppPage.goto()
    await loanAppPage.fillAndSubmit(validLoanApplicationData)

    expect(await loanAppPage.isSubmissionSuccessful()).toBe(true)
  })
})
