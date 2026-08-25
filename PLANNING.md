# PLANNING.md — playwright-bdd-ts

## What this is

`playwright-bdd-ts` is a reference Playwright + Cucumber (BDD) test
automation framework in TypeScript, built around the Page Object Model
(POM). It demonstrates a Gherkin-driven acceptance-test workflow — feature
files describe behavior in plain language, step definitions bind those
steps to Playwright actions via page objects — with parallel execution and
a GitHub Actions CI pipeline.

## Architecture

```
features/*.feature (Gherkin)
        │  parsed by @cucumber/cucumber
        ▼
src/steps/*.steps.ts  ──uses──▶  src/pages/*.ts (Page Object Model)
        │                              │
        │                              ▼
        │                        Playwright Page API
        ▼
src/support/world.ts (CustomWorld, Before/After hooks)
        │
        ▼
src/support/config.ts (env-driven config: BASE_URL, BROWSER, HEADLESS)
        │
        ▼
reports/cucumber-report.json  ──▶  scripts/generate-cucumber-html.js
                                          │
                                          ▼
                                  reports/cucumber-report.html
```

### Module responsibilities

| Module | Path | Purpose |
|---|---|---|
| Feature files | `features/*.feature` | Gherkin scenarios tagged `@smoke`/`@regression`, run by `cucumber-js`. |
| Step definitions | `src/steps/*.steps.ts` | Binds `Given`/`When`/`Then` steps to page-object calls (e.g. `search.steps.ts` drives `SearchPage`). |
| Page objects | `src/pages/*.ts` | POM layer — encapsulates locators and actions per page (e.g. `SearchPage.gotoHome`, `.search`, `.assertResultsContain`). |
| World / hooks | `src/support/world.ts` | `CustomWorld` (extends Cucumber's `World`) owns the Playwright `Browser`/`BrowserContext`/`Page` per scenario. `Before` launches the configured browser; `After` attaches a full-page screenshot on failure, then tears down context/browser. |
| Config | `src/support/config.ts` | Loads `.env` via `dotenv` and exposes `baseUrl`, `browser`, `headless` — defaults to Bing (`https://www.bing.com`), `chromium`, headless `true`. |
| Report generator | `scripts/generate-cucumber-html.js` | Reads `reports/cucumber-report.json` and renders a self-contained `reports/cucumber-report.html` summary table (no external deps). |
| CI | `.github/workflows/ci.yml` | Runs lint, typecheck, and the BDD suite on push/PR. |

### Test execution flow

1. `cucumber.js` config points `cucumber-js` at `features/**/*.feature`,
   requiring `src/support/**/*.ts` and `src/steps/**/*.ts` via
   `ts-node/register` (no separate compile step for running tests).
2. Each scenario gets a fresh `CustomWorld` instance; `Before` launches a
   browser (`chromium`/`firefox`/`webkit` per `config.browser`) and opens a
   new context + page.
3. Steps run against the page object layer, not raw Playwright calls
   directly in step definitions.
4. `After` captures a screenshot attachment on failure and closes the
   context/browser — no leaked browser processes between scenarios.
5. Results are written as `reports/cucumber-report.json`; `npm run
   report:html` turns that into a human-readable HTML table.

## Key design constraints

- **Page Object Model is mandatory** — step definitions must not contain
  Playwright locators directly; all element interaction goes through a
  `src/pages/*.ts` class.
- **Config is env-driven, not hardcoded** — `BASE_URL`, `BROWSER`,
  `HEADLESS` come from `.env` (see `.env.example`); `config.ts` supplies
  sane defaults so the suite runs out of the box.
- **`ts-node/register` at test time, `tsc` at build time** — `npm test` does
  not require a prior `npm run build`; `npm run build`/`typecheck` exist for
  CI type-safety gating and producing `dist/` if needed.
- **Parallel-safe by construction** — `cucumber.js` sets `parallel: 2` by
  default (`npm run test:parallel` bumps to 4); each scenario's `CustomWorld`
  owns an isolated `BrowserContext`, so scenarios don't share cookies/state.
- **No test framework beyond Cucumber** — there is no unit-test layer; the
  Gherkin/Cucumber suite (`npm test`) is the only automated check, alongside
  `lint`/`typecheck`.

## Next steps (not yet done)

- Add more page objects/features beyond the single `search.feature` smoke
  scenario — see `TASK.md`.
- Replace the hand-rolled `generate-cucumber-html.js` reporter with a
  maintained HTML reporter (e.g. `multiple-cucumber-html-reporter`) or wire
  in Allure, if richer reporting is needed.
- Add a retry/flake-mitigation policy for CI runs.
- No unit test framework configured — `npm test` (the Cucumber suite) is
  the current smoke/regression check.
