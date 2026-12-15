# The kolbox prompt's field sets its words in mono

**Staged:** 2026-11-29 · from a kol-fxr session (plan 77 2.2)
**Change:** `ModalPrompt` and the form prompt in kol-component `molecules/Modal.jsx`: pass `text` on their kolbox `Input`

---

## The problem, in one case
fxr's Write opens `useModal().prompt` for Folder › New folder… ("Folder name"). The prompt's title and buttons are in the sans, its field's placeholder and typed name in JetBrains Mono 12, because the prompt renders a kolbox `Input` at `sm` without `text`, and `sm` without `text` is the value field (KolboxInputPlainTextField, kol-component 0.382.0). The user, 2026-11-28, on his shot of it: the placeholder in mono where nothing else in the window is. A prompt asks for words (a name), never a number. Measured in fxr, 2026-11-29: Write's prompt and the Editor's Save as prompt are the same part, 480 by 120, field 24 high, 0 px apart; only the type is wrong.

## The fix
- The prompt's and the form prompt's kolbox `Input` take `text`, so the value and placeholder are the sans 11 / 16.

## Rejected alternative
fxr restyling the field from outside (a rule on the DS's class): the line in fxr's `src/ownership.check.mjs` forbids it, and every app's prompt has the same fault.

## Definition of done
- [ ] a kolbox prompt's placeholder and typed value are Inter 11 / 16
- [ ] a value field elsewhere at `sm` is unchanged (mono)
- [ ] the version is named in the return, so fxr can bump

## ✅ RESOLUTION — 2026-11-29 · kol-component@0.390.0

useModal().prompt and the form prompt pass text on their Input, so in the kolbox theme the placeholder and typed value are Inter 11 / 16; a value field at sm elsewhere stays mono. Needs kol-theme 0.236.0.

**Remainder here:** none — kol-fxr bump kol-component@0.390.0 and kol-theme@0.236.0.

