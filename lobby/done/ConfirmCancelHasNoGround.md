# Modal confirm: the cancel button has no ground

**Staged:** 2026-12-02 · from a kol-fxr session (plan 79 3.2, the user's phone review)
**Change:** `packages/component/src/molecules/Modal.jsx`, the prompt/confirm footer (line 221)

---

## The problem
The user, on fxr's phone, IMG_3235: *"restore 'new file' doesnt have a button bg."* The confirm footer draws cancel as `<Button tone="ghost" size="sm">`, so "New file" is bare text beside a filled "Restore". Here cancel is a real second choice (it starts a new file), not a dismiss, and reads as a label, not a button.

## The fix
- The footer's cancel button takes a ground: the secondary button (or whichever tone the DS keeps for a second action), beside the inverted OK.
- It applies to every `confirm`/`prompt`/`form`, so one change; or, if the DS keeps ghost as the default, a `cancelTone` option on `confirm`.

## Acceptance
- In `ModalAskHost`, `confirm('…', { okLabel: 'Restore', cancelLabel: 'New file' })` draws "New file" with a non-transparent computed background, kolbox variant included.

## ✅ RESOLUTION — 2026-12-02 · 0.395.0

Confirm/prompt/form cancel now tone=secondary (Modal.jsx:221) — a grounded second action in every theme; kol-component 0.395.0 live.

**Remainder here:** none — kol-fxr bump 0.395.0.

