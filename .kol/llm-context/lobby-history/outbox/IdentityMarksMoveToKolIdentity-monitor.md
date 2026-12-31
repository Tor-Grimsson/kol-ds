# IdentityMarksMoveToKolIdentity → kol-monitor

**Filed:** 2026-12-05 → **kol-monitor**
**Entry:** `~/dev/projects/kol-monitor/lobby/done/IdentityMarksMoveToKolIdentity.md`
**Ledger:** `~/dev/projects/kol-monitor/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-12-26: monitor depends on kol-identity 0.1.0 and `scripts/icons.mjs` copies from it.

## Why it went there
The identity marks leave `@kolkrabbi/kol-icons` for `@kolkrabbi/kol-identity` 0.1.0 (kol-branding, on npm); kol-icons keeps the names and `./identity/*` as aliases until 2027-01-04, then drops them. Monitor's `scripts/icons.mjs:8`, run on postinstall, copies from kol-icons' identity folder; the switch is kol-monitor's code. The ticket also names the bases' new mark slots (kol-component 0.408.0, kol-workshop 0.50.0, kol-framework 0.77.0). Filed for plan-2026-12-05-brand-side-leaves-foundry-retires W5; ledger `docs/operations/01-release/04-retirements.md`, "The identity marks leave for kol-branding".

## What stays here
Nothing from this ticket. The drop was done 2026-12-05, not windowed: kol-icons 0.81.0 has no identity set; a dated note on the ticket says so (2026-12-05).

**Remainder here:** none

## ✅ RETURNED — 2026-12-26

🟢 `closed` in **kol-monitor**: monitor depends on kol-identity 0.1.0 and `scripts/icons.mjs` copies from it.
