# Proposal

## Why

The client photography release form is the only photography page without the shared theme switcher, so its theme behavior differs from the rest of the site. Adding the existing switcher keeps navigation and theme behavior consistent without introducing a second implementation.

## What Changes

- Import and render the existing `ThemeSwitcher` component in `src/pages/photography/release.astro`.
- Place the switcher in the release form navbar's `navbar-end`, alongside the existing photography title link, matching the other photography pages.
- Reuse the component's system-theme initialization, session-only override, accessibility, and controller synchronization behavior unchanged.
- Amend the `photography` capability's **Release form navigation** requirement to allow that switcher while preserving the title link and all other release-form behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`: Release form navigation now permits the shared theme switcher in the navbar-end in addition to the photography title link.

## Impact

- `src/pages/photography/release.astro`: add the shared component import and navbar-end rendering.
- `openspec/specs/photography/spec.md`: the change provides a delta for the release-navigation requirement; the main specification is not edited during this planning workflow.
- No changes to `ThemeSwitcher.astro`, global theme configuration, release-form signing, printing, or email behavior.
