# Proposal

## Why

The photography catalog still contains placeholder data, and the local compressed portfolio has no public URLs. Populating it from the existing JPG/HEIF originals and compressed AVIF/MP4 assets will make the galleries useful while capturing source dimensions when available for a future lightgallery integration.

## What Changes

- Replace the three placeholder photoshoots with catalog entries for the 71 non-empty local shoots.
- Prefer matching Pixieset gallery names and event dates; otherwise use folder names and the earliest source `DateTimeOriginal` available.
- Represent subfolders as collections and flat shoots as a single default collection, preserving stored media order.
- Host compressed assets on GitHub Releases tagged `v0.0.1-1`, `v0.0.1-2`, and so on, using collision-resistant slugified path asset names.
- Add optional `originalWidth` and `originalHeight` metadata to photo media while retaining required `width` and `height` as the hosted display dimensions.
- Allow empty tag arrays so untagged photoshoots can be populated now and tagged manually later.
- Select thumbnails by comparing Pixieset cover images with local photos, falling back to the first media item when no match is found.
- The catalog schema must accept empty tag arrays; original dimensions are optional metadata.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `photography`

## Impact

- `src/content.config.ts`: catalog schema changes.
- `src/content/photography/`: placeholder JSON files replaced with populated photoshoots.
- `src/pages/photography/[slug].astro` and `src/components/PhotoshootCard.astro`: continue using `width` and `height` for display; optional original dimensions remain available for later lightgallery work.
- External systems: Pixieset for names, dates, and covers; GitHub Releases for public asset URLs.
- Local tools: `exiv2` for JPG/HEIF metadata, `ffprobe` for compressed dimensions and video metadata, and PIL for image comparison support.
