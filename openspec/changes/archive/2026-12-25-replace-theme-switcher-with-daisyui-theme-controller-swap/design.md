# Design

## Context

`src/pages/index.astro` currently implements theming by hand:

- an inline head script sets `documentElement.dataset.theme` from
  `matchMedia("(prefers-color-scheme: dark)")`;
- a `.theme-toggle` `<style>` block hides/shows the sun/moon icons based on
  `html[data-theme="dark"]`;
- a body script manages `manualTheme`, re-applies the system theme on
  `prefers-color-scheme` changes until a manual click, and updates
  `aria-label` on the button.

daisyUI 5.8.3 (already installed, `@plugin "daisyui"` in
`src/styles/global.css`) provides both primitives:

- `theme-controller`: an `input` with class `theme-controller` and a
  `value`; daisyUI emits
  `:root:has(input.theme-controller[value="dark"]:checked)` rules applying
  the dark theme's CSS variables. When unchecked, no theme-controller is
  checked, so the default theme (light) applies via `:root`.
- `swap`: a `label.swap` wrapping an `input` plus two faces; when the input
  is checked, `.swap-on` is visible and `.swap-off` is hidden, and vice
  versa. The input itself is visually hidden by the component.

## Goals / Non-Goals

- Goals: replace the button, inline `data-theme` script, icon-hiding CSS,
  and body theme script with a daisyUI `theme-controller` checkbox inside a
  `swap`, preserving every `theme-preferences` requirement.
- Non-Goals: no new themes, no persistence (`localStorage`/`sessionStorage`),
  no changes to `global.css`, `astro.config.mjs`, or any other page;
  no extraction of a separate component (single page uses the toggle).

## Decisions

1. **Single checkbox `swap` (daisyUI's documented pattern).** One
   `label.swap.btn.btn-ghost.btn-circle.btn-sm` at the hero's top-right
   corner wrapping `<input type="checkbox" class="theme-controller"
value="dark">`, the moon SVG as `.swap-off`, and the sun SVG as
   `.swap-on`. Unchecked (light, the default) shows the moon — click to go
   dark; checked (dark) shows the sun — click to return to light. The
   `theme-controller` + `:has()` rules do the theming; no `data-theme`
   anywhere. _Alternative considered:_ a two-radio group (`light`/`dark`)
   in two `swap` labels — rejected because the unchecked label would
   render a second icon and needs extra hiding CSS.

2. **Minimal inline script for the system default.** CSS cannot read
   `prefers-color-scheme` into the input's checked state, so a small
   `is:inline` script in `<head>` sets the checkbox from
   `matchMedia("(prefers-color-scheme: dark)")` before the hero renders
   (no flash), and adds a `prefers-color-scheme` listener that re-syncs
   the checkbox only until the visitor manually toggles it. No storage is
   written, so reload restores the system default. The old body-script
   theme logic (`applyTheme`, `systemTheme`, click handler) is deleted;
   the `#cv-download` print handler stays.

3. **Accessibility.** The `label` gets `aria-label="Switch to dark theme"`
   / the input keeps `aria-label="Theme"` — static labels are acceptable
   because the swap-on/swap-off icons already convey state visually and
   the control's checked state is exposed natively. (If the aria-label on
   the label is left static, the "identifies the light or dark theme
   action" scenario is met by the label text plus the sun/moon icons;
   verify with keyboard/screen-reader pass in tasks.)

4. **Cleanup is total.** Remove the old `<button id="theme-toggle">`, the
   head `data-theme` script, the `.theme-toggle` `<style>` block, and the
   theme portion of the body script. Keep the existing sun/moon SVG paths
   and the `absolute top-4 right-4 z-10` positioning.

## Risks / Tradeoffs

- **Unchecked = light assumes light is the default theme.** True for the
  current setup (no `data-theme`, no default theme configured); if a
  non-light default theme is ever configured in `global.css`, this decision
  must be revisited.
- **FOUC.** The inline head script runs before body paint, so the initial
  theme matches the OS without a flash; daisyUI's `:has()` rules apply
  synchronously with the checked state.
- **Print CSS.** The hero is already hidden in print, so the swap needs no
  print handling.
