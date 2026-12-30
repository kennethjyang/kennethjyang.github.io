# Design

## Context

`mediaCaption()` in `src/lib/photoshoots.ts` currently returns one escaped, dot-separated string. `src/pages/photography/[slug].astro` serializes that string into each lightGallery trigger's `data-sub-html`. lightGallery renders `subHtml` as HTML, and its caption container supplies the dark overlay and base text color. See `proposal.md` for motivation and `specs/photography/spec.md` for the behavior contract.

## Goals / Non-Goals

**Goals:**

- Produce one caption data value that supports both responsive presentations without changing lightGallery or the content schema.
- Keep markup literal and escape every metadata value before interpolation.

**Non-Goals:**

- No new icon package, content fields, gallery controls, or runtime validation.
- No changes to thumbnail layout, media ordering, or collection navigation.

## Decisions

1. **Use semantic caption classes with page-global CSS, not runtime Tailwind classes.** The caption is injected into the lightbox after page initialization, so Astro-scoped styles will not match it and utility detection in generated HTML strings is unnecessarily fragile. Add a `<style is:global>` block to the photography page with a 640px media query. A `<table>` was rejected because daisyUI table defaults and per-cell dividers add complexity without improving caption semantics.
2. **Render a direct three-column grid on wide screens.** Nine cells are emitted in group order (filename, datetime, resolution, aperture, shutter, ISO, body, lens, focal) and placed with `grid-auto-flow: column` into three rows, so each metadata group forms a column. Empty cells for unavailable fields keep rows aligned. Columns two and three receive a continuous left border; the grid is sized to content (`max-content` columns) and centered with `justify-content: center`. Row gap is zero and cells provide vertical padding. Below 640px, render the same fields as a wrapping continuous line in column order, with a small diamond SVG separator between items.
3. **Reuse item markup for both presentations.** Build each available metadata item once with an inline SVG and escaped text, then place it in the appropriate desktop cell or mobile line. Inline SVGs use `currentColor` and `aria-hidden="true"`; no dependency is added.
4. **Add `CAMERA_BODY_NAMES` to `src/lib/photoshoots.ts`.** Use the validated mappings exactly, including the α character. Unmapped bodies pass through unchanged. Keep the existing single `toLocaleString` datetime value and existing aperture/shutter/ISO/focal/resolution formatting.

### Validated camera-body map

| EXIF                  | Consumer               |
| --------------------- | ---------------------- |
| `ILCE-7RM5`           | Sony α7R V             |
| `ILCE-7CR`            | Sony α7CR              |
| `X2D II 100C`         | Hasselblad X2D II 100C |
| `X100V`               | Fujifilm X100V         |
| `GFX100 II`           | Fujifilm GFX100 II     |
| `GFX100S`             | Fujifilm GFX100S       |
| `GFX100S II`          | Fujifilm GFX100S II    |
| `Canon EOS R5m2`      | Canon EOS R5 Mark II   |
| `NIKON D40`           | Nikon D40              |
| `Hasselblad H6D-100c` | Hasselblad H6D-100c    |

## Risks / Trade-offs

- Runtime-injected HTML may not receive Astro-scoped styles → use `is:global` for caption styles and verify the lightbox in preview.
- Long body or lens names may wrap → allow text wrapping and avoid fixed row heights; check wide and narrow layouts.
- Empty desktop cells could collapse rows → give every cell a minimum height and retain all nine cells.
- Metadata interpolation could inject markup → escape every value; only literal SVG and caption markup is unescaped.

## Migration Plan

This is a static-site update; roll back by reverting the change commit and rebuilding.
