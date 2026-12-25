# Tasks

## 1. Typed CV content

- [x] 1.1 Create `src/data/cv.ts` with shared types and transcribe the full CV reference content; verify every reference section, entry, and external link is represented and `pnpm check` passes.
- [x] 1.2 Add the condensed resume selections and explicit resume-only overrides to `src/data/cv.ts`; verify its sections, work bullets, advisers, and technology tags match `Resume.typ` and `pnpm check` passes.

## 2. Tabbed page and print behavior

- [x] 2.1 Build reusable CV section and entry components and prerender both representations below the existing hero in `src/pages/index.astro` without changing the Science or Photography buttons; verify both trees contain the expected content, the existing hero and buttons remain unchanged, and `pnpm check` passes.
- [x] 2.2 Add the daisyUI radio-input tabs and view visibility rules; verify in the browser that selecting either tab replaces the visible content without navigation or reload and `pnpm check` passes.
- [x] 2.3 Add the single TypeScript download-button handler; verify in the browser that activating it opens browser printing for the currently selected view only.
- [x] 2.4 Add A4 print styles and condensed resume print layout; verify the print preview hides the hero, tab controls, and download controls, excludes the inactive view, uses A4, and fits the complete default resume on one page without clipping.
- [x] 2.5 Add display and print styling rules; verify in the browser that the on-screen CV uses the default daisyUI theme typography and colors, and the print preview uses a compact strict structure without display-only padding or decorative structures.

## 3. Integration verification

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`; verify all pass and the generated static output contains the tabbed CV page.
- [x] 3.2 Smoke-test the production preview in a browser; verify both tab views and the single-button print flow, including A4 output and one-page resume printing.
