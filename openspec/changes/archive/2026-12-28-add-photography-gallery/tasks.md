# Tasks

## 1. Dependencies, schema, and helpers

- [x] 1.1 Install `lightgallery` with pnpm and verify `package.json`/`pnpm-lock.yaml` update and `pnpm check` passes
- [x] 1.2 Move `purchaseLink` from `collectionSchema` to `photoshootSchema` and verify `pnpm build` succeeds with the existing content
- [x] 1.3 Add capture-date sorting and escaped plain-text EXIF caption helpers in `src/lib/photoshoots.ts` and verify `pnpm check` passes plus a small assertion script confirms dated/undated ordering and omitted fields

## 2. Shared back-to-top component

- [x] 2.1 Create `src/components/BackToTop.astro` and add it to `src/pages/index.astro`, `src/pages/photography/index.astro`, and `src/pages/photography/[slug].astro`; verify `pnpm check` passes and browser scrolling reveals the subtle FAB and activation returns to the top on each page

## 3. Gallery detail page

- [x] 3.1 Replace the detail page's back button and stacked grids with the responsive navbar and gallery-level purchase/request-download action; verify desktop/mobile navbar behavior and the no-purchase-link fallback in the browser
- [x] 3.2 Implement one-collection selection with `?collection=N`, active navbar states, previous/next controls, and history handling; serialize all collections as JS constant arrays at build time and build trigger DOM client-side only for the selected collection, caching it on first selection; verify browser switching, neighbor visibility, URL updates, back/forward navigation, that an unselected collection's triggers are absent from the DOM until selected, and that prev/next controls show only the neighbor's name with a chevron SVG icon (no "Previous/Next collection:" prefix or full arrows)
- [x] 3.3 Integrate one persistent lightGallery instance with justified layout, photo/video triggers, captions, lazy loading, and the trimmed toolbar; on a collection switch, replace only the container's trigger DOM and call `refresh()` without destroying or re-initializing; verify `pnpm build` and browser photo/video lightboxes, captions, toolbar controls, and disabled thumbnail hover fading

## 4. Photography index lazy thumbnails

- [x] 4.1 Add native lazy loading to `PhotoshootCard` thumbnails and verify `pnpm check` passes plus the photography index browser loads offscreen cards only near the viewport

## 5. Integration verification

- [x] 5.1 Run `pnpm format:check`, `pnpm check`, `pnpm build`, and preview smoke tests across all pages; verify gallery switching, lightbox behavior, lazy loading, back-to-top controls, and a clean browser console

## 6. Post-implementation fixes

- [x] 6.1 Extract a shared `src/components/ThemeSwitcher.astro` that self-initializes from `prefers-color-scheme` and keeps all `input.theme-controller` elements in sync; use it on the main page, photography index, and gallery detail page, removing per-page inline theme scripts (`bfda7cc`, `5145659`, `1ff000c`)
- [x] 6.2 Render collection menus only for multi-collection galleries, use the site owner's centered `master.avif` avatar, drop the per-collection heading/description block, and restore card thumbnails as `object-cover` square crops (`bfda7cc`, `1ddad93`)
- [x] 6.3 Bundle lightGallery CSS via the full `lightgallery.css` (plus plugin CSS) so the toolbar renders correctly (`5145659`, `1ff000c`, `f9cae2b`)
- [x] 6.4 Set `justifiedRowHeight: 352` for five-across rows, use display (`width`/`height`) dimensions for `data-lg-size`, and make `scripts/photography-gen/generate.py` swap width/height for 90°/270° EXIF rotations, regenerating affected content (`f9cae2b`, `eea2272`)
- [x] 6.5 Adjust Tinna's thumbnail focus to `y: 30` (`6e78a20`)
