# plugins/

Reserved for SuperClaude Framework plugin extensions for this project (e.g.
alternate HTML/Allure reporters, cross-browser grid runners, or CI
notification hooks packaged as plugins).

No plugins are defined yet. `playwright-bdd-ts` currently ships a single
hand-rolled JSON→HTML reporter (`scripts/generate-cucumber-html.js`) rather
than a pluggable reporting layer — see `PLANNING.md` for the test execution
flow. The intended extension point is packaging alternate reporters (Allure,
`multiple-cucumber-html-reporter`), a cross-browser/cross-device execution
grid, and CI notification integrations (Slack, email) as installable plugins
under this directory.
