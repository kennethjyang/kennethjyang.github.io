# Proposal

## Why

The portfolio currently shows only a hero, while the full CV and condensed one-page resume exist as separate Typst documents with different content and ordering. A single structured content source is needed so visitors can switch between both views and print a clean A4 version without maintaining duplicate documents.

## What Changes

- Add a CV presentation below the existing hero without changing the Science or Photography buttons, using daisyUI tabs to switch between the full CV and the one-page resume.
- Use the site's default daisyUI theme and typography for the on-screen CV, with display-specific spacing and structures, and a separate compact, strict print layout instead of porting Typst colors or fonts.
- Add a typed TypeScript content model as the shared source for both views, including resume-specific details that are not present in the full CV.
- Add one download button that prints the currently selected view; browser print output is constrained to A4 and excludes the hero, tab controls, and download controls.
- Keep the site static and dependency-free for PDF generation: no server, client-side PDF library, print-only routes, or Typst build step.

## Capabilities

### New Capabilities

- `cv-content` — typed CV content and selection of the full or condensed representation for display.
- `cv-printing` — printing the active view as a clean A4 document.

### Modified Capabilities

None.

## Impact

- `src/pages/index.astro` gains the tabbed CV interface and print behavior.
- New typed content under `src/data/`, reusable CV components, and print styles.
- No new runtime dependencies, server endpoints, routes, or external Typst processing.
- The existing Typst sources in `~/Downloads/CV/` remain external reference material and are not modified by this change.
