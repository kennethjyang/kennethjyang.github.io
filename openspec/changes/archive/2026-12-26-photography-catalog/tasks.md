# Tasks

## 1. Photography data schema

- [x] 1.1 Add `src/content.config.ts` with a photography content collection and Zod schema for the confirmed photoshoot, collection, media-item, and thumbnail shapes; verify `pnpm check` passes and invalid data fails `pnpm build` using a temporary fixture.
- [x] 1.2 Add placeholder photoshoot JSON files under `src/content/photography/` with external HTTPS media URLs for testing; verify `pnpm build` succeeds and the collection loads the placeholder data.

## 2. Cards and galleries

- [x] 2.1 Add `src/components/PhotoshootCard.astro` and render cards on `src/pages/photography/index.astro` in a responsive grid that fills the available page width using the "card with badge" style, with thumbnail focus, title/date, and tag badges; verify generated photography HTML contains the cards.
- [x] 2.2 Add `src/pages/photography/[slug].astro` to generate galleries from photoshoot name and event date; verify `dist/photography/` contains the expected gallery routes and ordered media.
- [x] 2.3 Rename the desktop and mobile navbar label from `Events` to `Event`; verify generated HTML contains `Event` and no navbar `Events` label.
- [x] 2.4 Add Fashion, Music, and Event navbar category filtering so only cards with the corresponding tag badge remain visible and the matching badges on visible cards are filled; verify the filtering interaction.
- [x] 2.5 Add the existing home-page theme switcher to the photography navbar in navbar-end immediately before search in full view and between the event category and search in the menu view; verify both layouts and theme toggling.

## 3. Integration verification

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`; verify formatting, type checking, and production build pass.
- [x] 3.2 Run `pnpm preview` smoke test; verify the photography index and generated galleries render successfully.

## 4. Card affordances and filter reset

- [x] 4.1 Remove the "View gallery" button from `PhotoshootCard.astro` and move the tag badges to the bottom edge of the card body, below the title and event date; verify generated photography HTML contains no "View gallery" text and badges render after the date.
- [x] 4.2 Make card tag badges clickable so activating one applies the same filter as the corresponding navbar category button without navigating to the gallery; verify the filtering interaction in both the desktop and mobile navbars.
- [x] 4.3 Add a conditional "All" navbar option before Fashion in both the desktop and mobile navbars, shown only while a filter is active, which clears the filter; verify it is hidden with no filter active and appears and clears the selection when active.
- [x] 4.4 Run `pnpm format:check`, `pnpm check`, `pnpm build`, and a `pnpm preview` smoke test; verify the photography index and generated galleries render successfully.
