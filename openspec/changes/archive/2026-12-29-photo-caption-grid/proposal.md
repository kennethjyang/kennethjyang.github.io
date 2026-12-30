# Proposal

## Why

Lightbox captions currently compress all available metadata into one dot-separated line, making EXIF details difficult to scan. The caption should present related metadata in a compact, icon-led layout that adapts to the available screen width.

## What Changes

- Replace the dot-separated lightbox caption with a responsive HTML caption.
- At the `sm` breakpoint and wider, display available metadata in a three-column, three-row grid with icons and vertical dividers between columns; below `sm`, display a continuous line separated by icons.
- Group metadata as filename/datetime/original resolution, aperture/shutter/ISO, and camera body/lens/focal length.
- Add a constant map from EXIF camera-body codes to consumer-friendly names, including Sony α-series, Fujifilm, Hasselblad, Canon, Nikon, and Apple names; unmapped bodies remain unchanged.
- Omit unavailable metadata while preserving the grid structure.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`: update the gallery media captions requirement to define the responsive grid/line presentation, icon usage, column grouping, and camera-body name mapping.

## Impact

Affected code: `src/lib/photoshoots.ts` and the gallery caption data flow in `src/pages/photography/[slug].astro`; caption-scoped styling may be added to the photography page or global stylesheet. No content-schema or dependency changes are required.
