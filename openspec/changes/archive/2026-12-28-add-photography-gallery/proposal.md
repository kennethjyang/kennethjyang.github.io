# Proposal

## Why

The photography detail page is still a temporary static grid with a back button and no lightbox or collection navigation, and the site has no shared way to return to the top. This change replaces that temporary page with a lazy, interactive lightGallery experience while keeping the site fully static.

## What Changes

- **BREAKING**: Move the optional purchase link from each collection to the photoshoot, so one gallery has one gallery-level purchase action.
- Replace the detail page's back button and stacked per-collection grids with a responsive navbar, one-collection-at-a-time viewing, URL selection via `?collection=N`, and previous/next collection controls. Collection menus render only for multi-collection galleries; the avatar is the site owner's centered photo linking to the main photography page.
- Lazy-load gallery triggers and photography card thumbnails when they approach the viewport; keep above-the-fold hero images eager.
- Add a shared, subtle back-to-top FAB to all site pages.
- Provide a skeleton "Request download" mail action when no purchase link exists.

## Capabilities

### New Capabilities

- `page-navigation`: Shared back-to-top navigation behavior across site pages.

### Modified Capabilities

- `photography`: Gallery-level purchase links, collection selection and capture-date ordering, detail-page navbar and collection navigation, lightGallery behavior, and lazy media loading.

## Impact

Affected code, dependencies, and pages: `src/content.config.ts`, `src/lib/photoshoots.ts`, `src/pages/photography/[slug].astro`, `src/pages/photography/index.astro`, `src/pages/index.astro`, `src/components/PhotoshootCard.astro`, new `src/components/BackToTop.astro`, new `src/components/ThemeSwitcher.astro`, `scripts/photography-gen/generate.py`, `src/assets/master.avif`, and the new `lightgallery` dependency with its lockfile update.
