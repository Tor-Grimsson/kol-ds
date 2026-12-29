---
title: TG fonts woff2
type: log
status: active
created: 2026-12-06
updated: 2026-12-06
description: TG fonts served from the Glyphs export
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-06-folio-in-kolbox|Folio in kolbox]]"
  - "[[2026-12-06-validate-green|Validate green]]"
---

# TG fonts woff2

**Run:** 2026-12-06. **Plan:** `.kol/llm-context/plan-2026-12-06-tg-fonts-woff2.md`. **State:** published kol-theme 0.259.0.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | The four woff2 copied from `kol-foundry/tg-collection/web/`; the three hand-copied ttf to `_local/trash/_fonts/156-tg-ttf/` | `cmp` equal; sha256 first 12 equal to each ledger hash |
| 1.2 | The seven TG `@font-face` rules load woff2 first, the ttf after it | the showcase requests only woff2; three headings the same width as with the old ttf |
| 1.3 | Each TG Rot face has its italic twin from `TGRotItalicVF.woff2` | `TG Rot italic` loaded |
| 2.1 | `03-typography.md` § Font files: the export, its folders, each file's date and hash; the theme README and `15-type-ramp.md` point at it | `tg-collection` named in all three |
| 2.2 | The repos that serve the fonts, the command that lists them, the steps when the export changes | the list equals the command's output |
| 3.1 | kol-theme 0.259.0 | published |
| 3.2 | TgFontsServedAsTtf closed; a woff2 ticket to kol-fxr, kol-atlas, kol-hq and kol-branding | receipts in `lobby/outbox/` |
