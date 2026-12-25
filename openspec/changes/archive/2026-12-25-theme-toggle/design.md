# Design

## Context

The site currently uses daisyUI's default theme through `src/styles/global.css` and has no theme state or toggle. The hero and its client script live in `src/pages/index.astro`; hero-specific styling should remain page-scoped.

## Goals / Non-Goals

**Goals:**

- Provide a subtle sun-and-moon toggle at the hero's top-right corner.
- Follow system theme changes until the first manual choice.
- Keep a manual choice only for the current page session.

**Non-Goals:**

- No persistent storage or return-to-system control within a session.
- No new dependency or global theme configuration change.
- No changes to CV tabs, content, or print behavior.

## Decisions

- **Theme resolution:** Use the browser's `prefers-color-scheme` media query and apply the resolved `light` or `dark` value to the root element's `data-theme` attribute. Native browser APIs avoid a new dependency and work with daisyUI's light and dark themes.
- **Session state:** Keep an in-memory manual choice of `light`, `dark`, or no choice. No choice means system-following behavior; a manual choice is discarded on reload. `localStorage` is intentionally not used.
- **System tracking:** Listen for system preference changes only while no manual choice is active. Once toggled, ignore subsequent system changes until reload.
- **Toggle presentation:** Use a small ghost-style button positioned absolutely at the hero's top-right corner. Show the moon icon when the current theme is light and the sun icon when it is dark, with an accessible label naming the resulting theme action. Page-scoped styles stay in `src/pages/index.astro`.
- **Initial paint:** Resolve the system theme in an early inline head script to avoid a light-theme flash before the deferred toggle script runs.
- **Print behavior:** Rely on the hero's existing print exclusion so the toggle never appears in printed output.

## Risks / Trade-offs

- A deferred toggle script could cause an initial theme flash → initialize the root theme in the head before the body paints.
- A manual choice ignores later system changes → this is intentional for the session-only contract; reload restores system following.
- The absolute button could overlap hero content on narrow screens → verify the rendered page at desktop and narrow viewport sizes and adjust spacing if needed.

## Migration Plan

Add the toggle markup, early theme initialization, toggle handler, and page-scoped styles to `src/pages/index.astro`. No data migration is needed. Rollback removes only the toggle and its related code, leaving default theming and print behavior unchanged.
