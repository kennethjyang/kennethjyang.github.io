# Proposal

## Why

The site currently relies on the default daisyUI theme and provides no way to choose a light or dark theme. A subtle manual control can offer that choice while preserving the visitor's system preference by default.

## What Changes

- Add a subtle sun-and-moon theme toggle button at the top-right corner of the existing hero.
- Follow the system light/dark preference and track system changes until the first manual override.
- After a click, apply the manual light/dark choice for the current page session only; reloading returns to the system theme.
- Preserve the existing hero controls, CV content, and print exclusion behavior.

## Capabilities

### New Capabilities

- `theme-preferences` — system-default theme selection with a session-only manual override.

### Modified Capabilities

None.

## Impact

- `src/pages/index.astro` — toggle markup, page-scoped styles, and client behavior.
- No new dependencies, persistent storage, APIs, or global theme configuration changes.
