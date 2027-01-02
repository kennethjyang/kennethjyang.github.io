# Tasks

## 1. Source manifest and metadata

- [x] 1.1 Inventory the three source folders and record their 76, 102, and 97 JPEGs and 11, 13, and 5 MP4s respectively (275 photos and 29 videos total), including natural ordering and source dimensions; verify the manifest contains every source file exactly once and matches `find`, `exiftool`, and `ffprobe` results.
- [x] 1.2 Extract available JPEG EXIF and video `creation_time` metadata into the deterministic manifest, preserving capture offsets and omitting unavailable optional fields; verify records against `exiftool`/`ffprobe` and the existing photography media schema.

## 2. Compression and release assets

- [x] 2.1 Compress every source photo to AVIF and every video to AV1 MP4 with a 720px longest edge using the orientation-aware `sharp-cli` and ffmpeg commands; verify each output has the expected dimensions and codec, decodes cleanly, and leaves the source originals unchanged.
- [x] 2.2 Create the missing `v0.3-assets` GitHub prerelease and upload the compressed assets in deterministic chunks below 950 assets and below the 2 GiB per-asset limit; verify the prerelease flag, uploaded asset manifest/count, and representative public asset URLs returning HTTPS 200.

## 3. Catalog generation

- [x] 3.1 Generate `harmony-soleil-nye-2027.json`, `lola-k-b2b-bryton-gabriel-nye-2027.json`, and `mia-maya-nye-2027.json` with verbatim gallery names, `eventDate: 2026-12-31`, `tags: ["Music"]`, one `Default` collection, the `purchaseLink` for each gallery from `proposal.md`, stored photo-then-video ordering, and the requested thumbnail `{collection: 0, media: 0, focus: {x: 50, y: 50}}`; verify all three files parse and contain the expected media counts and metadata.
- [x] 3.2 Verify every catalog URL maps to an uploaded asset, every thumbnail index resolves, every `purchaseLink` matches `proposal.md`, original and compressed dimensions are correct, and no unrelated catalog files changed.

## 4. Integration verification

- [x] 4.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build` in the dedicated checkout; verify formatting passes, type checking reports zero errors, and the production build succeeds.
- [x] 4.2 Start the production preview and smoke-test the photography index and all three generated gallery routes; verify cards, thumbnails, capture-date ordering, available metadata captions, public media URLs, and the existing purchase action using each gallery's `purchaseLink`.
