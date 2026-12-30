# Design

## Context

See `proposal.md` for motivation. The photography page currently has inert desktop and mobile search inputs, while its client script applies only a category filter. Cards expose tags but not a dedicated gallery-name field, and the site is a static Astro application using pnpm.

## Goals / Non-Goals

**Goals:**

- Keep category and name filtering in one client-side state so their intersection remains correct across input, category, and history events.
- Reuse the existing static card markup and category URL behavior.

**Non-Goals:**

- No server-side search or gallery-detail-page changes.
- No persistent search parameter or new test framework.

## Decisions

- **Use one filter state and one visibility pass.** Store the active category and current query, then derive each card's visibility from both. Category buttons and browser history call the same pass. Separate category-only and query-only visibility handlers would let one filter overwrite the other.
- **Expose names on cards and snapshot them once.** Add a gallery-name data attribute to each card and create an immutable fuzzysort snapshot from those names. Reuse the snapshot for each input event; scraping headings or preparing targets on every keystroke would add avoidable work.
- **Synchronize both search controls through shared state.** Handle `input` events on both inputs, update both values and clear-button visibility from the same query state, and clear both when either clear button is activated. Independent input state could leave the hidden layout out of sync.
- **Keep search out of the URL.** Retain only the existing `category` parameter. Adding a query parameter would introduce persistent search state and history behavior that this change does not need.
- **Do not cap fuzzy results.** Use fuzzysort's matching behavior with an unlimited result count so a valid match is not hidden merely because it ranks outside a default top-N list.

## Risks / Trade-offs

- Category handlers currently toggle cards without considering search → route category changes and `popstate` through the combined visibility pass.
- Desktop and mobile controls can drift → update both from one query state and one control-rendering function.
- A default result limit could hide matching cards → disable the limit while reusing the static snapshot.
- The new client dependency adds a small bundle cost → import it only in the photography page script and verify the production build.

## Migration Plan

No data migration is needed. Deploy through the existing static build; rollback is reverting this change and its dependency.
