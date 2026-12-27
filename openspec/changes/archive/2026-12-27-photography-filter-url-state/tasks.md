# Tasks

## 1. URL-backed photography filtering

- [x] 1.1 Initialize the photography filter from the `category` query parameter, applying only `fashion`, `music`, or `event` and leaving missing or unknown values unfiltered; verify by opening each valid filtered URL and an unknown-value URL in the preview and checking the cards, badges, and navbar selection.
- [x] 1.2 Synchronize navbar category buttons, card category badges, **All**, and active-category toggle-off actions with the URL, adding a browser history entry for filter selections and removing the `category` parameter when the filter is cleared; verify each action changes both the filtered view and URL without a page reload.
- [x] 1.3 Restore the cards, navbar selection, and **All** option from the URL during browser Back/Forward navigation; verify backward and forward navigation reproduces the previous filtered and unfiltered views.

## 2. Integration verification

- [x] 2.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build` and confirm that formatting, type checking, and the production build all pass.
- [x] 2.2 Run the production preview smoke test and verify valid, missing, and unknown category parameters plus browser history navigation in both desktop and mobile photography navigation; confirm the existing filtering behavior and static output remain unchanged.
