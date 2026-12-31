# Tasks

## 1. Photography page actions

- [x] 1.1 Add the secondary “Sign Release Form” button with a signature icon beside “Book Now”, link it to `/photography/release/`, and add a booking icon to the existing primary “Book Now” button; verify with `pnpm check` and the rendered photography page.

## 2. Release page structure and signing controls

- [x] 2.1 Create `src/pages/photography/release.astro` with the title-only navigation link back to `/photography/`, the agreement, signing, Download, and Send sections, and the complete agreement text from `model-release-form.docx` in the site's typography; verify with `pnpm check` and a rendered-page comparison against the source document.
- [x] 2.2 Add the drawable signature canvas and the printed-name and email-or-phone inputs to “Sign the agreement”; verify pointer drawing and both input values in a browser smoke test.

## 3. Print and email actions

- [x] 3.1 Implement the print-only signature block and the “Download” print action; verify the print preview contains the agreement, client signature, printed name, email or phone, current date, and blank photographer signature and date lines.
- [x] 3.2 Implement “Send it to Kenneth” with recipient `kjy@is88.com`, subject `Client photography release form: <client name>`, and body `Attach the completed release form and send the email!`; verify the generated mailto with a sample client name.

## 4. Integration verification

- [x] 4.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build` in the change checkout; verify all three pass and smoke-test `/photography/` and `/photography/release/` through `pnpm preview`.

## 5. Signing and print refinements

- [x] 5.1 Add a clear button that erases the canvas drawing; verify the canvas is blank after clearing.
- [x] 5.2 Split “Download and send” into separate Download and Send sections, in that order, and disable “Send it to Kenneth” until “Download” has been pressed once; verify both states in a browser smoke test.
- [x] 5.3 Fix printing so the signature block shows the current drawing, printed name, email or phone, and date — including printing via the browser's own print command; verify in a print-media smoke test.

## 6. Signing control polish

- [x] 6.1 Use daisyUI form structure for the signing controls (fieldset/legend + fieldset with label as legend for canvas; field labels for name/contact), removing ad-hoc label/padding spacing; place the clear action in a flex row with even spacing.
- [x] 6.2 Give the clear action the warning button style and disable it when the canvas has no ink; enable it after drawing and disable it again after clearing.
