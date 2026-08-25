# Playwright BDD TS

Reference Playwright + Cucumber/BDD automation framework in TypeScript with POM, parallel execution, and GitHub Actions CI.

## Stack
- Playwright
- Cucumber (BDD)
- TypeScript
- Page Object Model (POM)

## Framework

`playwright-bdd-ts` follows the SuperClaude Framework project structure:

- [`PLANNING.md`](PLANNING.md) — architecture, module responsibilities, and design constraints (source of truth, kept in sync with `CLAUDE.md`)
- [`TASK.md`](TASK.md) — priority-ordered task list
- [`plugins/`](plugins/README.md) — reserved extension point for alternate reporters, cross-browser grids, and CI notification integrations
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — development setup and contribution workflow

## Getting Started

```bash
npm install
npx playwright install --with-deps
npm test
```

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
- `plugins/` reserved extension point (see [`plugins/README.md`](plugins/README.md))

## CI
GitHub Actions workflow runs lint, typecheck, and BDD tests on push/PR.

## Architecture

See [`PLANNING.md`](PLANNING.md) for the full architecture writeup (module
responsibilities, test execution flow, key design constraints) and
[`CLAUDE.md`](CLAUDE.md) for the same content oriented at Claude Code
sessions.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for development setup and workflow.

## License

Proprietary. See [LICENSE](LICENSE). All rights reserved.
