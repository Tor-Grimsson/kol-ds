# FolioDemoOwnCorpus: the Folio demo on made-up documents

**Staged:** 2026-12-17
**From:** kol-website
**About:** `apps/folio/src/fixture/`
**Priority:** first in the queue, on the user's go ("sure /g on plan", 2026-12-17)

## Ask
`apps/folio/src/fixture/data/` was carried over from a consumer app. Replace all of it with made-up documents written for the demo, and let no consumer's files back in.

## What the new corpus needs
- Every shelf, book rule, language pair, duplicate and file format the demo shows today, so no screen loses its example. About 60 documents is enough; the count is not the point.
- One made-up person and studio throughout: resume, letters, portfolio, timeline, business texts.
- `brand.js`, `client.js`, `overrides.json`, `duplicates.json` and `data/records/*.json` point at the same made-up names and at pictures that are the demo's own.
- The old folder goes to `_local/retired/`, which is not tracked.

## Done when
- 0 files under `apps/folio/src/fixture` are byte-identical to a file in kol-website's `apps/record/data`.
- Every place in the demo opens with 0 page errors, and the docs' Folio pictures are retaken from it.
- The same check passes on `_local/`-free paths elsewhere in the repo, the docs' pictures included.

## Note
Do not describe the old files in commits, changelogs or docs. Questions go to the user directly.
