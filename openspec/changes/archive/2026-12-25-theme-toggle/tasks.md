# Tasks

## 1. Theme toggle behavior

- [x] 1.1 Add the subtle sun-and-moon toggle with page-scoped styles and an accessible action label in `src/pages/index.astro`, verifying its top-right placement, keyboard focus, and unchanged hero controls at desktop and narrow viewport sizes
- [x] 1.2 Apply the system light or dark theme before initial paint and track system preference changes before a manual choice, verifying both system themes and a live system-preference change in a browser
- [x] 1.3 Implement the session-only manual toggle without persistent storage, verifying that clicking switches themes, later system changes do not override it, and reloading returns to the system theme

## 2. Integration verification

- [x] 2.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`, verifying that all three commands pass
- [x] 2.2 Smoke-test the production preview in both system themes and in print preview, verifying toggle usability, unchanged CV content, and exclusion of the hero and toggle from printed output
