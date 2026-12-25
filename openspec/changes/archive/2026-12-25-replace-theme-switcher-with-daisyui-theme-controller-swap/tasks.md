# Tasks

## 1. Replace the toggle markup

- [x] 1.1 In `src/pages/index.astro`, replace the `<button id="theme-toggle">`
      with a `label.swap.btn.btn-ghost.btn-circle.btn-sm.absolute.top-4.right-4.z-10`
      containing `<input type="checkbox" class="theme-controller" value="dark">`,
      the moon SVG as `swap-off`, and the sun SVG as `swap-on`; keep the
      existing SVG paths and add an accessible name to the label/input.

## 2. Remove the hand-rolled theming code

- [x] 2.1 Replace the inline head script that sets `data-theme` with a small
      `is:inline` script that sets the checkbox's `checked` state from
      `matchMedia("(prefers-color-scheme: dark)")` and re-syncs on system
      changes only until a manual toggle.
- [x] 2.2 Delete the `.theme-toggle` icon-hiding `<style>` block from the
      head.
- [x] 2.3 Delete the theme logic (`themeToggle`, `applyTheme`,
      `systemTheme`, `matchMedia` listener, click handler) from the body
      script; keep the `#cv-download` print handler.

## 3. Verify

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`.
- [x] 3.2 Smoke-test in the browser: light OS → light theme with moon icon;
      toggle → dark theme with sun icon; reload → system theme restored;
      manual choice survives an OS change, no choice follows OS changes.
- [x] 3.3 Keyboard-check the toggle: focusable, operable with Space/Enter,
      accessible name present.
