#!/usr/bin/env python3
"""Verify uploaded release assets against the catalog.

Checks that every catalog URL maps to an uploaded release asset, that no
unexpected assets exist, and that a deterministic sample of public URLs
returns HTTPS 200.
"""

import argparse
import json
import subprocess
import urllib.request
from pathlib import Path

REPO = "kennethjyang/kennethjyang.github.io"


def gh(*args):
    result = subprocess.run(["gh", *args], capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f"gh {' '.join(args)} failed: {result.stderr.strip()[:300]}")
    return json.loads(result.stdout)

def release_assets(tag):
    # Paginated REST listing is authoritative; `gh release view --json assets`
    # truncates the embedded asset list.
    token = subprocess.run(["gh", "auth", "token"], capture_output=True, text=True).stdout.strip()
    def api(path):
        req = urllib.request.Request(
            "https://api.github.com" + path,
            headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json"},
        )
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.load(resp)
    release_id = api(f"/repos/{REPO}/releases/tags/{tag}")["id"]
    names, page = set(), 1
    while True:
        batch = api(f"/repos/{REPO}/releases/{release_id}/assets?per_page=100&page={page}")
        if not batch:
            break
        names.update(a["name"] for a in batch)
        if len(batch) < 100:
            break
        page += 1
    return names


def head(url):
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.status


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--catalog-dir", type=Path, default=Path("src/content/photography"))
    parser.add_argument("--sample-every", type=int, default=500)
    args = parser.parse_args()

    catalog_urls = []
    for catalog in sorted(args.catalog_dir.glob("*.json")):
        doc = json.loads(catalog.read_text())
        for collection in doc["collections"]:
            for media in collection["media"]:
                catalog_urls.append(media["url"])
    print(f"catalog URLs: {len(catalog_urls)} (unique: {len(set(catalog_urls))})")

    by_tag = {}
    for url in catalog_urls:
        tag = url.split("/download/")[1].split("/")[0]
        by_tag.setdefault(tag, set()).add(url.rsplit("/", 1)[-1])

    missing, extra = [], []
    for tag in sorted(by_tag, key=lambda t: int(t.split("-")[-1])):
        uploaded = release_assets(tag)
        print(f"{tag}: catalog {len(by_tag[tag])} vs uploaded {len(uploaded)}")
        missing.extend(sorted(by_tag[tag] - uploaded))
        extra.extend(sorted(uploaded - by_tag[tag]))
    print(f"missing from releases: {len(missing)} {missing[:5]}")
    print(f"extra in releases: {len(extra)} {extra[:5]}")

    sample = sorted(set(catalog_urls))[:: args.sample_every]
    failures = []
    for url in sample:
        try:
            status = head(url)
            if status != 200:
                failures.append((url, status))
        except Exception as exc:  # noqa: BLE001 - report and continue sampling
            failures.append((url, str(exc)[:120]))
    print(f"HEAD sample: {len(sample)} checked, {len(failures)} failures {failures[:5]}")
    if missing or extra or failures or len(catalog_urls) != len(set(catalog_urls)):
        raise SystemExit(1)
    print("verification passed")


if __name__ == "__main__":
    main()
