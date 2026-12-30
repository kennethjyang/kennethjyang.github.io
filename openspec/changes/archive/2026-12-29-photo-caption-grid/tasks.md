# Tasks

## 1. Caption generation

- [x] 1.1 Add `CAMERA_BODY_NAMES` using the validated map in `design.md` and inline SVG item helpers in `src/lib/photoshoots.ts`; verify `pnpm check` passes.
- [x] 1.2 Update `mediaCaption()` to emit escaped desktop grid and mobile line markup, retaining empty desktop cells for unavailable fields; verify `pnpm check` passes.

## 2. Responsive caption styling

- [x] 2.1 Add page-global caption CSS to `src/pages/photography/[slug].astro` for the 640px breakpoint, three-column grid, vertical dividers, and mobile line; verify `pnpm check` passes and the built page includes the global caption styles.
- [x] 2.2 Fix grouping: place cells with `grid-auto-flow: column` so each metadata group forms a column; size columns to content and center the grid.

## 3. Integration verification

- [x] 3.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build`; verify all three commands pass.
- [x] 3.2 Run `pnpm preview` and smoke-test lightbox captions at wide and narrow viewports with complete, missing, mapped, and unmapped EXIF metadata; verify the required layouts, icons, separators, and consumer names are visible.
