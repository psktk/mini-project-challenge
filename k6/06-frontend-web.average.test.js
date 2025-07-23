/**
 * Frontend User Journey Load Test
 * Simulates realistic user interactions with the loan application form
 */
import { uuidv4 } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js'
import { check, fail, sleep } from 'k6'
import { browser } from 'k6/browser'

// Load test configuration
export const options = {
  scenarios: {
    ui: {
      executor: 'constant-vus',
      // 12 VUs is near the upper limit for most local/dev machines.
      // If you want to push further, try 14–16 VUs, but monitor for browser crashes.
      // If you want stability, keep at 10–12 VUs.
      vus: 10,
      duration: '5m',
      options: {
        browser: {
          type: 'chromium',
        },
      },
    },
  },
  thresholds: {
    browser_http_req_duration: ['p(95)<500', 'p(99)<1000'],
    browser_http_req_failed: ['rate<0.01'], // Less than 1% failure rate
  },
}

// Configuration
const FRONTEND_URL = __ENV.FRONTEND_URL || 'http://localhost:30080'

export default async function () {
  const suiteId = uuidv4()
  const testCases = [
    // Eligible case
    {
      payload: {
        fullName: `${suiteId}-Eligible User`,
        monthlyIncome: 50000, // Sufficient income
        loanAmount: 240000, // 2 * 50000 * 12 = 1200000
        loanPurpose: 'education',
        age: 30, // Within age range
        phoneNumber: '0851234567',
        email: 'demo@example.com',
      },
      expected: {
        eligible: true,
        reason: 'Eligible under base rules',
      },
    },
    // Insufficient income case
    {
      payload: {
        fullName: `${suiteId}-Low Income User`,
        monthlyIncome: 9999, // Insufficient income
        loanAmount: 200001, // Monthly income < 2 * (120000/12) and loan amount <= 10 * monthlyIncome
        loanPurpose: 'education',
        age: 30, // Within age range
        phoneNumber: '0851234567',
        email: 'demo@example.com',
      },
      expected: {
        eligible: false,
        reason: 'Monthly income is insufficient',
      },
    },
    // Age out of range cases
    {
      payload: {
        fullName: `${suiteId}-Too Young User`,
        monthlyIncome: 50000, // Sufficient income
        loanAmount: 240000, // Monthly income >= 2 * (240000/12)
        loanPurpose: 'education',
        age: 19, // Age < 20
        phoneNumber: '0851234567',
        email: 'demo@example.com',
      },
      expected: {
        eligible: false,
        reason: 'Age not in range (must be between 20-60)',
      },
    },
    {
      payload: {
        fullName: `${suiteId}-Too Old User`,
        monthlyIncome: 50000, // Sufficient income
        loanAmount: 240000, // Monthly income >= 2 * (240000/12)
        loanPurpose: 'education',
        age: 61, // Age > 60
        phoneNumber: '0851234567',
        email: 'demo@example.com',
      },
      expected: {
        eligible: false,
        reason: 'Age not in range (must be between 20-60)',
      },
    },
    // Excessive loan amount case
    {
      payload: {
        fullName: `${suiteId}-High Risk User`,
        monthlyIncome: 500000,
        loanAmount: 1000000,
        loanPurpose: 'business',
        age: 30,
        phoneNumber: '0851234567',
        email: 'demo@example.com',
      },
      expected: {
        eligible: false,
        reason: 'Business loans not supported',
      },
    },
  ]

  const page = await browser.newPage()

  try {
    const loanAppPage = new LoanApplicationPage(page)

    for (const tc of testCases) {
      await loanAppPage.goto()
      await loanAppPage.fillAndSubmit(tc.payload)

      check(await loanAppPage.getVerificationMessage(), {
        'verification message is present': (msg) => !!msg,
      })
    }
  } catch (error) {
    fail(`Browser iteration failed: ${error.message}`)
  } finally {
    if (page) {
      await page.close()
    }
  }

  sleep(1)
}

class LoanApplicationPage {
  constructor(page) {
    this.page = page

    // Input fields using ID selectors
    this.fullNameInput = page.locator('#fullName')
    this.monthlyIncomeInput = page.locator('#monthlyIncome')
    this.loanAmountInput = page.locator('#loanAmount')
    this.loanPurposeSelect = page.locator('#loanPurpose')
    this.ageInput = page.locator('#age')
    this.phoneNumberInput = page.locator('#phoneNumber')
    this.emailInput = page.locator('#email')

    // Submit button and result message
    this.submitButton = page.locator('button[type="submit"]')
    this.result = page.locator('//h3[contains(@class,"font-medium")]/..')
  }

  /**
   * Navigate to the loan application page
   */
  async goto() {
    await this.page.goto(FRONTEND_URL + '/')
  }

  /**
   * Fill all form fields and submit
   */
  async fillAndSubmit(data) {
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
   * Get the verification/success message after submission
   */
  async getVerificationMessage() {
    await this.result.waitFor({ state: 'visible', timeout: 5000 })
    return await this.result.textContent()
  }
}
