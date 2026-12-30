# Design

## Context

See `proposal.md` for motivation and `specs/photography/spec.md` for the behavior contract. The photography pages are standalone Astro pages using the global Tailwind CSS and daisyUI styles. There is no backend or release-form data store. The existing global print rules are primarily tailored to the CV pages, so the release page needs scoped print behavior.

## Goals / Non-Goals

**Goals:**

- Provide a static release page with agreement review, client signing, printing, and email actions.
- Reuse the site's typography and existing inline-SVG icon style.

**Non-Goals:**

- No PDF generation or actual file download; “Download” opens the browser print dialog.
- No server submission, persistence, or backend service.
- No changes to photoshoot catalog data or gallery behavior.

## Decisions

- **Reuse the existing page pattern and global styles.** Add one standalone Astro page and inline SVG icons rather than introducing a layout, icon dependency, or new font. Alternatives considered: a shared layout for one page and an icon package for two icons.
- **Keep one agreement DOM block for screen and print.** The agreement section remains visible in print while interactive sections and navigation are hidden; a separate print-only signature block follows it. Alternatives considered: duplicating the agreement markup or cloning it with JavaScript, both of which can drift.
- **Keep the print-only signature block in sync continuously.** Copy the current canvas as a PNG data URL and copy the current name, contact, and date into the print block on every draw stroke, input change, and clear, and again on `beforeprint`. Alternatives considered: populating only when “Download” is clicked, which left the block blank when the browser's own print command was used, and printing the canvas element directly, which is less reliable at print time.
- **Use a fixed internal canvas resolution with responsive CSS sizing.** Map pointer coordinates through the canvas bounding rectangle and disable touch scrolling on the drawing surface. Alternatives considered: resizing and redrawing the canvas, which can erase an existing signature.
- **Build the mailto from the current client name.** URL-encode the subject and exact body whenever the name changes or the action is used. Alternatives considered: a server-generated link or a fixed subject, neither of which meets the requested behavior.
- **Gate the send action on a download attempt.** Keep “Send it to Kenneth” disabled (pointer events blocked, `aria-disabled`) until “Download” is pressed once; the press only arms the gate, not a verified download. Split the former combined section into a “Download” section followed by a “Send” section.

## Risks / Trade-offs

- Global CV-oriented print CSS may affect unrelated elements → scope release print rules and hide only the release page's interactive UI.
- Canvas content may not appear in the printed output → materialize the current drawing as an image before printing.
- `mailto:` depends on the user's configured mail client → provide the requested prefilled action without attempting server delivery.
