# Proposal

## Why

Three New Year's Eve 2027 photography sets need to become public galleries, but their source photos and videos are still local and uncompressed. This change adds them to the existing photography catalog with web-sized assets, public URLs, and available capture metadata.

## What Changes

- Add three photoshoot JSON entries named verbatim after their source folders: `Harmony Soleil NYE 2027`, `Lola K b2b Bryton Gabriel NYE 2027`, and `Mia Maya NYE 2027`.
- Use `eventDate: 2026-12-31` and `tags: ["Music"]` for each gallery, with one `Default` collection containing all 275 photos and 29 videos across the three sets.
- Compress photos to AVIF and videos to AV1 MP4 with a 720px longest edge, then host them in a new GitHub prerelease named `v0.3-assets` and use the resulting public HTTPS URLs.
- Populate available EXIF/video metadata, including source dimensions and capture timestamps, while keeping compressed display dimensions in `width` and `height`.
- Set each thumbnail reference to collection `0`, media `0`, with centered focus `(50, 50)`.
- Add purchase links: Maya — https://buy.stripe.com/5kQ7sN51cdfw1Vhe8T8ww02, Lola — https://buy.stripe.com/7sYcN7ctEdfw0Rd4yj8ww01, and Harmony — https://buy.stripe.com/cNi9AVbpAcbs2Zl9SD8ww00.
- Reuse the existing photography schema, routes, cards, filtering, captions, and conditional gallery purchase behavior unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a content and asset-hosting change with no spec-level behavior changes; `.openspec.yaml` sets `skip_specs: true`.

## Impact

- Add `src/content/photography/harmony-soleil-nye-2027.json`, `lola-k-b2b-bryton-gabriel-nye-2027.json`, and `mia-maya-nye-2027.json`.
- Create and upload to the external GitHub release `v0.3-assets` as a prerelease.
- Use local compression and metadata tools (`sharp-cli` through `pnx`, `ffmpeg`, `exiftool`, `ffprobe`, and `gh`).
- Leave the existing photography schema, routes, components, and gallery content unchanged.
