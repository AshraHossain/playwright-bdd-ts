# Contributing to playwright-bdd-ts

`playwright-bdd-ts` follows the SuperClaude Framework project structure used
across this portfolio. Before making changes, read
[`PLANNING.md`](PLANNING.md) for the architecture (test execution flow,
module responsibilities, and key design constraints) and
[`TASK.md`](TASK.md) for the current priority list.

## Development Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps

# Lint
npm run lint

# Typecheck
npm run typecheck

# Build TypeScript → dist/
npm run build

# Run the BDD suite
npm test

# Run in parallel (4 workers)
npm run test:parallel

# Run only @smoke / @regression tagged scenarios
npm run test:smoke
npm run test:regression

# Generate an HTML report from the last run
npm run report:html
```

No unit test framework is configured yet — `npm test` (the Cucumber BDD
suite) is the current automated check. Treat a clean `npm run lint`, `npm
run typecheck`, and `npm test` as the minimum bar before opening a PR.

## Configuration

Copy `.env.example` to `.env` to override defaults:

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | `https://www.bing.com` | Target URL for `SearchPage.gotoHome()` |
| `BROWSER` | `chromium` | `chromium` \| `firefox` \| `webkit` |
| `HEADLESS` | `true` | Pass `--world-parameters '{"headless":false}'` to override per-run |

## Project Structure

| Path | Purpose |
|---|---|
| `features/*.feature` | Gherkin scenarios |
| `src/steps/*.steps.ts` | Step definitions |
| `src/pages/*.ts` | Page Object Model classes |
| `src/support/world.ts` | `CustomWorld`, `Before`/`After` hooks |
| `src/support/config.ts` | Env-driven config |
| `scripts/generate-cucumber-html.js` | JSON → HTML report converter |
| `plugins/` | Reserved extension point — see [`plugins/README.md`](plugins/README.md) |

See [`PLANNING.md`](PLANNING.md) for the authoritative architecture
reference — keep it (and `CLAUDE.md`) in sync with any structural change.

## Conventions

- **Page Object Model is mandatory** — step definitions call page-object
  methods; they must not contain raw Playwright locators.
- New features live under `features/`, tagged `@smoke` and/or
  `@regression` so they're selectable via `npm run test:smoke` /
  `npm run test:regression`.
- Config values are env-driven (`config.ts` + `.env`), never hardcoded in
  page objects or steps.
- Commit messages follow Conventional Commits, scoped to the project:
  `type(playwright-bdd-ts): description` (e.g.
  `feat(playwright-bdd-ts): add login feature and page object`).

## License

Proprietary — see [LICENSE](LICENSE). Contributions are accepted under the
same terms as the rest of the repository.
