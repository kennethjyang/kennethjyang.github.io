# Proposal

## Why

Photography filtering currently changes only the DOM, so a filtered view cannot be bookmarked, shared, or restored from the URL. URL-backed filter state makes the current view persistent and navigable without adding a backend.

## What Changes

- Extend photography category filtering with a `category` query parameter using the existing lowercase category values.
- Update the URL when a navbar button or card badge changes the filter, and restore the filter on initial load and browser history navigation.
- Preserve the existing single-select, toggle-off, and **All** behavior; an absent parameter means no filter.
- Treat unknown category values as no active filter.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`: Extend **Photography category filtering** with URL-backed filter state and restoration.

## Impact

- `src/pages/photography/index.astro`: filtering initialization, click handling, and browser history handling.
- Card badge clicks use the existing shared filter handler and require no separate navigation behavior.
- No dependencies, server endpoints, or static output changes.
