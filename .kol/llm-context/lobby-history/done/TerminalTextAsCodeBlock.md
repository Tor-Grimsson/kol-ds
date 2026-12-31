# kol-terminal's text takes CodeBlock's size and line

**Staged:** 2026-12-31, from a kol-website session, on his word
**Change:** 14px at 1.6 in `packages/terminal/kol-terminal.css`, in place of 13px at 1.45

---

## What is there

| Part | Size | Line height | Where |
|---|---|---|---|
| kol-terminal | 13px | 1.45 | `packages/terminal/kol-terminal.css` lines 22 and 23 |
| CodeBlock, `md` | 14px | 1.6 | kol-theme `kol-components-molecules.css`, `.kol-codeblock` |

13px is not one of KOL's mono sizes (8, 10, 12, 14, 16, 20).

## The ask

kol-terminal's text is the same as CodeBlock's: 14px at 1.6.

## Other lines in the same file that follow the 13px

- Lines 140 and 159, `.kol-tui-banner` and `.kol-tui-art`: `min(13px, ...)` caps their letters at the old size.
- Line 183, `.kol-terminal-window-aside`: `line-height: 18px`.

The window's own sizes (11px and 16px, lines 181, 182 and 206) are a separate choice and are not part of this ask.

## Who else has it

kol-website `apps/cli` draws its terminal with its own CSS and is already at 14px and 1.6.

## Closes when

A kol-terminal version ships with its text at 14px and 1.6.

## ✅ RESOLUTION: 2026-12-31

The text is 14 on 1.6 (22.4 measured), caps 14, the aside 19. Size `s` went from 44rem to 45rem to hold 80 columns.

Shipped in kol-terminal 0.12.0, kol-theme 0.319.0.
