# E2E Tests

This directory contains end-to-end tests for the loan application system using Playwright.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in UI mode (interactive)

```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)

```bash
npm run test:headed
```

### Debug tests

```bash
npm run test:debug
```

### View test report

```bash
npm run test:report
```

## Project Structure

```
e2e/
├── tests/              # Test files
├── src/                # Utilities and page objects
│   └── pages/          # Page Object Models
├── fixtures/           # Test data and fixtures
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── .eslintrc.js        # ESLint configuration
├── .prettierrc         # Prettier configuration
└── README.md           # This file
```

## Writing Tests

### Test Structure

- Place test files in the `tests/` directory
- Use `.spec.ts` extension for test files
- Group related tests using `test.describe()`

### Page Object Models

- Use page objects for reusable page interactions
- Place page objects in `src/pages/`
- Import and use in tests for better maintainability

### Test Data

- Store test data in `fixtures/`
- Use TypeScript for type safety
- Separate valid, invalid, and edge case data

## Configuration

### Playwright Config

The `playwright.config.ts` file contains:

- Browser configurations (Chrome, Firefox, Safari)
- Test timeouts and retries
- Reporter settings
- Base URL configuration
- Web server startup (automatically starts frontend)

### TypeScript Config

Type checking and IDE support with:

- Strict type checking enabled
- Path aliases for imports
- Playwright types included

### Code Quality

- ESLint with TypeScript and Playwright rules
- Prettier for code formatting
- Pre-commit hooks (if configured)

## CI/CD

The `.github/workflows/e2e.yml` file provides:

- Automated test execution on push/PR
- Cross-browser testing
- Artifact uploads for reports
- Integration with frontend and backend

## Best Practices

1. **Use Page Objects**: Encapsulate page interactions
2. **Test Data**: Use fixtures for consistent test data
3. **Assertions**: Use Playwright's built-in assertions
4. **Waiting**: Use proper waiting strategies (waitForLoadState, etc.)
5. **Cleanup**: Tests should be independent and clean up after themselves
6. **Naming**: Use descriptive test and describe block names

## Troubleshooting

### Common Issues

1. **Browser installation**: Run `npx playwright install`
2. **Dependencies**: Ensure both frontend and backend are running
3. **Timeouts**: Increase timeout values in config if needed
4. **Selectors**: Use stable selectors (data-testid) when possible

### Debug Mode

Use `npm run test:debug` to:

- Step through tests
- Inspect page state
- Modify selectors on the fly
- View console output
