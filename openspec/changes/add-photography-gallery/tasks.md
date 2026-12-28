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
