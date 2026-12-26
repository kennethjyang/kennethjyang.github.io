# Proposal

## Why

The photography page needs a typed, build-time-validated source for photoshoots so cards and gallery pages can be generated consistently as the catalog grows from placeholder data to real shoots.

## What Changes

- Add an Astro content collection for photoshoots, collections within each shoot, and ordered photo/video media items with external HTTPS URLs, dimensions, optional EXIF-like metadata, and collection purchase links.
- Generate photography cards in a responsive grid that fills the available page width using the "card with badge" style, with tag badges along the bottom edge of the card body, title/date, and a thumbnail addressed by collection/media indices with a CSS object-position focus target. Cards are clickable to open their gallery; no separate "View gallery" button is rendered.
- Add Fashion, Music, and Event navbar category filtering that shows only cards with the matching tag badge and fills the matching badges on visible cards. Tag badges on cards are clickable and apply the same filter as the navbar options; while a filter is active, an "All" option appears before Fashion in both navbars to clear the selection.
- Add the existing home-page theme switcher to the photography navbar, placed in navbar-end immediately before search in full view and between the event category and search in the mobile menu view.
- Generate one static gallery route per photoshoot using a slug derived from its name and event date.
- Rename the navbar category label from “Events” to “Event”.
- Keep all validation in the Zod schema and Astro build; add no runtime validation, client-side validation, or additional validation scripts.

## Capabilities

### New Capabilities

- `photography` — typed photoshoot, collection, and media data with build-time validation and generated card/gallery behavior.

### Modified Capabilities

None.

## Impact

- Astro content configuration and JSON data, new photography card and gallery components/routes, client-side category filtering, the existing photography page/navbar, and a direct Zod dependency. Static output and existing deployment conventions remain unchanged.
