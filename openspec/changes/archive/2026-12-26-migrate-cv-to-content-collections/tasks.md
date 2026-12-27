# Tasks

## 1. Content collections

- [x] 1.1 Create `src/content.config.ts` with the shared segment schema, section-specific Zod schemas, inferred entry types, and `cv`/`resume` content-layer glob loaders; verify the file exists and defines both collections with JSON patterns and the expected bases.
- [x] 1.2 Migrate all full CV sections into `src/content/cv/*.json`, preserving current text and array entry order; verify each JSON file parses and contains the expected `kind`, with summary using `text` and contacts using link `entries`.
- [x] 1.3 Migrate all condensed resume sections into `src/content/resume/*.json`, duplicating contacts and resume-specific text and limiting publications to title/citation; verify each JSON file parses and contains the expected `kind` and ordered entries.
- [x] 1.4 Run `pnpm check` after the content files are present; verify Astro accepts both collection configurations and validates every entry against its schema.

## 2. Page and component rewiring

- [x] 2.1 Update `src/pages/index.astro` to load both collections and render through hardcoded ordered section maps; verify contacts remain first in both views, summary remains CV-only, section order is unchanged, and entries render in array order.
- [x] 2.2 Update the entry components to use type-only imports from `src/content.config.ts` and remove every runtime or type import from `src/data/cv.ts`; verify `pnpm check` reports no collection/component type errors.
- [x] 2.3 Delete `src/data/cv.ts`; verify the file is absent and `pnpm check` succeeds without compatibility aliases or re-exports.

## 3. Integration verification

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`; verify formatting, type checking, and the production build all pass.
- [x] 3.2 Run a preview smoke test of the full CV and condensed resume tabs; verify all sections and entries appear in the specified order, contacts and summary render correctly, print output remains usable, and the hero/theme switcher is unchanged.
