# Tasks

## 1. Hero scroll prompt

- [x] 1.1 Add the non-interactive “Scroll for CV” prompt with page-scoped styles in `src/pages/index.astro` and verify visually that it appears without a link or focusable control while the Science and Photography buttons remain unchanged
- [x] 1.2 Add subtle prompt motion with a reduced-motion override and verify visually at both standard and reduced-motion preferences
- [x] 1.3 Add root-level smooth scrolling in `src/styles/global.css` with a reduced-motion override and verify native scrolling behavior at both preferences

## 2. Integration verification

- [x] 2.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`, verifying that all three commands pass
- [x] 2.2 Smoke-test the production preview at desktop and narrow viewport sizes and in print preview, verifying prompt placement, unchanged CV content, and exclusion of the hero and prompt from printed output
