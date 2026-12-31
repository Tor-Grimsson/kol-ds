---
component: WindowNew
source: packages/component/src/organisms/WindowNew.jsx
staged: 2026-12-21
status: draft
deps: []
---

# WindowNewPerKind

## Purpose
WindowNew shows Transparent background for every kind, and kol-fxr's Labs kind has no ground to make transparent, so the switch does nothing there (found by review, 2026-12-21).

## The change
A kind may switch the row off: `kinds: [{ key, label, transparent: false }]`. With `transparent: false` on the shown kind the row is not drawn and `onCreate` gets `transparent: false`.

## Done when
- [ ] The row is hidden on a kind with `transparent: false`; other kinds unchanged.
- [ ] Published; the version returned to kol-fxr.

## ✅ RESOLUTION — 2026-12-21 · kol-component@0.462.1

WindowNew takes transparent: false on a kind: the Transparent background row is not drawn for it and onCreate gets transparent: false; other kinds unchanged. Published in kol-component 0.462.1.

**Remainder here:** none — kol-fxr bump kol-component@0.462.1.

