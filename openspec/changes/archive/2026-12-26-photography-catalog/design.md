# Design

## Context

The photography page currently contains only navigation and hero markup; there is no photography data or gallery route. The project is a static Astro 7 site with Tailwind CSS 4 and daisyUI 5. Existing CV and theme specs are unrelated and remain unchanged. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**

- Define the nested photography data model and generated card/gallery behavior.
- Keep validation entirely in the build-time schema.
- Define the photography card grid, tag badges, and category filtering behavior.
- Define photography navbar theme switcher placement while reusing the existing home-page behavior.

**Non-Goals:**

- No runtime validation, client-side validation, search, backend, or real-data migration.
- No changes to existing CV or theme capabilities.

## Decisions

- **Content collection:** Store one JSON file per photoshoot under `src/content/photography/`, with the schema in `src/content.config.ts`. This provides build-time validation without a separate validation script. A typed TypeScript data file was considered but not chosen.
- **Nested data:** Use `photoshoot → collection → media item`. Photoshoots contain name, event date, string tags, collections, and a thumbnail object. Collections contain name, description, optional purchase link, and ordered media items. This matches the requested nesting rather than a flat media list.
- **Media metadata:** Each media item has a photo/video kind, an absolute HTTPS URL, and pixel width/height. EXIF-like fields are optional and use typed numeric values for focal length, ISO, aperture, and shutter. External URLs avoid build-time image optimization; local assets were considered but not chosen.
- **Thumbnails:** The thumbnail object contains collection and media indices plus `focus: { x, y }` percentages. Cards use the addressed media item and render the focus target as CSS object-position percentages. A flat index or URL reference was considered but not chosen.
- **Gallery routes:** Generate `/photography/<slugified-name>-<YYYY-MM-DD>/` from photoshoot name and event date. No stored slug or photoshoot URL is used; filename/title-derived slugs were considered but not chosen. Uniqueness is not enforced.
- **Validation:** Use schema-only validation during `astro build`; invalid data fails the build. No runtime validation, client-side validation, or separate validation script.
- **Navigation:** Rename the navbar's event category label to `Event` in desktop and mobile navigation.
- **Card layout:** Photoshoot cards SHALL use a responsive grid filling the available page width and the "card with badge" style, with tags rendered as badges along the bottom edge of the card body, below the title and event date. The card itself is the gallery link; no "View gallery" button is rendered.
- **Category filtering:** Fashion, Music, and Event navbar buttons SHALL filter visible cards to matching tag badges; the matching badge on each visible card SHALL be filled to indicate the active filter. Card tag badges are clickable and apply the same single active filter as the navbar buttons without navigating (badges are buttons inside the card link, so activation stops propagation and prevents the card navigation). While a filter is active, an "All" option SHALL be shown before Fashion in both the desktop and mobile navbars; activating it clears the filter and hides "All".
- **Theme switcher:** Reuse the home page's theme switcher in the photography navbar: in navbar-end immediately before search in full view, and between the event category and search in the mobile menu view.

## Risks / Trade-offs

- External media URLs → images/videos depend on remote hosts and are not optimized by Astro's local asset pipeline.
- Thumbnail indices can become stale when collections or media are reordered → build-time schema validation catches invalid references; no runtime fallback is provided.
- Name/date route collisions are possible because uniqueness is not enforced → do not silently deduplicate; real data must use distinct name/date pairs.
- Nested JSON is more verbose than a flat TypeScript data file → accepted for schema validation and one-file-per-photoshoot organization.

## Migration Plan

No existing photography data requires migration. The change is additive: add the collection/schema, placeholder data, card grid and tag-badge generation, category filtering, gallery generation, navbar label update, and photography navbar theme switcher placement. Rollback removes those new photography files and restores the previous navbar label without affecting CV or theme behavior.
