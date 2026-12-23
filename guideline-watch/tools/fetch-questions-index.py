#!/usr/bin/env python3
"""Replaces guideline-watch/questions-index.json with the one RCEM Revision publishes.

RCEM Revision writes guideline-index.json at each release (scripts/guideline-index.ts in
shakeymedic/frcem-osce-prep). It holds ids, topic labels and NICE codes, no question text.
If the download fails or looks wrong, the committed index is left alone and a warning is
printed, so the watch still runs. Usage: fetch-questions-index.py [url]
"""
import hashlib
import json
import pathlib
import sys
import urllib.request

URL = "https://rcemrevision.com/guideline-index.json"
HERE = pathlib.Path(__file__).resolve().parent.parent
FIELDS = {"id": str, "bank": str, "label": str, "codes": list, "old": list, "topics": list}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "emevidence-guideline-watch"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def check(new, current_count):
    """Raises ValueError unless `new` is a complete index."""
    if not isinstance(new, dict) or not isinstance(new.get("items"), list) or not isinstance(new.get("built"), str):
        raise ValueError("not a question index")
    items = new["items"]
    if len(items) != new.get("count"):
        raise ValueError(f"says {new.get('count')} items but holds {len(items)}")
    if len(items) < current_count * 0.8:
        raise ValueError(f"only {len(items)} items, against {current_count} in the committed index")
    for i in items:
        if not isinstance(i, dict) or not all(isinstance(i.get(k), t) for k, t in FIELDS.items()):
            raise ValueError("an item has a missing or wrong field")


def main():
    path = HERE / "questions-index.json"
    try:
        current = json.loads(path.read_text())
        new = fetch(sys.argv[1] if len(sys.argv) > 1 else URL)
        check(new, current["count"])
    except Exception as e:  # any failure: keep the committed index
        print(f"::warning::Could not use the live question index ({e}); using the committed one.")
        return
    topics = json.loads((HERE / "topics.json").read_text())["topics"]
    ours = hashlib.sha256("".join(f"{t['id']}\t{t['pattern']}\n" for t in topics).encode()).hexdigest()
    if new.get("topicsHash") != ours:
        print("::warning::topics.json differs from scripts/guideline-topics.json in frcem-osce-prep; copy it across.")
    rows = ",\n".join(json.dumps({k: i[k] for k in FIELDS}, separators=(",", ":")) for i in new["items"])
    path.write_text('{"built": %s, "count": %d, "items": [\n%s\n]}\n' % (json.dumps(new["built"]), new["count"], rows))
    print(f"Question index: {new['count']} items, built {new['built']}, from the live site.")


if __name__ == "__main__":
    main()
