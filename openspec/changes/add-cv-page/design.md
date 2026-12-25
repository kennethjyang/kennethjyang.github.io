# Design

## Context

`src/pages/index.astro` currently contains only the hero. Astro prerenders this static site, so there is no runtime server rendering. Tailwind CSS 4 and daisyUI 5 are already configured. The reference CV and resume live in external Typst files with different section ordering and resume-only details.

## Goals / Non-Goals

**Goals:**

- Keep both representations synchronized through shared typed content.
- Make tab switching work without a framework runtime or page reload.
- Make browser printing deterministic and limited to the selected representation.

**Non-Goals:**

- Adding routes, server endpoints, client-side PDF libraries, or a Typst generation pipeline.
- Changing the existing hero, its Science or Photography buttons, or substantive CV content.
- Porting Typst colors, fonts, or visual styling.

## Decisions

### Typed content source

Use `src/data/cv.ts` with exported TypeScript types and shared records. Matching records are reused by both views; condensed representations use explicit resume selections and overrides for bullets, tags, grouping, and citations. Resume-only achievements are represented explicitly rather than inferred.

Separate `cv.ts` and `resume.ts` models were rejected because matching publications and education would be duplicated. Generating Typst from the model was rejected because it adds a build dependency and another rendering path.

### Build-time rendering and tabs

Prerender both view trees below the existing hero into `index.astro` without changing its Science or Photography buttons, and use a daisyUI radio-input tab list. The checked radio controls which `tab-content` panel is visible; no JavaScript is needed for switching. Reusable section and entry components render the same source into both views.

Client-side rendering and separate print routes were rejected as unnecessary for a static page. daisyUI tabs, timeline, cards, and badges provide the interface without introducing another component system. Long lists remain fully rendered rather than hidden inside collapses, so printing cannot omit entries.

### Display and print styling

Use the active daisyUI theme and its default typography and colors for the on-screen CV. Display may use generous spacing and cards, timeline, or badge structures.

In `@media print`, override display spacing and decorative structures with a compact, strict A4 layout. Typst colors, fonts, and visual design are not ported.

Porting Typst visual styling was rejected because it would conflict with the site's theme and make the compact resume harder to fit. Display and print intentionally present the same content differently.

### TypeScript print behavior

A bundled Astro `<script>` block provides TypeScript for the single download button's print handler. The handler calls `window.print()`; the already-checked radio is the source of the selected view, so the handler does not need a second state model.

Print CSS declares `@page { size: A4; }`, explicit margins, and print-specific typography and page breaks. Rules keyed to the checked radio show only its adjacent panel and hide unchecked panels. The hero, tab bar, and download controls are hidden in print.

HTML-to-image PDF libraries were rejected because they rasterize text and lose reliable links. Separate print pages were rejected because the same page and checked state can produce the required output directly.

## Risks / Trade-offs

- [Two prerendered view trees increase page HTML] → Share components and data to avoid duplicated markup in source while accepting the larger delivered page.
- [Browser print CSS differs across browsers] → Verify the actual print preview and keep print rules scoped to the tab state.
- [The condensed resume may exceed one A4 page] → Tune print typography and content density, then verify the complete default resume in print preview; do not clip overflowing content.
- [Typst transcription may introduce drift or retain source typos] → Transcribe deliberately from both reference sources and review apparent source errors without silently changing substantive content.
- [Browser link behavior in printed PDFs varies] → Preserve real anchors in the content and verify the resulting print output rather than promising clickable PDFs in every browser.
- [Display styles leaking into print may break the compact one-page resume] → Add explicit print overrides and verify both modes in browser print preview.

## Migration Plan

This is an additive page and content change. Keep the existing hero, add the typed content and reusable components, then add the tabs and print behavior. Deployment continues through the existing static-site pipeline. Rollback is limited to reverting the page, content, component, and style changes; no data migration is required.
