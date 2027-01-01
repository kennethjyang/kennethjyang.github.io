# Proposal

## Why

The printed client release form currently reserves space for photographer signatures and dates that are always blank. A client-only, single-column signature block is clearer and avoids unnecessary blank fields in the printed document.

## What Changes

- **BREAKING:** Remove the blank photographer signature and photographer date lines from the printed release form.
- Collapse the printed signature block to one column while retaining the client signature image, horizontal line, label, printed name, email or phone contact, and current date.
- Add vertical spacing between the client signature group and each subsequent client field, with a larger gap between the “Client Signature” label and the printed name than between the subsequent fields, keeping the signature image, horizontal line, and label together; render the fields so the global print stylesheet's `p` padding reset cannot suppress the spacing.
- Leave the interactive signing controls and print-time synchronization behavior unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`: Update the `Printable release form` requirement and its scenarios to describe the single-column, client-only printed signature block.

## Impact

Affects the print-only signature markup in `src/pages/photography/release.astro` and the printed output produced by the existing Download and browser print actions. No JavaScript API or dependency changes are required; `syncPrintBlock()` will continue to populate the client signature, name, contact, and date.
