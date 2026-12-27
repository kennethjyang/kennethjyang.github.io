# Proposal

## Why

The full CV and condensed resume are currently hardcoded in `src/data/cv.ts` and `src/pages/index.astro`, with section-specific types scattered across the data module and components. Astro content collections with explicit Zod schemas will make section content easier to edit and validate while preserving both representations.

## What Changes

- Replace `src/data/cv.ts` with `cv` and `resume` data collections backed by per-section JSON files and schemas defined in `src/content.config.ts`.
- Preserve entry order from each section file's `entries` array; use a hardcoded section-order map in `src/pages/index.astro` to select each section's heading, collection, kind, and rendering component.
- Keep contacts in both views, with summary limited to the full CV. Permit duplicated text between collections rather than deriving resume content from CV entries.
- **BREAKING**: Remove `src/data/cv.ts` and update entry components to consume collection data types instead of its exported interfaces.
- Leave the hero, theme switcher, tabs, and printing behavior unchanged; no navbar or search work is included.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cv-content`: Update the purpose and replace the unified single-source and derived-resume requirements with independent `cv` and `resume` collection requirements. Retain the existing section content, ordering, view-selection, display, scroll-guidance, and printing behavior.

## Impact

Affected files are `src/content.config.ts` (new), `src/content/cv/`, `src/content/resume/`, `src/pages/index.astro`, `src/components/*.astro`, and `src/data/cv.ts` (removed). The existing Astro 7 installation already provides content-collection loaders and Zod schemas; no new dependency is required.
