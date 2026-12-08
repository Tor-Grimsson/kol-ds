# Plan — validate pruned to the gates that earn their run

**Raised:** 2026-12-06, the user, after a gate was proposed that would have caught almost nothing. Points verbatim: "I really dont like hours spent doing some checks when we dont need it"; "how many very little scripts fire every time? 1, 10, 20, 50, 100?"
**Status:** DRAFT — 2026-12-06. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** never rm (a retired gate and its script go to `_local/retired/NNN-<what>/`); no git commands; a gate is kept for what it catches, not for what it might.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, the count read by script.

## What is true today (read 2026-12-06)

- `pnpm validate` (`scripts/validate-all.mjs`) runs 40 gates on every call; `scripts/` holds 68 files, 45 of them validate or check scripts. Agents run validate after every library or code pass.
- Nothing records what each gate has caught, so its value is unknown.

## W1 — Each gate, what it buys

### 1.1 — One line per gate
- Per gate: what it checks in one sentence, its run time, and whether it ever failed in the last month (session logs, phase logs and playbooks name the failures).
- Acceptance: 40 rows, each with a time in seconds and a caught / never-caught mark with its source.

### 1.2 — The cut
- A gate that never caught anything, or checks what another gate already checks, goes to `_local/retired/`. A slow gate that still catches things leaves the default run and runs on its own command.
- Acceptance: every gate left in `pnpm validate` has a "caught" mark; the full run's time before and after is written down.
