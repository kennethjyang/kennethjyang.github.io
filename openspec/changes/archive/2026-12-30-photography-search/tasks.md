# Tasks

## 1. Dependency and card metadata

- [x] 1.1 Add `fuzzysort` with pnpm and verify `package.json` and `pnpm-lock.yaml` contain it and `pnpm check` passes.
- [x] 1.2 Add the gallery name to each photoshoot card's data attributes and verify `pnpm build` succeeds and generated photography cards include the name attribute.

## 2. Shared filtering and search controls

- [x] 2.1 Build the reusable fuzzysort snapshot and unlimited fuzzy-match lookup in the photography page script; verify `pnpm check` passes and a preview query shows all matching names without a result cap.
- [x] 2.2 Combine the active category and query in one visibility pass for input, category-button, and browser-history events; verify `pnpm check` passes and preview smoke shows AND filtering and category-only results after clearing.
- [x] 2.3 Synchronize desktop and mobile inputs and add clear buttons that appear only with text; verify preview smoke confirms typing updates automatically, both inputs stay synchronized, manual clearing stops search, and clear-button activation restores category-allowed cards.
- [x] 2.4 Keep search text out of the URL while preserving category parameter updates; verify preview smoke confirms typing adds no search parameter and category changes still update `category`.

## 3. Integration verification

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`, then smoke-test the preview at desktop and mobile widths for fuzzy matching, AND category filtering, no matches, synchronized inputs, both clearing methods, and unchanged search URL state.
