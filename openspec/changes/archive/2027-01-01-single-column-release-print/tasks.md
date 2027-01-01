# Tasks

## 1. Print-only signature markup

- [x] 1.1 Update `src/pages/photography/release.astro` to remove the photographer signature and date markup and render only the client signature image, horizontal line, label, printed name, email or phone contact, and current date in one column; verify the print-only markup contains no photographer fields and retains every client field.
- [x] 1.2 Add vertical spacing between the signature group and each subsequent client field and between those fields, with a larger gap after the “Client Signature” label than between the subsequent fields, while keeping the signature image, horizontal line, and label together; render the fields as non-`p` elements so the global print reset does not suppress the spacing, and verify the rendered print preview shows the spacing.

## 2. Print integration verification

- [x] 2.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build` in the change checkout and confirm all three commands pass.
- [x] 2.2 Run a `pnpm preview` smoke test of the release form and verify both Download and browser-initiated printing show the current client signature and details, the current date, the single-column spaced layout, and no photographer signature or date lines.
