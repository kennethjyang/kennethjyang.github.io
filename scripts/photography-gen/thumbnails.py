#!/usr/bin/env python3
"""Pick catalog thumbnails from Pixieset covers via perceptual hashes.

Hashes every compressed photo once (cached in work/photography-gen/hashes.json),
then for each shoot with a Pixieset cover picks the closest hash when the
distance is small enough; otherwise keeps the first-media fallback.
Writes work/photography-gen/thumbnails.json: {catalog filename: {collection, media, focus, confidence}}.
"""

import argparse
import hashlib
import json
import subprocess
import urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

# hamming distance <= this is a confident cover match; covers are re-encodes
# of the same shot, not pixel-identical.
MAX_DISTANCE = 12


def decode_thumbnail(path: Path, size=8):
    """Decode image to a grayscale 8x8 grid via ffmpeg; returns flat list or None."""
    try:
        out = subprocess.run(
            [
                "ffmpeg", "-v", "error", "-i", str(path),
                "-vf", f"scale={size}:{size}:flags=area,format=gray",
                "-f", "rawvideo", "-",
            ],
            capture_output=True, timeout=30,
        )
        if out.returncode != 0 or len(out.stdout) != size * size:
            return None
        return list(out.stdout)
    except (subprocess.TimeoutExpired, OSError):
        return None


def ahash(pixels):
    if not pixels:
        return None
    mean = sum(pixels) / len(pixels)
    value = 0
    for i, p in enumerate(pixels):
        value |= (1 if p >= mean else 0) << i
    return value


def hamming(a, b):
    return bin(a ^ b).count("1")


def fetch_cover(url: str, dest: Path):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        dest.write_bytes(resp.read())
    return dest


def hash_file(path: Path):
    return str(path), ahash(decode_thumbnail(path))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--catalog-dir", type=Path, default=Path("src/content/photography"))
    parser.add_argument("--compressed", type=Path, default=Path("/run/media/kenneth/Jump/portfolio-compressed"))
    parser.add_argument("--matches", type=Path, default=Path("scripts/photography-gen/matches.json"))
    parser.add_argument("--galleries", type=Path, default=Path("work/photography-gen/pixieset-galleries.json"))
    parser.add_argument("--out", type=Path, default=Path("work/photography-gen/thumbnails.json"))
    parser.add_argument("--hash-cache", type=Path, default=Path("work/photography-gen/hashes.json"))
    parser.add_argument("--jobs", type=int, default=16)
    args = parser.parse_args()

    matches = json.loads(args.matches.read_text())["matches"]
    galleries = {g["name"]: g for g in json.loads(args.galleries.read_text())}

    # Build candidate list: (catalog file, collection idx, media idx, compressed path)
    candidates = []
    catalogs = {}
    for catalog in sorted(args.catalog_dir.glob("*.json")):
        doc = json.loads(catalog.read_text())
        catalogs[catalog.name] = doc
        folder = next((f for f, ov in matches.items() if ov.get("name") == doc["name"]), None)
        if not folder:
            continue
        for ci, collection in enumerate(doc["collections"]):
            for mi, media in enumerate(collection["media"]):
                if media["kind"] != "photo" or not media.get("filename"):
                    continue
                rel_dir = args.compressed / folder if collection["name"] == "Default" else args.compressed / folder / collection["name"]
                path = rel_dir / f"{Path(media['filename']).stem}.avif"
                if path.exists():
                    candidates.append((catalog.name, ci, mi, path))
    print(f"candidates: {len(candidates)}")

    cached = json.loads(args.hash_cache.read_text()) if args.hash_cache.exists() else {}
    todo = [c for c in candidates if str(c[3]) not in cached]
    print(f"hashing {len(todo)} uncached files...")
    if todo:
        with ThreadPoolExecutor(max_workers=args.jobs) as pool:
            for path, h in pool.map(hash_file, [c[3] for c in todo]):
                cached[path] = h
        args.hash_cache.write_text(json.dumps(cached, indent=1) + "\n")

    targets = []
    for catalog_name, doc in catalogs.items():
        folder = next((f for f, ov in matches.items() if ov.get("name") == doc["name"]), None)
        gallery = galleries.get(doc["name"])
        if folder and gallery and gallery.get("cover"):
            targets.append((catalog_name, gallery))
    print(f"targets with covers: {len(targets)}")

    cover_cache = Path("work/photography-gen/covers")
    cover_cache.mkdir(parents=True, exist_ok=True)

    def hash_cover(target):
        name, gallery = target
        dest = cover_cache / f"{hashlib.sha256(gallery['cover'].encode()).hexdigest()[:12]}.jpg"
        if not dest.exists():
            fetch_cover(gallery["cover"], dest)
        return name, ahash(decode_thumbnail(dest))

    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        cover_hashes = dict(pool.map(hash_cover, targets))

    by_catalog = {}
    for catalog_name, ci, mi, path in candidates:
        by_catalog.setdefault(catalog_name, []).append((ci, mi, path))

    results = {}
    for catalog_name, gallery in targets:
        cover_hash = cover_hashes.get(catalog_name)
        best = None
        for ci, mi, path in by_catalog.get(catalog_name, []):
            h = cached.get(str(path))
            if cover_hash is None or h is None:
                continue
            dist = hamming(cover_hash, h)
            if best is None or dist < best[0]:
                best = (dist, ci, mi)
        if best and best[0] <= MAX_DISTANCE:
            _, ci, mi = best
            results[catalog_name] = {"collection": ci, "media": mi, "focus": {"x": 50, "y": 50},
                                     "confidence": "matched", "distance": best[0]}
            print(f"{catalog_name}: matched c{best[1]} m{best[2]} d={best[0]}")
        else:
            results[catalog_name] = {"collection": 0, "media": 0, "focus": {"x": 50, "y": 50},
                                     "confidence": "fallback"}
            print(f"{catalog_name}: fallback (best={best})")

    args.out.write_text(json.dumps(results, indent=2) + "\n")
    print(f"wrote {args.out}: {sum(1 for v in results.values() if v['confidence']=='matched')} matched, "
          f"{sum(1 for v in results.values() if v['confidence']=='fallback')} fallback")


if __name__ == "__main__":
    main()
