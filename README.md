# Playwright BDD TS

Reference Playwright + Cucumber/BDD automation framework in TypeScript with POM, parallel execution, and GitHub Actions CI.

## Stack
- Playwright
- Cucumber (BDD)
- TypeScript
- Page Object Model (POM)

## Quick Start
1. Install dependencies
   - `npm install`
2. Install Playwright browsers
   - `npx playwright install --with-deps`
3. Run BDD tests
   - `npm test`
4. Run tests in parallel
   - `npm run test:parallel`

## Project Structure
- `features/` Gherkin features
- `src/steps/` step definitions
- `src/pages/` page objects
- `src/support/` hooks and world
- `.github/workflows/` CI pipeline

## CI
GitHub Actions workflow runs lint, typecheck, and BDD tests on push/PR.
