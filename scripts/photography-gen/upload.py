#!/usr/bin/env python3
"""Upload compressed assets to GitHub Releases in chunks of at most 950.

Asset names are slugified relative paths (same rule as generate.py).
Resumable: existing release assets are skipped by name. Writes a local
manifest (work/photography-gen/upload-manifest.json) recording each tag,
asset name, and source path.
"""

import argparse
import json
import re
import subprocess
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import unicodedata

CHUNK_SIZE = 950
TAG_PREFIX = "v0.0.1-"
REPO = "kennethjyang/kennethjyang.github.io"


def slugify(value: str) -> str:
    decomposed = unicodedata.normalize("NFKD", value.lower())
    ascii_only = "".join(c for c in decomposed if not unicodedata.category(c).startswith("M"))
    return re.sub(r"^-+|-+$", "", re.sub(r"[^a-z0-9]+", "-", ascii_only))


def natural_key(value: str):
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", value)]


def gh(*args, check=True):
    result = subprocess.run(["gh", *args], capture_output=True, text=True)
    if check and result.returncode != 0:
        raise RuntimeError(f"gh {' '.join(args)} failed: {result.stderr.strip()[:300]}")
    return result


def token():
    return gh("auth", "token").stdout.strip()


def api(path, token_value, method="GET", data=None, headers=None):
    req = urllib.request.Request(
        f"https://api.github.com{path}",
        method=method,
        data=data,
        headers={
            "Authorization": f"Bearer {token_value}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            **(headers or {}),
        },
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        body = resp.read()
        return json.loads(body) if body else None


def existing_assets(release_id, token_value):
    names = set()
    page = 1
    while True:
        batch = api(f"/repos/{REPO}/releases/{release_id}/assets?per_page=100&page={page}", token_value)
        if not batch:
            break
        names.update(a["name"] for a in batch)
        if len(batch) < 100:
            break
        page += 1
    return names


def ensure_release(tag, token_value):
    found = gh("release", "view", tag, "--json", "uploadUrl", check=False)
    if found.returncode == 0:
        upload_url = json.loads(found.stdout)["uploadUrl"].split("{")[0]
        return int(upload_url.rsplit("/", 2)[-2]), upload_url
    gh("release", "create", tag, "--title", tag, "--notes", f"Photography assets chunk {tag[len(TAG_PREFIX):]}",
       "--target", "main")
    upload_url = json.loads(gh("release", "view", tag, "--json", "uploadUrl").stdout)["uploadUrl"].split("{")[0]
    return int(upload_url.rsplit("/", 2)[-2]), upload_url

def upload_one(args_tuple):
    path, asset_name, upload_url, token_value = args_tuple
    url = f"{upload_url}?name={urllib.parse.quote(asset_name, safe='')}"
    req = urllib.request.Request(
        url, method="POST", data=open(path, "rb").read(),
        headers={
            "Authorization": f"Bearer {token_value}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "Content-Type": "application/octet-stream",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            if resp.status not in (200, 201):
                raise RuntimeError(f"upload {asset_name} -> HTTP {resp.status}")
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f"upload {asset_name} -> HTTP {exc.code}: {exc.read()[:200]}") from exc


import urllib.parse  # noqa: E402


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--compressed", type=Path, default=Path("/run/media/kenneth/Jump/portfolio-compressed"))
    parser.add_argument("--manifest", type=Path, default=Path("work/photography-gen/upload-manifest.json"))
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()

    files = sorted(
        (p for p in args.compressed.rglob("*") if p.is_file()),
        key=lambda p: natural_key(str(p.relative_to(args.compressed))),
    )
    entries = []
    for p in files:
        rel = p.relative_to(args.compressed)
        entries.append({"path": str(p), "asset": f"{slugify(str(rel.parent))}-{slugify(rel.stem)}{rel.suffix.lower()}"})
    print(f"local files: {len(entries)}")

    tok = token()
    manifest = {}
    for start in range(0, len(entries), CHUNK_SIZE):
        chunk = entries[start:start + CHUNK_SIZE]
        tag = f"{TAG_PREFIX}{start // CHUNK_SIZE + 1}"
        release_id, upload_url = ensure_release(tag, tok)
        have = existing_assets(release_id, tok)
        pending = [e for e in chunk if e["asset"] not in have]
        print(f"{tag}: {len(chunk)} assets, {len(have)} already uploaded, {len(pending)} pending")
        if pending:
            with ThreadPoolExecutor(max_workers=args.workers) as pool:
                list(pool.map(upload_one, [(Path(e["path"]), e["asset"], upload_url, tok) for e in pending]))
        after = existing_assets(release_id, tok)
        missing = [e["asset"] for e in chunk if e["asset"] not in after]
        if missing:
            raise RuntimeError(f"{tag}: {len(missing)} assets missing after upload, e.g. {missing[:3]}")
        manifest[tag] = {"release_id": release_id, "count": len(chunk),
                          "assets": [{"asset": e["asset"], "path": e["path"]} for e in chunk]}
        print(f"{tag}: verified {len(after)} assets")

    args.manifest.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"done: {len(manifest)} releases, {sum(v['count'] for v in manifest.values())} assets")


if __name__ == "__main__":
    main()
