#!/usr/bin/env python3
"""Generate photography catalog manifests from local originals + compressed assets.

Dry run (default) writes per-shoot manifests to --out without touching
src/content/photography. Pass --write-catalog to write catalog JSON instead;
--matches supplies reviewed name/date overrides keyed by local folder name.
"""

import argparse
import json
import math
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from fractions import Fraction
from pathlib import Path

PHOTO_EXTS = {".jpg", ".jpeg", ".heic", ".heif"}
VIDEO_EXTS = {".mp4", ".mov"}
CHUNK_SIZE = 950
TAG_PREFIX = "v0.0.1-"
URL_BASE = "https://github.com/kennethjyang/kennethjyang.github.io/releases/download"


def slugify(value: str) -> str:
    normalized = value.lower()
    decomposed = __import__("unicodedata").normalize("NFKD", normalized)
    ascii_only = "".join(c for c in decomposed if not __import__("unicodedata").category(c).startswith("M"))
    return re.sub(r"^-+|-+$", "", re.sub(r"[^a-z0-9]+", "-", ascii_only))


def natural_key(value: str):
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", value)]


def run(cmd, timeout=60):
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    if result.returncode != 0:
        raise RuntimeError(f"{' '.join(map(str, cmd))} failed: {result.stderr.strip()[:200]}")
    return result.stdout


def probe_dims(path: Path):
    out = run([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height:stream_side_data=rotation",
        "-of", "csv=p=0", str(path),
    ])
    parts = [part.strip() for part in out.replace("\n", ",").split(",") if part.strip()]
    if len(parts) < 2:
        raise RuntimeError(f"ffprobe returned no dimensions for {path}")
    width, height = int(parts[0]), int(parts[1])
    if len(parts) > 2:
        try:
            if abs(int(float(parts[2]))) in (90, 270):
                return height, width
        except ValueError:
            pass
    return width, height

def probe_video_creation(path: Path):
    out = run([
        "ffprobe", "-v", "error", "-show_entries", "format_tags=creation_time",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path),
    ]).strip()
    return out or None


def parse_number(text: str):
    match = re.match(r"([0-9]+(?:\.[0-9]+)?)", text)
    if not match:
        return None
    value = float(match.group(1))
    return int(value) if value.is_integer() else round(value, 2)


def parse_shutter(text: str):
    match = re.match(r"(\d+)\s*/\s*(\d+)", text)
    if match:
        frac = Fraction(int(match.group(1)), int(match.group(2)))
        return f"{frac.numerator}/{frac.denominator}" if frac.numerator != 1 or frac.denominator != 1 else "1"
    match = re.match(r"([0-9]*\.?[0-9]+)\s*s?", text)
    if not match:
        return text
    seconds = float(match.group(1))
    if seconds < 1:
        denom = round(1 / seconds)
        return f"1/{denom}" if abs(1 / denom - seconds) < 0.01 else f"{seconds:g}s"
    return f"{seconds:g}s"


def parse_exif(path: Path):
    out = run(["exiv2", "-pa", str(path)])
    fields = {}
    for line in out.splitlines():
        parts = line.split(None, 3)
        if len(parts) == 4 and parts[0].startswith("Exif."):
            fields[parts[0]] = parts[3].strip()
    return fields


def to_iso_datetime(value: str, offset: str | None):
    try:
        dt = datetime.strptime(value, "%Y:%m:%d %H:%M:%S")
    except ValueError:
        dt = datetime.fromisoformat(value)
    if offset:
        sign = 1 if offset[0] == "+" else -1
        hours, _, minutes = offset[1:].partition(":")
        from datetime import timedelta
        tz = timezone(sign * timedelta(hours=int(hours), minutes=int(minutes or 0)))
        return dt.replace(tzinfo=tz).isoformat()
    return dt.replace(tzinfo=timezone.utc).isoformat()


def build_photo(original: Path, compressed: Path):
    fields = parse_exif(original)
    width, height = probe_dims(compressed)
    item = {"kind": "photo", "width": width, "height": height}
    exif_w, exif_h = fields.get("Exif.Photo.PixelXDimension"), fields.get("Exif.Photo.PixelYDimension")
    if exif_w and exif_h:
        item["originalWidth"], item["originalHeight"] = int(exif_w), int(exif_h)
    if "originalWidth" not in item:
        try:
            orig_w, orig_h = probe_dims(original)
            item["originalWidth"], item["originalHeight"] = orig_w, orig_h
        except RuntimeError:
            pass
    item["filename"] = original.name
    raw_date = fields.get("Exif.Photo.DateTimeOriginal")
    if raw_date:
        offset = (fields.get("Exif.Photo.OffsetTimeOriginal")
                  or fields.get("Exif.Exif.OffsetTimeOriginal")
                  or fields.get("Exif.Photo.OffsetTime")
                  or fields.get("Exif.Photo.OffsetTimeDigitized"))
        item["capturedAt"] = to_iso_datetime(raw_date, offset)
    model = fields.get("Exif.Image.Model")
    if model:
        item["cameraBody"] = model
    lens = fields.get("Exif.Photo.LensModel") or fields.get("Xmp.aux.Lens")
    if lens:
        item["lens"] = lens
    focal = fields.get("Exif.Photo.FocalLength")
    if focal and (parsed := parse_number(focal)) is not None:
        item["focalLengthMm"] = parsed
    iso = fields.get("Exif.Photo.ISOSpeedRatings")
    if iso and iso.isdigit():
        item["iso"] = int(iso)
    aperture = fields.get("Exif.Photo.FNumber")
    if aperture and (match := re.search(r"F\s*([0-9]*\.?[0-9]+)", aperture)):
        item["aperture"] = float(match.group(1))
    exposure = fields.get("Exif.Photo.ExposureTime")
    if exposure:
        item["shutter"] = parse_shutter(exposure)
    return item


def build_video(original: Path, compressed: Path):
    width, height = probe_dims(compressed)
    item = {"kind": "video", "width": width, "height": height}
    try:
        orig_w, orig_h = probe_dims(original)
        item["originalWidth"], item["originalHeight"] = orig_w, orig_h
    except RuntimeError:
        pass
    item["filename"] = original.name
    created = probe_video_creation(original)
    if created:
        try:
            item["capturedAt"] = datetime.fromisoformat(created).astimezone(timezone.utc).isoformat()
        except ValueError:
            pass
    return item


def discover(root: Path):
    shoots = []
    for folder in sorted(root.iterdir(), key=lambda p: natural_key(p.name)):
        if not folder.is_dir():
            continue
        groups = {}
        for path in sorted(folder.rglob("*"), key=lambda p: natural_key(str(p.relative_to(folder)))):
            if not path.is_file():
                continue
            rel = path.relative_to(folder)
            if rel.suffix.lower() not in PHOTO_EXTS | VIDEO_EXTS:
                continue
            if len(rel.parts) == 1:
                groups.setdefault("Default", []).append(path)
            else:
                groups.setdefault(rel.parts[0], []).append(path)
        if any(groups.values()):
            shoots.append((folder, groups))
    return shoots


def asset_name_for(relative: Path) -> str:
    return f"{slugify(str(relative.parent))}-{slugify(relative.stem)}{relative.suffix.lower()}"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--originals", type=Path, default=Path("/run/media/kenneth/Jump/Portfolio"))
    parser.add_argument("--compressed", type=Path, default=Path("/run/media/kenneth/Jump/portfolio-compressed"))
    parser.add_argument("--out", type=Path, default=Path("work/photography-gen"))
    parser.add_argument("--write-catalog", action="store_true")
    parser.add_argument("--catalog-dir", type=Path, default=Path("src/content/photography"))
    parser.add_argument("--matches", type=Path)
    parser.add_argument("--jobs", type=int, default=16)
    args = parser.parse_args()

    matches = {}
    if args.matches:
        matches = json.loads(args.matches.read_text())["matches"]

    shoots = discover(args.originals)
    # Pair every compressed asset with its original by relative stem.
    compressed_by_stem = {}
    for path in args.compressed.rglob("*"):
        if path.is_file():
            compressed_by_stem[str(path.relative_to(args.compressed).with_suffix(""))] = path

    def build_one(task):
        original, compressed_rel = task
        compressed = compressed_by_stem.get(str(compressed_rel.with_suffix("")))
        if compressed is None:
            raise RuntimeError(f"no compressed counterpart for {original}")
        builder = build_photo if original.suffix.lower() in PHOTO_EXTS else build_video
        item = builder(original, compressed)
        item["url"] = None  # filled after chunking
        item["_asset"] = asset_name_for(compressed.relative_to(args.compressed))
        item["_rel"] = str(compressed.relative_to(args.compressed))
        item["_mtime"] = original.stat().st_mtime
        return item

    tasks = []
    structure = []  # (folder_name, [(collection_name, [task, ...]), ...])
    for folder, groups in shoots:
        entries = []
        for name in sorted(groups, key=natural_key):
            group_tasks = []
            for original in groups[name]:
                compressed_rel = original.relative_to(args.originals)
                group_tasks.append((original, compressed_rel))
            entries.append((name, group_tasks))
            tasks.extend(group_tasks)
        structure.append((folder.name, entries))

    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        built = list(pool.map(build_one, tasks))
    by_task = {id(task): item for task, item in zip(tasks, built)}

    all_assets = sorted(built, key=lambda it: natural_key(it["_rel"]))
    for index, item in enumerate(all_assets):
        item["tag"] = f"{TAG_PREFIX}{index // CHUNK_SIZE + 1}"
        item["url"] = f"{URL_BASE}/{item['tag']}/{item['_asset']}"

    args.out.mkdir(parents=True, exist_ok=True)
    seen_slugs = set()
    summary = {"shootCount": len(structure), "mediaCount": len(built), "chunks": len({i["tag"] for i in all_assets})}
    for folder_name, entries in structure:
        override = matches.get(folder_name, {})
        name = override.get("name", folder_name)
        slug = slugify(name)
        if slug in seen_slugs:
            raise RuntimeError(f"slug collision for {name!r}")
        seen_slugs.add(slug)
        collections = []
        dates = []
        for collection_name, group_tasks in entries:
            media = []
            for task in group_tasks:
                item = by_task[id(task)]
                captured = item.pop("_mtime")
                item.pop("_asset"); item.pop("_rel"); item.pop("tag")
                if "capturedAt" in item:
                    dates.append(item["capturedAt"][:10])
                else:
                    dates.append(datetime.fromtimestamp(captured, timezone.utc).date().isoformat())
                ordered = {}
                for key in ("kind", "url", "width", "height", "originalWidth", "originalHeight",
                            "filename", "capturedAt", "cameraBody", "lens", "focalLengthMm",
                            "iso", "aperture", "shutter"):
                    if key in item:
                        ordered[key] = item[key]
                media.append(ordered)
            collections.append({"name": collection_name, "description": "", "media": media})
        event_date = override.get("eventDate") or min(dates)
        doc = {
            "name": name,
            "eventDate": event_date,
            "tags": [],
            "thumbnail": {"collection": 0, "media": 0, "focus": {"x": 50, "y": 50}},
            "collections": collections,
        }
        target_dir = args.catalog_dir if args.write_catalog else args.out
        target_dir.mkdir(parents=True, exist_ok=True)
        (target_dir / f"{slug}.json").write_text(json.dumps(doc, indent=2) + "\n")
        summary[f"{folder_name}"] = {"name": name, "eventDate": event_date, "media": sum(len(c["media"]) for c in collections)}

    (args.out / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    print(f"shoots={summary['shootCount']} media={summary['mediaCount']} chunks={summary['chunks']}")
    if not args.write_catalog:
        print(f"dry run: manifests written to {args.out} (catalog untouched)")


if __name__ == "__main__":
    main()
