#!/usr/bin/env python3
"""Guideline watch for EM Evidence.

Checks NICE, RCUK, RCEM, JBDS and other UK sources for new or updated guidance,
compares what it finds with the last run (state file), and writes a Markdown
report that says which tools and RCEM Revision questions each change may affect.

Standard library only. Run from the repository root:

    python3 guideline-watch/watch.py --state STATE.json --report REPORT.md [--full]

--full also checks every NICE code cited by an RCEM Revision question (the
workflow does this on Mondays). The exit code is 0 whether or not anything
changed; the workflow reads the first line of the report summary file instead.
"""
import argparse
import datetime as dt
import gzip
import html
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
UA = "EMEvidenceGuidelineWatch/1.0 (+https://emevidence.org; daily check of public guidance pages)"
DELAY = 2.0          # seconds between requests to the same host (NICE asks for 1)
FAIL_ALERT = 3       # report a source once it has failed this many runs in a row
MAX_IDS = 12         # question ids listed per change before "and N more"
NICE_CODE = re.compile(r"\b(NG|CG|QS|TA|IPG|HTG|DG|MTG|PH)\s?(\d{1,4})\b")

HOST_GIVE_UP = 4     # after this many failed pages in a row on one host, skip that host for the rest of the run

_last_hit = {}
_host_fails = {}


def load_json(path, default):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return default


def fetch(url, tries=3):
    """Return (status, text, final_url). status is 'ok', 'blocked' or 'error: ...'."""
    host = urllib.parse.urlparse(url).netloc
    if _host_fails.get(host, 0) >= HOST_GIVE_UP:
        return "error: skipped (this site failed several times in a row this run)", "", url
    status, text, final = _fetch(url, host, tries)
    _host_fails[host] = 0 if status == "ok" else _host_fails.get(host, 0) + 1
    return status, text, final


def _fetch(url, host, tries):
    wait = DELAY - (time.time() - _last_hit.get(host, 0))
    if wait > 0:
        time.sleep(wait)
    last = "error: no attempt"
    for attempt in range(tries):
        _last_hit[host] = time.time()
        req = urllib.request.Request(url, headers={
            "User-Agent": UA,
            "Accept": "text/html,application/json;q=0.9,*/*;q=0.8",
            "Accept-Encoding": "gzip, deflate",
            "Accept-Language": "en-GB,en;q=0.8",
        })
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                raw = r.read()
                enc = r.headers.get("Content-Encoding", "")
                if enc == "gzip":
                    raw = gzip.decompress(raw)
                elif enc == "deflate":
                    raw = zlib.decompress(raw)
                text = raw.decode(r.headers.get_content_charset() or "utf-8", "replace")
                if "<title>Just a moment" in text[:3000]:
                    return "blocked", "", r.geturl()
                return "ok", text, r.geturl()
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 429, 503):
                body = e.read(4000).decode("utf-8", "replace")
                last = "blocked" if ("Just a moment" in body or e.code in (401, 403)) else f"error: HTTP {e.code}"
                if e.code == 403:
                    return last, "", url
            elif e.code == 404:
                return "error: HTTP 404 (page gone)", "", url
            else:
                last = f"error: HTTP {e.code}"
        except Exception as e:  # network reset, timeout, bad gzip
            last = f"error: {type(e).__name__}"
        if attempt < tries - 1:
            time.sleep(4 * (attempt + 1))
    return last, "", url


def page_text(markup):
    markup = re.sub(r"<(script|style)\b.*?</\1>", " ", markup, flags=re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", markup))).strip()


def nice_codes(text):
    return sorted({a + b for a, b in NICE_CODE.findall(text or "")})


# ---------------------------------------------------------------- impact map

class Impact:
    def __init__(self):
        self.topics = load_json(HERE / "topics.json", {"topics": []})["topics"]
        for t in self.topics:
            t["re"] = re.compile(t["pattern"], re.I)
        self.qindex = load_json(HERE / "questions-index.json", {"items": [], "built": "never"})
        self.by_code, self.by_topic = {}, {}
        for item in self.qindex["items"]:
            for c in item["codes"]:
                self.by_code.setdefault(c, []).append(item)
            for t in item["topics"]:
                self.by_topic.setdefault(t, []).append(item)
        self.nice_tools = {}

    def topics_for(self, text):
        return [t for t in self.topics if t["re"].search(text or "")]

    def assess(self, text, codes=(), tools=(), topic_ids=()):
        """Return a dict describing what a change may affect."""
        matched = {t["id"]: t for t in self.topics_for(text)}
        for tid in topic_ids:
            for t in self.topics:
                if t["id"] == tid:
                    matched[tid] = t
        tool_set = set(tools)
        for code in codes:
            tool_set.update(self.nice_tools.get(code, []))
        for t in matched.values():
            tool_set.update(t["tools"])
        cite = {}
        for code in codes:
            for item in self.by_code.get(code, []):
                cite[item["id"]] = item
        loose = {}
        for tid in matched:
            for item in self.by_topic.get(tid, []):
                if item["id"] not in cite:
                    loose[item["id"]] = item
        return {"topics": [t["label"] for t in matched.values()], "tools": sorted(tool_set),
                "cite": list(cite.values()), "loose": list(loose.values()), "codes": list(codes)}

    def relevant(self, a):
        return bool(a["tools"] or a["cite"])


def plural(n, word):
    return f"{n} {word}" + ("" if n == 1 else "s")


def bank_counts(items):
    counts = {}
    for i in items:
        counts[i["bank"]] = counts.get(i["bank"], 0) + 1
    return ", ".join(f"{n} {b}" for b, n in sorted(counts.items(), key=lambda x: -x[1]))


def impact_md(a):
    lines = []
    if a["topics"]:
        lines.append(f"  - Topics: {', '.join(a['topics'])}")
    if a["tools"]:
        lines.append(f"  - Tools to check: {', '.join('`' + t + '`' for t in a['tools'])}")
    if a["cite"]:
        ids = [i["id"] for i in a["cite"]]
        more = f" and {len(ids) - MAX_IDS} more" if len(ids) > MAX_IDS else ""
        lines.append(f"  - RCEM Revision items that cite {', '.join(a['codes'])}: **{len(ids)}** "
                     f"({bank_counts(a['cite'])}): {', '.join(ids[:MAX_IDS])}{more}")
    if a["loose"]:
        lines.append(f"  - RCEM Revision items that mention the topic (looser match, may not need changes): "
                     f"{len(a['loose'])} ({bank_counts(a['loose'])})")
    if not lines:
        lines.append("  - No tool or question matched. Probably not relevant, listed for completeness.")
    return "\n".join(lines)


# ---------------------------------------------------------------- checkers

def check_nice_code(code, prev):
    status, text, final = fetch(f"https://www.nice.org.uk/guidance/{code.lower()}")
    if status != "ok":
        return status, prev, []
    plain = page_text(text)
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    title = html.unescape(title.group(1)).split("|")
    title = [t.strip() for t in title if t.strip() and t.strip() not in ("Guidance", "NICE", "Overview")]
    pub = re.search(r"Published:\s*(\d{1,2} \w+ \d{4})", plain)
    upd = re.search(r"Last updated:\s*(\d{1,2} \w+ \d{4})", plain)
    rep = re.search(r"(This (?:guideline|guidance) has been (?:updated and replaced|replaced|withdrawn)[^.]{0,200})", plain)
    rep_text = re.sub(r"\s*Back to top\s*$", "", rep.group(1)).strip(" .") if rep else None
    data = {"title": title[0] if title else code, "published": pub.group(1) if pub else None,
            "updated": upd.group(1) if upd else None, "replaced": rep_text,
            "url": final}
    changes = []
    if prev:
        if data["updated"] and data["updated"] != prev.get("updated"):
            changes.append(f"Last updated changed from {prev.get('updated') or 'none'} to {data['updated']}")
        if data["replaced"] and not prev.get("replaced"):
            changes.append(f"Now says: \u201c{data['replaced']}\u201d")
        if data["published"] and prev.get("published") and data["published"] != prev["published"]:
            changes.append(f"Published date changed from {prev['published']} to {data['published']}")
    return "ok", data, changes


def check_nice_list(src, prev):
    status, text, _ = fetch(src["url"])
    if status != "ok":
        return status, prev, []
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', text, re.S)
    if not m:
        return "error: page layout changed (no data block)", prev, []
    try:
        docs = json.loads(m.group(1))["props"]["pageProps"]["results"]["documents"]
    except (KeyError, TypeError, json.JSONDecodeError):
        return "error: page layout changed (data block)", prev, []
    seen = set(prev.get("seen", [])) if prev else None
    entries, new = [], []
    for d in docs:
        ref = d.get("guidanceRef") or d.get("pathAndQuery") or ""
        key = f"{ref}|{d.get('lastUpdated') or d.get('publicationDate') or d.get('consultationEndDate') or ''}"
        title = re.sub(r"<[^>]+>", "", html.unescape(d.get("title") or ""))
        entry = {"key": key, "ref": ref, "title": title,
                 "type": ", ".join(d.get("niceGuidanceType") or d.get("niceDocType") or []),
                 "published": (d.get("publicationDate") or "")[:10], "updated": (d.get("lastUpdated") or "")[:10],
                 "consultation_end": (d.get("consultationEndDate") or "")[:10],
                 "url": urllib.parse.urljoin("https://www.nice.org.uk", d.get("pathAndQuery") or "")}
        entries.append(entry)
        if seen is not None and key not in seen:
            new.append(entry)
    keep = list(dict.fromkeys([e["key"] for e in entries] + list(prev.get("seen", []) if prev else [])))[:400]
    return "ok", {"seen": keep}, new


LINK = re.compile(r"""<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>(.*?)</a>""", re.S | re.I)


def check_links(src, prev):
    status, text, final = fetch(src["url"])
    if status != "ok":
        return status, prev, []
    want = re.compile(src["match"], re.I)
    skip = re.compile(src["exclude"], re.I) if src.get("exclude") else None
    links = {}
    for href, label in LINK.findall(text):
        url = urllib.parse.urljoin(final, html.unescape(href.strip()))
        url = url.split("?VersionId=")[0].rstrip("?")
        if not want.search(url) or (skip and skip.search(url)):
            continue
        name = page_text(label)[:160]
        if not name or name.lower() in ("download", "here", "pdf", "read more", "view"):
            name = urllib.parse.unquote(url.rstrip("/").rsplit("/", 1)[-1])
        links.setdefault(url, name)
    if not links:
        return "error: no matching links found (page layout may have changed)", prev, []
    if src.get("rolling"):
        return check_rolling(links, prev)
    changes = []
    if prev and "links" in prev:
        old = prev["links"]
        for url, name in links.items():
            if url not in old:
                changes.append(("added", name, url))
        for url, name in old.items():
            if url not in links:
                changes.append(("removed", name, url))
    return "ok", {"links": links}, changes


def check_rolling(links, prev):
    """For a page that lists only its newest documents (for example RCEM's newest 20).

    Older documents drop off the end as new ones are posted, and can come back on,
    so a link leaving the list is not news. Every link ever listed is kept in
    'seen': only a link never seen before is reported as added. A link that drops
    off is reported as removed only if the file itself is gone from its address.
    """
    prev = prev or {}
    seen = dict(prev.get("seen") or prev.get("links") or {})
    changes = []
    # Moving an old 'links' state over to 'seen': it only knows the last list, so an
    # older document coming back onto the list would look new. That one time, only
    # report documents uploaded in the last two months (WordPress upload folder).
    moving = "seen" not in prev
    cutoff = (dt.date.today() - dt.timedelta(days=62)).strftime("%Y/%m")
    if seen:  # nothing to compare with on a source's very first run
        for url, name in links.items():
            if url not in seen:
                m = re.search(r"/uploads/(\d{4}/\d{2})/", url)
                if moving and m and m.group(1) < cutoff:
                    continue
                changes.append(("added", name, url))
        for url, name in (prev.get("links") or {}).items():
            if url not in links and url_gone(url):
                changes.append(("removed", name, url))
    seen.update(links)
    return "ok", {"links": links, "seen": seen}, changes


def url_gone(url):
    """True only if the document answers 404 or 410. Any other answer, or no answer,
    counts as still there, so a slow or blocked site never raises a false alarm."""
    host = urllib.parse.urlparse(url).netloc
    wait = DELAY - (time.time() - _last_hit.get(host, 0))
    if wait > 0:
        time.sleep(wait)
    _last_hit[host] = time.time()
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=25):
            return False
    except urllib.error.HTTPError as e:
        return e.code in (404, 410)
    except Exception:
        return False


def check_govuk(src, prev):
    status, text, _ = fetch("https://www.gov.uk/api/content/" + src["path"])
    if status != "ok":
        return status, prev, []
    try:
        d = json.loads(text)
    except json.JSONDecodeError:
        return "error: bad JSON", prev, []
    data = {"title": d.get("title"), "updated": d.get("public_updated_at"),
            "note": ((d.get("details") or {}).get("change_history") or [{}])[0].get("note")}
    changes = []
    if prev and prev.get("updated") and data["updated"] != prev["updated"]:
        changes.append(f"GOV.UK updated {data['updated'][:10]} (was {prev['updated'][:10]})"
                       + (f": \u201c{data['note']}\u201d" if data.get("note") else ""))
    return "ok", data, changes


def check_govuk_search(src, prev):
    status, text, _ = fetch(src["url"])
    if status != "ok":
        return status, prev, []
    try:
        results = json.loads(text)["results"]
    except (json.JSONDecodeError, KeyError):
        return "error: bad JSON", prev, []
    seen = set(prev.get("seen", [])) if prev else None
    new = []
    for r in results:
        if seen is not None and r["link"] not in seen:
            new.append({"title": r.get("title", ""), "url": "https://www.gov.uk" + r["link"],
                        "date": (r.get("public_timestamp") or "")[:10]})
    keep = list(dict.fromkeys([r["link"] for r in results] + list(prev.get("seen", []) if prev else [])))[:300]
    return "ok", {"seen": keep}, new


def check_text_date(src, prev):
    status, text, _ = fetch(src["url"])
    if status != "ok":
        return status, prev, []
    m = re.search(src["pattern"], page_text(text))
    if not m:
        return "error: date not found (page layout may have changed)", prev, []
    data = {"date": m.group(1)}
    changes = []
    if prev and prev.get("date") and prev["date"] != data["date"]:
        changes.append(f"Date on the page changed from {prev['date']} to {data['date']}")
    return "ok", data, changes


# ---------------------------------------------------------------- main run

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--state", required=True)
    ap.add_argument("--report", required=True)
    ap.add_argument("--full", action="store_true", help="also check every NICE code cited by a question")
    ap.add_argument("--publish", action="store_true",
                    help="write the report from everything found since the last published report, then clear it")
    ap.add_argument("--only", help="comma-separated source ids (testing)")
    args = ap.parse_args()

    today = dt.date.today().isoformat()
    cfg = load_json(HERE / "sources.json", {})
    state = load_json(args.state, {"sources": {}, "nice": {}})
    first_run = not state.get("sources") and not state.get("nice")
    imp = Impact()
    imp.nice_tools = cfg.get("nice", {}).get("daily", {})

    relevant, other, unreached, recovered = [], [], [], []

    def note_status(key, label, status, store):
        rec = store.setdefault(key, {})
        if status == "ok":
            if rec.pop("alerted", False):
                recovered.append(label)
            rec["fails"] = 0
            rec["last_ok"] = today
        else:
            rec["fails"] = rec.get("fails", 0) + 1
            rec["last_error"] = status
            # one bad day is usually a blip, so wait for FAIL_ALERT runs in a row (except on the first run)
            if not rec.get("alerted") and (rec["fails"] >= FAIL_ALERT or first_run):
                rec["alerted"] = True
                unreached.append((label, status, rec.get("last_ok")))
        rec["checked"] = today
        print(f"{label}: {status}", flush=True)
        return rec

    # 1. listing pages and document pages
    for src in cfg.get("sources", []):
        if args.only and src["id"] not in args.only.split(","):
            continue
        kind = src["kind"]
        rec = state["sources"].get(src["id"], {})
        prev = rec.get("data")
        fn = {"nice_list": check_nice_list, "links": check_links, "govuk": check_govuk,
              "govuk_search": check_govuk_search, "text_date": check_text_date}[kind]
        status, data, changes = fn(src, prev)
        rec = note_status(src["id"], src["label"], status, state["sources"])
        if status == "ok":
            rec["data"] = data
        base_tools, base_topics = src.get("tools", []), src.get("topics", [])
        for ch in changes:
            if kind in ("nice_list",):
                text = f"{ch['title']} {ch['ref']}"
                codes = nice_codes(ch["ref"])
                a = imp.assess(text, codes)
                when = (f"consultation ends {ch['consultation_end']}" if ch.get("consultation_end")
                        else f"published {ch['published']}, last updated {ch['updated']}")
                head = f"**{ch['ref']}** [{ch['title']}]({ch['url']}) ({ch['type']}; {when}). Source: {src['label']}"
            elif kind == "links":
                how, name, url = ch
                text = f"{name} {urllib.parse.unquote(url)}"
                codes = nice_codes(text)
                a = imp.assess(text, codes, base_tools, base_topics)
                head = f"{src['label']}: document **{how}**: [{name}]({url})"
                if how == "removed" and src.get("rolling"):
                    head += " (the file itself is no longer at its address, so it has probably been withdrawn or replaced; check the added links on the same page)"
                elif how == "removed":
                    head += " (a removed link often means a newer version replaced it; check the added links on the same page)"
            elif kind == "govuk_search":
                # Only the article title decides relevance: most safety updates touch no tool.
                a = imp.assess(ch["title"])
                head = f"{src['label']} ({ch['date']}): [{ch['title']}]({ch['url']})"
            else:
                a = imp.assess(src["label"], (), base_tools, base_topics)
                head = f"[{src['label']}]({src.get('url') or 'https://www.gov.uk/' + src['path']}): {ch}"
            (relevant if imp.relevant(a) else other).append((head, a))

    # 2. individual NICE guidance pages
    codes = dict.fromkeys(cfg.get("nice", {}).get("daily", {}))
    if args.full or first_run:
        for c in sorted(imp.by_code):
            codes.setdefault(c, None)
    if args.only:
        codes = {c: None for c in args.only.split(",") if NICE_CODE.fullmatch(c)}
    replaced_now = []
    for code in codes:
        rec = state["nice"].get(code, {})
        status, data, changes = check_nice_code(code, rec.get("data"))
        rec = note_status(code, f"NICE {code}", status, state["nice"])
        if status == "ok":
            rec["data"] = data
            if data.get("replaced") and imp.by_code.get(code):
                replaced_now.append((code, data))
        for ch in changes:
            a = imp.assess(data.get("title", ""), [code])
            head = f"**NICE {code}** [{data.get('title')}]({data.get('url')}): {ch}"
            (relevant if imp.relevant(a) else other).append((head, a))

    # 3. add today's findings to the list waiting for the next report
    pend = state.setdefault("pending", {"relevant": [], "other": [], "unreached": [], "recovered": []})
    for head, a in relevant:
        pend["relevant"].append({"found": today, "head": head, "impact": impact_md(a)})
    for head, a in other:
        pend["other"].append({"found": today, "head": head})
    for label, status, last_ok in unreached:
        pend["unreached"].append({"found": today, "label": label, "status": status, "last_ok": last_ok})
    for label in recovered:
        pend["recovered"].append({"found": today, "label": label})
    state["last_run"] = today
    if args.full or first_run:
        state["last_run_full"] = today

    publish = args.publish or first_run
    out = []
    if first_run:
        out.append("This is the first run of the guideline watch. It has recorded what every source shows today, "
                   "so from now on it reports anything new or changed. Nothing below is a new change.\n")
        n_ok = sum(1 for r in list(state["sources"].values()) + list(state["nice"].values()) if r.get("fails", 0) == 0)
        out.append(f"Sources read today: {n_ok} of {len(state['sources']) + len(state['nice'])} "
                   f"({len(state['nice'])} NICE guidance pages, {len(state['sources'])} other pages).\n")
    else:
        since = state.get("last_published") or "the first run"
        out.append(f"Everything the daily checks found since {since}.\n")
    if pend["relevant"]:
        out.append("## New or changed guidance that may affect your tools or questions\n")
        for f in pend["relevant"]:
            out.append(f"- {f['head']} (found {f['found']})\n{f['impact']}")
        out.append("")
    replaced_key = sorted(f"{c}:{i['id']}" for c, _ in replaced_now for i in imp.by_code[c])
    show_replaced = bool(replaced_now) and (first_run or (args.full and publish and replaced_key != state.get("replaced_cited")))
    if args.full or first_run:  # only a full run checks every cited code, so only it updates the list
        state["replaced_cited_now"] = replaced_key
    if show_replaced:
        out.append("## RCEM Revision items that cite NICE guidance NICE has since replaced or withdrawn\n")
        out.append("Some of these citations may be deliberate (for example, saying a guideline replaced an older one). "
                   "Each needs a quick look rather than a change.\n")
        for code, data in replaced_now:
            items = imp.by_code[code]
            ids = [i["id"] for i in items]
            more = f" and {len(ids) - MAX_IDS} more" if len(ids) > MAX_IDS else ""
            out.append(f"- **NICE {code}** [{data['title']}]({data['url']}): \u201c{data['replaced']}\u201d\n"
                       f"  - Cited by {plural(len(ids), 'item')} ({bank_counts(items)}): {', '.join(ids[:MAX_IDS])}{more}")
        out.append("")
    if pend["other"]:
        out.append("<details><summary>Other new NICE or MHRA items with no matching tool or question "
                   f"({len(pend['other'])})</summary>\n")
        for f in pend["other"]:
            out.append(f"- {f['head']} (found {f['found']})")
        out.append("\n</details>\n")
    if pend["unreached"]:
        out.append("## Sources the watch could not read\n")
        for f in pend["unreached"]:
            when = f"; last read {f['last_ok']}" if f.get("last_ok") else ""
            out.append(f"- {f['label']}: {f['status']} (since {f['found']}{when})")
        out.append("\nThe watch does not try to get past blocks. A source that blocks automated checks "
                   "(for example a Cloudflare check) needs a person, or the monthly check, to look.\n")
    if pend["recovered"]:
        out.append("## Sources readable again\n")
        out.extend(f"- {f['label']} (from {f['found']})" for f in pend["recovered"])
        out.append("")
    if not any(pend.values()) and not first_run:
        out.append("Nothing new or changed this week.\n")
    out.append(f"---\nQuestion index built {imp.qindex.get('built')} ({len(imp.qindex['items'])} items). "
               f"Report written {today}. Matches are made by guideline code and keyword, so they show where to "
               "look, not what must change. Every clinical change still needs a clinician's sign-off.")
    n_rel = len(pend["relevant"])
    title = ("Guideline watch: first run" if first_run else
             f"Guideline watch, week to {today}: {n_rel} change(s) that may affect tools or questions" if n_rel
             else f"Guideline watch, week to {today}: nothing affecting tools or questions")
    # an issue is opened only when something may matter; an empty week is logged, not sent
    has_news = publish and bool(first_run or pend["relevant"] or pend["unreached"] or pend["recovered"] or show_replaced)
    if publish:
        state["last_published"] = today
        if state.get("replaced_cited_now") is not None:
            state["replaced_cited"] = state.pop("replaced_cited_now")
        state["pending"] = {"relevant": [], "other": [], "unreached": [], "recovered": []}
    Path(args.state).write_text(json.dumps(state, indent=1, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")
    Path(args.report).write_text("\n".join(out) + "\n", encoding="utf-8")
    summary = {"has_news": has_news, "published": publish, "relevant": n_rel, "other": len(pend["other"]),
               "unreached": len(pend["unreached"]), "title": title}
    Path(args.report).with_suffix(".json").write_text(json.dumps(summary) + "\n", encoding="utf-8")
    print(json.dumps(summary))


if __name__ == "__main__":
    sys.exit(main())
