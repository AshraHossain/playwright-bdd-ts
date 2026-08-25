# TASK.md — playwright-bdd-ts

Priority task list. See `PLANNING.md` for architecture context.

## High priority

- [ ] **Fix `npm run lint`** — ESLint 9.39.4 is installed but there is no
  `eslint.config.js` (flat config, required since ESLint v9); `npm run
  lint` currently fails immediately with "ESLint couldn't find an
  eslint.config.(js|mjs|cjs) file." `npm run build`/`typecheck` are
  unaffected and pass cleanly.
- [ ] **Expand feature coverage** — only one feature file
  (`features/search.feature`, a single `@smoke @regression` scenario)
  exists today. Add more page objects and scenarios to exercise the
  framework beyond the Bing search smoke test.
- [ ] **Add a unit/component test layer** — the suite currently has only
  the Cucumber BDD layer (`npm test`); there is no unit test framework for
  page-object or utility logic in isolation.

## Medium priority

- [ ] **Replace the hand-rolled HTML reporter** —
  `scripts/generate-cucumber-html.js` is a minimal custom reporter; consider
  `multiple-cucumber-html-reporter` or Allure for richer output (trends,
  embedded screenshots inline rather than as raw attachments).
- [ ] **Cross-browser CI matrix** — `config.browser` supports
  chromium/firefox/webkit, but `.github/workflows/ci.yml` should be checked
  to confirm it runs (or matrix-runs) more than the default browser.
- [ ] **Retry/flake policy** — no retry configuration is set for CI runs of
  the Cucumber suite.

## Low priority / infra

- [x] Playwright + `@cucumber/cucumber` BDD suite in TypeScript with POM.
- [x] `CustomWorld` hooks: per-scenario browser/context isolation,
  failure screenshot attachment.
- [x] Env-driven config (`BASE_URL`, `BROWSER`, `HEADLESS`) via `dotenv`.
- [x] GitHub Actions CI (`.github/workflows/ci.yml`) — lint, typecheck, test.
- [x] `npm run report:html` — JSON → HTML report conversion.
- [ ] `tests/` directory exists but is currently empty — either populate it
  (e.g. with unit tests) or remove it.
