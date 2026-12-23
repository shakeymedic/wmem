# Guideline watch

A daily check for new or updated UK guidance, which says which EM Evidence tools and
which RCEM Revision questions each change may affect. It runs on GitHub Actions
(`.github/workflows/guideline-watch.yml`) and needs no secrets or paid services.

## What it does

- **Every day (05:17 UTC)** it reads about 30 pages and the NICE guidelines that the
  tools rely on, and compares them with the last run:
  - NICE's "latest published or updated" list and its "in consultation" list (so
    draft changes show up before they are final);
  - NICE guidance pages for the watched codes (Published, Last updated, and any
    "replaced by" or "withdrawn" notice);
  - the RCUK 2025 guideline chapters (a new algorithm PDF file name means a new version);
  - RCEM clinical standards, best practice guidance, safety flashes and exam packs;
  - JBDS documents (via Diabetes UK, see "Known gaps"), DAS, BTS, RCOG Green-top,
    RCR paediatric trauma, Partners in Paediatrics, SPS IV paracetamol;
  - GOV.UK pages (DVLA fitness to drive, UKHSA tetanus and rabies, Green Book, STATS19)
    and the MHRA Drug Safety Update and medical safety alerts.
- **On Mondays** it also checks every NICE guideline cited by an RCEM Revision question
  (about 130), then writes one report covering the whole week and opens a GitHub issue
  labelled `guideline-watch`, assigned to `shakeymedic`. A week with nothing that matches
  a tool or question opens no issue.
- Each finding lists the topics it matched, the tools to check, the RCEM Revision items
  that **cite** that guideline by code (strong match, with ids), and a count of items
  that only **mention** the topic (loose match, often no change needed).
- It also lists RCEM Revision items that still cite NICE guidance that NICE has since
  replaced or withdrawn, whenever that list changes. A code named only as the old
  guideline ("NG253, which replaced NG51", "HTG552 (formerly DG40)") is not counted as a
  citation; the index keeps such codes under `old`.

Matching is by guideline code and keyword. It shows where to look, not what must
change, and every clinical change still needs a clinician's sign-off.

## Files

| File | What it is |
|---|---|
| `watch.py` | The check (Python standard library only) |
| `sources.json` | The pages watched. Add a source by copying a similar entry |
| `topics.json` | Topic keywords and the tool ids (from `tools.js`) each topic covers |
| `questions-index.json` | For each RCEM Revision item: id, bank, label, NICE codes cited and topics matched. No question text |
| `tools/build-questions-index.sh` | Rebuilds the index from a clone of `shakeymedic/frcem-osce-prep` |

The state (what each source showed last time, and findings waiting for Monday's report)
lives on the `guideline-watch-state` branch, so daily runs don't touch `main` or start a
Netlify deploy. `netlify.toml` keeps this folder off the public site.

## Running it

- **Now, by hand:** Actions → Guideline watch → Run workflow. Tick "publish" to get a
  report and issue straight away instead of waiting for Monday, and "full" to include
  every cited NICE guideline.
- **Locally:** `python3 guideline-watch/watch.py --state /tmp/state.json --report /tmp/report.md --full --publish`
  (the first run with an empty state records a baseline and reports no changes).
- **After new questions or stations are merged, or after editing `topics.json`:**
  `guideline-watch/tools/build-questions-index.sh /path/to/frcem-osce-prep`, then commit
  `questions-index.json`. The frcem repo is private, so Actions can't rebuild it alone,
  unless the optional `FRCEM_DEPLOY_KEY` secret is set: then each run rebuilds the index
  from the live question bank first (the key is a read-only deploy key on
  `shakeymedic/frcem-osce-prep`; its private half is the secret in this repo).

## Known gaps

- **JBDS's own site (abcd.care) and BSPED** answer automated requests with a Cloudflare
  check, so they can't be read. The watch does not try to get past it. JBDS documents are
  followed through Diabetes UK's copy, which may lag JBDS. The monthly app check (run by
  Claude) covers both by hand.
- **BNF, BNFc and TOXBASE** need a login or are geo-blocked, so they are not watched.
- NICE's latest list only shows the 10 most recent items, so on a day with more than 10
  NICE publications, the oldest may be missed by that list. Guidelines the tools and
  questions cite are still caught by their own page checks (daily for the watched codes,
  weekly for every cited code).
- The tool links come from `topics.json` and the curated list in the monthly check's
  watchlist, not from reading each tool's code, so a tool that covers a topic but isn't
  listed won't be named.
