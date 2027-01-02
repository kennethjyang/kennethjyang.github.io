# Design

## Context

The existing `photography` content collection already provides the required schema, static routes, cards, captions, and gallery behavior; see `proposal.md` for motivation. The three source folders contain 275 JPEGs and 29 MP4s in total. The JPEGs are sRGB and have complete sampled EXIF metadata with `-07:00` offsets; the MP4s are 3840×2160 landscape clips with `creation_time` metadata. The `v0.3-assets` GitHub release does not yet exist.

## Goals / Non-Goals

**Goals:**

- Produce three deterministic catalog entries and their compressed, publicly hosted media assets while retaining available source metadata.
- Keep the existing photography behavior and validation contract unchanged.

**Non-Goals:**

- No schema, route, UI, filtering, caption, or purchase-action changes (the existing conditional purchase behavior is reused unchanged; only `purchaseLink` values are added).
- No modification of the source originals or unrelated galleries.
- No manual deployment or GitHub Actions workflow changes.

## Decisions

1. **One photoshoot per source folder.** Use the folder name verbatim, `eventDate: 2026-12-31`, `tags: ["Music"]`, one `Default` collection with an empty description, with a `purchaseLink` for each gallery (Stripe URLs listed in `proposal.md`). Store photos in natural filename order followed by videos in natural filename order, matching the existing catalog convention; the gallery page continues to sort display media by capture datetime. Use thumbnail `{collection: 0, media: 0, focus: {x: 50, y: 50}}`.
2. **Collision-resistant asset names.** Use the slugified gallery name plus the lowercase source filename stem and preserved extension, for example `harmony-soleil-nye-2027-dsc8563.avif` and `harmony-soleil-nye-2027-c0337.mp4`. Create `v0.3-assets` as a GitHub prerelease and upload assets in deterministic order, in chunks below 950 assets and below the 2 GiB per-asset limit. Public URLs use `https://github.com/kennethjyang/kennethjyang.github.io/releases/download/v0.3-assets/<asset-name>`.
3. **Compress from the originals.** JPEGs use one `sharp-cli` AVIF pass: landscape sources resize width to 720 and portrait sources resize height to 720, with `--withoutEnlargement` and default AVIF quality. MP4s use ffmpeg with libsvtav1 and a scale that caps the longest edge at 720px (clamp both width and height to 720, preserving aspect ratio — not width alone), AAC audio, and `+faststart`. Verify every output's longest edge is ≤720px, along with codecs and clean decoding.
4. **Extract metadata before compression.** Use `exiftool` for source JPEG EXIF and `ffprobe` for source video metadata. Map available values to `capturedAt`, `cameraBody`, `lens`, `focalLengthMm`, `iso`, `aperture`, and `shutter`; retain source dimensions in `originalWidth`/`originalHeight` and compressed dimensions in `width`/`height`. Preserve the EXIF offset in ISO capture timestamps, use video `creation_time` for video capture timestamps, and omit unavailable optional fields rather than inventing values. Use the existing shutter convention: fractional values such as `1/250`, and decimal-second values such as `0.4s`.
5. **Generate and verify the catalog deterministically.** Generate the three JSON files from a manifest of source files and compressed assets, then validate every thumbnail index, URL, dimension, and metadata field. Run the repository's formatting, type-check, production build, and preview smoke checks after generation.

## Risks / Trade-offs

- **External release creation and upload** → create the missing prerelease explicitly, keep a local asset manifest, and resume partial uploads by existing release and asset names; verify representative public URLs return HTTPS 200.
- **Large media batch** → use deterministic manifests and bounded upload chunks so failures are observable and recoverable.
- **Compression may strip metadata** → extract EXIF and video metadata from originals before compression rather than relying on compressed files to retain it.
- **Missing or inconsistent metadata** → omit optional fields and preserve available values; do not fabricate EXIF or capture data.
- **Rollback scope** → revert only the three new catalog files and their generated assets; release deletion requires an explicit user request.

## Migration Plan

Generate and review the compressed assets and catalog in the dedicated checkout, create and upload the prerelease assets, then run formatting, type checking, production build, and preview smoke tests. Keep the change uncommitted and unpushed unless the user explicitly requests those Git operations.
