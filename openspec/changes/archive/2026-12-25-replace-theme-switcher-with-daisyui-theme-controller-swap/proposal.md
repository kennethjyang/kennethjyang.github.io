# Proposal

## Why

The current theme toggle in `src/pages/index.astro` is hand-rolled: an inline
script sets `data-theme` from `matchMedia`, a second script wires click handling
and `prefers-color-scheme` change events, and a `<style>` block hides/shows the
sun/moon icons. daisyUI 5 already ships this behavior natively — a
`theme-controller` radio input applies the theme via
`:root:has(input.theme-controller[value="..."]:checked)` and a `swap`
component flips the icon based on the input's checked state. Replacing the
custom code with the framework's primitives removes ~60 lines of JS/CSS,
eliminates the FOUC-prone inline script, and keeps the existing `theme-preferences`
behavior contract.

## What Changes

- Replace the `<button id="theme-toggle">` in `src/pages/index.astro` with a
  daisyUI `swap` + `theme-controller` radio group (`light` / `dark`), styled
  as a `btn btn-ghost btn-circle btn-sm` at the same top-right hero position.
- Remove the inline head script that sets `data-theme`, the `.theme-toggle`
  icon-hiding `<style>` block, and the end-of-body theme script
  (`applyTheme`, `systemTheme`, `matchMedia` listener, click handler). The
  `cv-download` print handler stays.
- Preserve the existing `theme-preferences` behavior: system preference as the
  default, manual override for the current page session only (no `localStorage`),
  sun/moon icon swap, and an accessible name for the control.

## Capabilities

### Modified Capabilities

- `theme-preferences`: delta spec — the manual override is now expressed by
  the daisyUI theme-controller radio group instead of a custom button; system
  default, session-only scope, presentation, and accessibility requirements
  are unchanged.

## Impact

- `src/pages/index.astro` only — no config, dependency, or other-page changes.
- No behavior change for visitors beyond the control's implementation; the
  initial theme still follows the OS preference.
