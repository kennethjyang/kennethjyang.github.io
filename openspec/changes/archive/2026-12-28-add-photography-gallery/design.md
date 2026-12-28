# Design

## Context

See proposal.md - Why. The detail page currently renders every collection as a stacked section with fixed-aspect crops and no lightbox. The catalog schema already provides hosted display dimensions, optional original dimensions, capture datetimes, and EXIF fields. The site is static Astro with Tailwind/daisyUI, pnpm-only, and has no test framework. Most shoots have one `Default` collection; seven have multiple collections. No shoot currently has a purchase link.

## Goals / Non-Goals

**Goals:**

- Provide an interactive, lazy-loaded gallery with one visible collection at a time and URL-backed selection.
- Move purchase handling to the gallery level and add a shared back-to-top control.

**Non-Goals:**

- Changing the photography index page's navbar or filtering behavior.
- Adding SSR, a video-poster pipeline, or a production request-download flow.
- Procuring a commercial lightGallery license.

## Decisions

1. **Use the plain-JavaScript `lightgallery` package.** Astro serves server-rendered HTML, so the React/Vue/Angular packages do not fit. The package exports the needed plugin and CSS entries; install with pnpm. Use justified, thumbnail, zoom, video, fullscreen, and autoplay plugins, importing the full `lightgallery.css` (not just `lightgallery-core.css`) plus each plugin's CSS so the toolbar renders correctly.
2. **Serialize collections as data at build time; build trigger DOM client-side for the selected collection only.** A static build cannot vary HTML by query parameter, but `getCollection()` data can be serialized into JS constant arrays in the page (sorted and captioned per Decisions 5 and 6) without rendering any gallery markup. At runtime, JS reads `?collection=N`, builds trigger DOM for that collection only, caches the built set, and inserts it into the single gallery container. Initialize lightGallery once on that container; on a switch, replace the container's children with the newly selected collection's (cached) triggers and call `instance.refresh()` to pick up the new children, without destroying, re-initializing, or reloading the gallery. The plugins, instance state, and lightbox behavior persist across switches; only the displayed items change. Unselected collections never enter the DOM, so DOM and thumbnail traffic stay proportional to one collection. Use `justifiedRowHeight: 352` with `justifiedGap: 8` and `justifiedLastRow: "justify"` so rows render five across on desktop. (Optional upgrade, only if serialized data ever gets large: emit one JSON file per collection under `public/` and `fetch()` on first selection; same shape, one extra request.)
3. **Use `?collection=N` with a zero-based index.** Default to the first collection when the parameter is missing or out of range. Update the URL with `history.pushState` on switches and reapply selection on `popstate`. This preserves shareable/back-button navigation without a page reload.
4. **Move `purchaseLink` to `photoshootSchema`.** Remove it from `collectionSchema` and render the navbar action from `entry.data.purchaseLink`. There is no data migration because no existing shoot uses the field.
5. **Sort a copied media array by `capturedAt`.** Use ascending timestamp order for photos and videos together, and keep undated items last in stable original order. Do not mutate the source array.
6. **Use plain-text, HTML-escaped captions in `data-sub-html`.** Format filename, capture time when present, and available EXIF fields with separators. Do not use `set:html` or raw HTML injection; unavailable fields are omitted.
7. **Keep the navbar inline in `[slug].astro`.** It is single-use, so extraction would add indirection. Collection buttons switch the same selection state as prev/next and reflect the active collection in both desktop and mobile menus, and both menus render only when the gallery has more than one collection. The avatar is the site owner's `master.avif` photo, centered with `object-[50%_0%]` in an `avatar` circle linking to `/photography/` (no button wrapper), and the gallery name sits beside it. The per-collection heading/description block below the navbar is not rendered; the navbar owns the collection identity. The index page remains untouched. The prev/next controls at the bottom of the gallery are daisyUI button-with-icon controls: the neighbor collection's name as the button text with a chevron SVG (left for previous, right for next) beside it — no "Previous collection:" / "Next collection:" prefix and no full-arrow icons.
8. **Use native lazy loading for offscreen images.** Photo triggers and photography card thumbnails get `loading="lazy"` and `decoding="async"`; above-the-fold hero images remain eager. Because videos have no poster field, video triggers use a play-icon thumbnail and their dimensions from `data-lg-size`; video data loads only when the slide is opened. `data-lg-size` uses the display (`width`/`height`) dimensions, not the originals — the justified layout sizes from the displayed asset, and original dimensions stay in captions only.
9. **Add one shared `BackToTop.astro` component to all three pages.** It stays hidden until scrolling passes a threshold, uses a subtle daisyUI FAB, and returns to the top on activation while respecting reduced-motion preferences.
10. **Use one shared `ThemeSwitcher.astro` on every page with a theme control** (main, photography index, gallery detail). Its script initializes every `input.theme-controller` on the page from `prefers-color-scheme` and keeps all controllers in sync on change, replacing per-page inline theme scripts. Callers pass an optional `class` for placement; the control itself stays a daisyUI `swap swap-rotate` toggle.
11. **Generator dimensions account for EXIF rotation.** `scripts/photography-gen/generate.py` reads `rotation` stream side-data from ffprobe and swaps width/height for 90°/270° rotations, so stored display dimensions match the rotated frame. Content generated before this fix was regenerated.

## Risks / Trade-offs

- Refreshing a live gallery with new children must use a freshly built item set → call `instance.refresh()` with the new children after replacing the container's content; never mutate existing lightGallery items directly.
- Serialized collection data ships in the page before selection → keep it metadata-only (URLs, dimensions, captions), never trigger markup; image bytes stay deferred by `loading="lazy"` and built only for the selected collection.
- Videos have no poster metadata → use play-icon thumbnails instead of loading first frames offscreen.
- Caption strings must not become raw HTML → use escaped plain text with separators.
- lightGallery is GPLv3 by default and no license key is set → confirm licensing if the site must remain proprietary.
- "Request download" is intentionally a skeleton mail action → replace it later without changing the gallery design.

## Migration Plan

The schema move is breaking, but there is no existing purchase-link data to migrate. Rollback is to restore the previous schema and detail page from the prior commit. Deployment remains through the normal pull-request merge; no manual deploy or workflow changes.
