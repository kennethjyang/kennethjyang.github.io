# Proposal

## Why

Clients need a way to review and sign the photography usage release before booking, and Kenneth needs a printable copy with the client's contact details.

## What Changes

- Add a static client release form page at `/photography/release/`, containing the agreement text from `model-release-form.docx`, a drawable signature area, client name and contact inputs, a print action, and a prefilled email action.
- Add a secondary “Sign Release Form” button with a signature icon beside the existing primary “Book Now” button with a booking icon on the photography page.
- Give the release page a navigation bar containing only the “Kenneth J. Yang Photography” title link back to the main photography page.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `photography`: Add the client release form page, its signing/printing/email behavior, and the photography page release-form action.

## Impact

- `src/pages/photography/index.astro`
- `src/pages/photography/release.astro`
- Client-side canvas, print, and mail behavior; no backend, runtime service, or credentials.
