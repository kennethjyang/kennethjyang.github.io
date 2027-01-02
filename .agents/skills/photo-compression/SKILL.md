---
name: photo-compression
description: Compress media for this site to a 720px-longest-edge web format. Photos: HDR HEIF/HEIC get a two-step ffmpeg → SDR PNG → sharp-cli AVIF pipeline; all other images go straight to sharp-cli AVIF. Videos: ffmpeg re-encode to AV1 in MP4 with a 720px longest edge. Use when the user asks to convert, compress, optimize, resize, or re-encode a photo, image, video, or clip for the site.
---

# Photo Compression

## Photos

Convert a target photo to an AVIF whose **longest edge is 720px**, preserving aspect ratio (never crop, never stretch).

### Decide the path

#### HDR HEIF/HEIC — two-step pipeline

Use this path if the file is `.heif` or `.heic` **and** HDR-encoded. Confirm HDR before choosing it — do not assume from the extension alone:

```bash
ffprobe -v error -show_entries stream=color_primaries,color_transfer -of csv=p=0 "$FILE"
```

HDR means `color_primaries=bt2020` and `color_transfer=smpte2084` (PQ). If either is missing (`bt709`, `iec61966-2-1`, or unset), the file is not HDR — use the regular path below.

Sharp's prebuilt libvips has **no HEVC decoder plugin** (`libde265` missing), so `sharp-cli` cannot decode HEIF at all — even for metadata beyond dimensions. That is why HDR HEIF goes through ffmpeg first.

##### Step 1 — ffmpeg: HDR HEIF → SDR PNG

Two passes are required. A single filtered pass with `-filter_complex "[0:v]…"` grabs stream 0, which is a 640×1024 grid **tile**, not the full image. The plain `-update 1` decode assembles the full image but drops the PQ tags, so tonemap in a second pass with explicit input metadata.

```bash
# 1a. Full-image decode (assembles the tile grid; do NOT add any filter here)
ffmpeg -y -i "$FILE" -frames:v 1 -update 1 /tmp/hdr-raw.png

# 1b. PQ → linear → tonemap → sRGB
ffmpeg -y -i /tmp/hdr-raw.png -filter_complex \
  "[0:v]format=gbrp16le,zscale=transferin=smpte2084:primariesin=bt2020:transfer=linear:primaries=bt2020,
   tonemap=mobius:peak=100,format=gbrp16le,
   zscale=transfer=bt709:primaries=bt709,format=rgb24[v]" \
  -map "[v]" -frames:v 1 -color_primaries bt709 -color_trc bt709 -an /tmp/hdr-sdr.png
```

Verify `/tmp/hdr-sdr.png` is the full resolution (not a tile) and tagged `color_primaries=bt709, color_transfer=bt709` via `ffprobe`.

##### Step 2 — sharp-cli: resize + AVIF

`resize` takes width and/or height only — it has no "longest edge" mode, and `resize - 720` fits by **height** (landscape sources come out 1080×720). Pick by orientation instead:

```bash
# Landscape (width > height): width = 720
pnx --package sharp-cli sharp -i /tmp/hdr-sdr.png -o "$OUT_DIR" -f avif -- resize 720 --withoutEnlargement

# Portrait (height >= width): height = 720
pnx --package sharp-cli sharp -i /tmp/hdr-sdr.png -o "$OUT_DIR" -f avif -- resize - 720 --withoutEnlargement
```

#### Regular images — single sharp-cli pass

For JPEG, PNG, WebP, TIFF, and non-HDR HEIC/HEIF (only if Sharp can decode them — HEIF/HEIC will fail, see above). Same orientation rule:

```bash
pnx --package sharp-cli sharp -i "$FILE" -o "$OUT_DIR" -f avif -- resize 720 --withoutEnlargement   # landscape
pnx --package sharp-cli sharp -i "$FILE" -o "$OUT_DIR" -f avif -- resize - 720 --withoutEnlargement # portrait
```

## Videos — ffmpeg: video → AV1 MP4 (720px longest edge)

```bash
ffmpeg -y -i "$FILE" -vf "scale='if(gt(iw,ih),min(720,iw),-2)':'if(gt(iw,ih),-2,min(720,ih))':flags=lanczos,format=yuv420p,setsar=1:1" \
  -c:v libsvtav1 -crf 30 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 128k -movflags +faststart "$OUT_DIR/$(basename "$FILE" .mp4).mp4"
```

- The `scale` expression caps the **longest edge** at 720px: the larger dimension is clamped to 720 and the other is derived (`-2`) to preserve aspect ratio (never crops/stretches). Do not cap width alone — a portrait 2160×3840 source would come out 720×1280, whose longest edge is 1280, not 720.
- Drop `-c:a aac -b:a 128k` for silent clips, or use `-an`. Re-encode audio to AAC — do not assume the source audio codec survives into the MP4.
- Verified on a 2160×3840 H.264 source → 720×1280 AV1 MP4 with AAC audio, `+faststart`.
- Note: libsvtav1 does not write `color_primaries`/`color_transfer` into the MP4 header in this build (they report `unknown` via ffprobe), even with the flags above. The stream is BT.709 YUV 4:2:0; treat the flags as belt-and-braces, not a guarantee.

### Verify (video)

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt -of default=noprint_wrappers=1 "$OUT_DIR/<name>.mp4"
```

Expected: `codec_name=av1`, longest edge = 720.

## Rules

- `resize 720` (landscape) or `resize - 720` (portrait) sets the longest edge to 720px and preserves aspect ratio. Do not pass explicit width *and* height — that would crop/stretch.
- `-f avif` with **no `-q`** uses Sharp's default AVIF compression. Do not add `-q` unless the user asks for a specific quality.
- `pnx --package sharp-cli` invokes the binary as `sharp`, not `sharp-cli`.
- Output naming: `sharp-cli` writes `<basename>.avif` into `$OUT_DIR` (create the directory first). Keep the original file untouched unless the user asks to replace it.
- Sharp tags AVIF output as `color_space=smpte170m` / `color_transfer=iec61966-2-1` with `color_primaries=bt709`. That is Sharp's default tagging, not an error — report it if the user cares about exact metadata, but do not "fix" it by adding flags.
- Use `/tmp` for intermediates (`hdr-raw.png`, `hdr-sdr.png`) and clean them up after a successful conversion.

## Verify (photos)

```bash
ffprobe -v error -show_entries stream=width,height,pix_fmt,color_primaries,color_transfer,codec_name \
  -of default=noprint_wrappers=1 "$OUT_DIR/<name>.avif"
ffmpeg -y -i "$OUT_DIR/<name>.avif" -frames:v 1 /tmp/check.png && identify /tmp/check.png
```

Expected: longest edge = 720, `codec_name=av1`, output decodes cleanly. For the HDR path, also confirm the decoded PNG is 8-bit sRGB.
