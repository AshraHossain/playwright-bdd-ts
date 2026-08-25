# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install

# Install Playwright browsers (required before first test run)
npx playwright install --with-deps

# Lint
npm run lint

# Typecheck (no emit)
npm run typecheck

# Build TypeScript → dist/
npm run build

# Run the full BDD suite
npm test

# Run in parallel (4 workers)
npm run test:parallel

# Run headed (visible browser)
npm run test:headed

# Run only @smoke / @regression tagged scenarios
npm run test:smoke
npm run test:regression

# Convert reports/cucumber-report.json → reports/cucumber-report.html
npm run report:html
```

No unit test framework is configured yet. `npm test` (the Cucumber BDD
suite) is the current automated check — a clean run is the smoke test.

## Architecture

`playwright-bdd-ts` is a reference Playwright + Cucumber (BDD) automation
framework in TypeScript, built around the Page Object Model (POM): Gherkin
feature files describe behavior, step definitions bind those steps to
Playwright actions via page objects.

### Test execution flow

```
features/*.feature (Gherkin, tagged @smoke/@regression)
        ↓  parsed by cucumber-js (cucumber.js config)
src/steps/*.steps.ts  ──uses──▶  src/pages/*.ts (POM)
        ↓                              ↓
src/support/world.ts (CustomWorld)     Playwright Page API
        ↓
src/support/config.ts (BASE_URL, BROWSER, HEADLESS from .env)
        ↓
reports/cucumber-report.json  ──▶  scripts/generate-cucumber-html.js
                                          ↓
                                  reports/cucumber-report.html
```

### Module responsibilities

| Module | Path | Purpose |
|---|---|---|
| Feature files | `features/*.feature` | Gherkin scenarios tagged `@smoke`/`@regression`. |
| Step definitions | `src/steps/*.steps.ts` | Binds `Given`/`When`/`Then` to page-object calls. |
| Page objects | `src/pages/*.ts` | POM layer — locators and actions per page. |
| World / hooks | `src/support/world.ts` | `CustomWorld` owns Playwright `Browser`/`BrowserContext`/`Page` per scenario; `Before` launches the browser, `After` attaches a failure screenshot and tears down. |
| Config | `src/support/config.ts` | Loads `.env` via `dotenv`; exposes `baseUrl`, `browser`, `headless`. |
| Report generator | `scripts/generate-cucumber-html.js` | JSON → self-contained HTML report, no external deps. |

### Key design constraints

- **Page Object Model is mandatory** — step definitions must not contain
  Playwright locators directly; all element interaction goes through a
  `src/pages/*.ts` class.
- **Config is env-driven, not hardcoded** — `BASE_URL`, `BROWSER`,
  `HEADLESS` come from `.env` (see `.env.example`); `config.ts` supplies
  defaults (Bing, `chromium`, headless `true`).
- **`ts-node/register` at test time, `tsc` at build time** — `npm test`
  does not require a prior `npm run build`.
- **Parallel-safe by construction** — each scenario's `CustomWorld` owns an
  isolated `BrowserContext`; `cucumber.js` defaults to `parallel: 2`.

## Framework conventions

This project follows the SuperClaude Framework structure adopted across the
portfolio:

- **`PLANNING.md`** is the source-of-truth architecture doc — keep it in
  sync with the Architecture section of this file when either changes.
- **`TASK.md`** holds the priority-ordered task list; check it before
  picking up new work.
- **`plugins/`** is the reserved extension point for alternate reporters
  (Allure, `multiple-cucumber-html-reporter`), cross-browser grids, and CI
  notification integrations — see `plugins/README.md`.
- **`CONTRIBUTING.md`** documents the development setup (`npm install`,
  `npx playwright install --with-deps`, `npm test`) for contributors.
