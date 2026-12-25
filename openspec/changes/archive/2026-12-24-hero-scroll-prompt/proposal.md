# Proposal

## Why

The hero fills the first viewport and the CV begins below it without a visual cue, so visitors may not discover the additional content. A subtle scroll prompt and smooth scrolling improve discoverability without changing the existing hero controls or CV content.

## What Changes

- Add a non-interactive “Scroll for CV” prompt with a chevron at the bottom edge of the existing hero.
- Add a subtle prompt animation and smooth page scrolling when the visitor has not requested reduced motion.
- Preserve the existing hero, Science and Photography buttons, CV views, and print exclusion behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cv-content` — add requirements for CV discovery guidance below the existing hero.

## Impact

- `src/pages/index.astro` — prompt markup and page-scoped hero/CV styles.
- `src/styles/global.css` — root-level smooth scrolling only.
- No new dependencies, APIs, or content-schema changes. Printing remains governed by `cv-printing`.
