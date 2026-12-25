# Design

## Context

The hero is viewport-height and the CV `<main>` follows it without an in-page anchor. The site has no existing animation conventions. Print CSS and `cv-printing` already exclude the hero and its controls.

## Goals / Non-Goals

**Goals:**

- Provide a visible discovery cue at the hero's bottom edge.
- Respect reduced-motion preferences for both the cue and page scrolling.

**Non-Goals:**

- No clickable navigation or scroll-linked JavaScript.
- No new component, dependency, CV content change, or tab behavior change.
- No print-specific prompt styling.

## Decisions

- **Bottom-edge placement:** Position the prompt absolutely within a positioned hero so it does not participate in the hero's flex/grid layout. An in-flow prompt would alter the existing vertical centering and content placement.
- **Non-interactive markup:** Keep the prompt decorative and hidden from assistive technology, with no link or focusable element. A clickable anchor was considered but rejected because the requested behavior is a hint only; the CV remains in normal document order for all visitors.
- **CSS motion and style isolation:** Put the prompt's subtle CSS keyframe animation in a page-scoped style block in `src/pages/index.astro`. Keep `scroll-behavior: smooth` on the root element in `src/styles/global.css` because it applies page-wide. Under `prefers-reduced-motion: reduce`, disable the prompt animation and set root scrolling to `auto`; JavaScript scroll handling is unnecessary for these static preferences.
- **Print inheritance:** Rely on the hero's existing print exclusion rather than adding a second prompt-specific print rule.

## Risks / Trade-offs

- The absolute prompt could overlap hero content on short viewports → verify the actual rendered page at desktop and narrow viewport sizes and adjust spacing if needed.
- Hiding the prompt from assistive technology means it provides no explicit cue to screen-reader users → retain the CV in normal document order so its content remains reachable without the prompt.
- Page-wide smooth scrolling changes native scrolling behavior → disable it under reduced motion and keep the prompt non-interactive to avoid adding new navigation expectations.

## Migration Plan

Apply the homepage and global-style edits together; no data migration is needed. Rollback is limited to removing the prompt markup and the associated CSS rules, leaving the existing CV and print behavior unchanged.
