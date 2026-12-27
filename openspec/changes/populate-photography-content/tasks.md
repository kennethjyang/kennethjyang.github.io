# Tasks

## 1. Schema and generator

- [x] 1.1 Update the photography schema to allow empty tag arrays and add optional `originalWidth`/`originalHeight` metadata while keeping `width`/`height` required; verify with focused fixtures that empty tags pass, a photo without original dimensions passes, and a photo missing display dimensions fails validation.
- [x] 1.2 Implement the deterministic generator for shoot discovery, natural ordering, collection mapping, EXIF/video metadata, thumbnail candidates, and slugified asset names; verify a dry run produces manifests for all 71 non-empty shoots without writing catalog files.

## 2. Review and catalog content

- [x] 2.1 Produce the Pixieset match table and resolve fuzzy or multi-gallery mappings with the user; verify every local folder has a reviewed match or fallback row.
- [x] 2.2 Generate the photoshoot JSON files with reviewed names, dates, collections, metadata, and release URLs; verify all 71 shoots are present and the three placeholder files are removed.
- [x] 2.3 Select thumbnails from Pixieset covers with first-media fallback; verify every thumbnail index resolves to a media item and every focus value is within 0–100.
- [x] 2.4 Run `pnpm format:check`, `pnpm check`, and `pnpm build` on the generated catalog; verify all three pass before release upload.

## 3. Release hosting

- [x] 3.1 Create the required `v0.0.1-N` releases and upload compressed assets in chunks of at most 950 using the slugified path asset names; verify the uploaded asset manifest matches the local file manifest.
- [x] 3.2 Resume any partial upload by existing release and asset names, then verify representative public asset URLs return HTTPS 200 and every catalog URL corresponds to an uploaded asset.

## 4. Final integration verification

- [x] 4.1 Run `pnpm format:check`, `pnpm check`, and `pnpm build` after the final edits; verify zero errors and a successful production build.
- [x] 4.2 Start the production preview and smoke-test the photography index and representative galleries; verify cards, thumbnails, collection ordering, and release media URLs render without placeholder content.
