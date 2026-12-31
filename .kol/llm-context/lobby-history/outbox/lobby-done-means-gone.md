# A finished ticket leaves the lobby, and the lobby tool checks it → dotfiles

**Filed:** 2026-12-15 → **dotfiles**
**Entry:** `~/.dotfiles/lobby/inbox/lobby-done-means-gone.md`
**Ledger:** `~/.dotfiles/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🔵 `filed` 2026-12-15

## Why it went there
`bin/lobby` owns the lint and the watch. This lobby was cleared 2026-12-15 (plan-2026-12-15-folio-host-pages W4); the tool has to keep it that way, here and in every other repo.

**Remainder here:** none

## ✅ RETURNED — 2026-12-30 · bin/lobby

`lobby --lint` fails on a finished row in a Queue and a finished receipt in `outbox/`. The watch finds a ticket in `lobby-history/` and says `done`, not `gone`. The closing step is in `02-lifecycle.md` law 2, the closing skills and `bin/lobby-close`, which does the move. A clean ledger passes the lint; kol-ds-ui's own does not, because finished work is back in it.

**Remainder here:** clear the 6 finished rows and 16 finished receipts `lobby --lint` finds in kol-ds-ui

## Done here: 2026-12-30

The 6 finished rows, the 21 tickets in `done/` and the finished receipts are in `.kol/llm-context/lobby-history/` (plan-2026-12-30 1.3).

**Remainder here:** none, done 2026-12-30
