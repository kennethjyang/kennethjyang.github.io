# Proposal

## Why

The photography gallery has category filtering but its search inputs do nothing. Users cannot find a photoshoot by name, and the two navigation layouts need a consistent, immediately responsive search experience.

## What Changes

- Add fuzzy gallery-name search to the photography page using `fuzzysort`, with results combined by AND with the active category filter.
- Synchronize the desktop and mobile search inputs and show a clear (x) button inside an input only while it contains text.
- Clearing the text or activating the clear button removes the name constraint and restores cards allowed by the category filter.
- Keep search state transient; existing `category` URL behavior remains unchanged.
- Expose each card's gallery name to the client-side filter and add the `fuzzysort` dependency.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`: add gallery-name fuzzy filtering, synchronized search controls, clearing behavior, and AND composition with category filtering.

## Impact

- `src/pages/photography/index.astro`
- `src/components/PhotoshootCard.astro`
- `package.json` and `pnpm-lock.yaml` for `fuzzysort`

No breaking changes.
