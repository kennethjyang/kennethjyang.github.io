# Tasks

## 1. Release form theme switcher

- [x] 1.1 Import the existing `ThemeSwitcher` component and render one instance in a new `navbar-end` within the release form navbar, preserving the photography title link in `navbar-start`; verify `pnpm check` passes and the built `/photography/release/` navbar contains only the title link and switcher, with the switcher at the end.
- [x] 1.2 Integrate the switcher with the existing release navigation and print behavior; verify with a browser smoke test that the title link returns to `/photography/`, the switcher initializes from the system light/dark preference and toggles for the current session, and the interactive navbar remains hidden when printing.

## 2. Project verification

- [x] 2.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`; verify formatting passes, type checking reports zero errors, and the production build succeeds.
- [x] 2.2 Run `pnpm preview` and smoke-test `/photography/release/`; verify the new navbar renders correctly and the existing signing, download/print, and send flows remain intact.
