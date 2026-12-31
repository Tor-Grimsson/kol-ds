# IdentityMarksMoveToKolIdentity → kol-mirror

**Filed:** 2026-12-05 → **kol-mirror**
**Entry:** `~/dev/projects/kol-mirror/lobby/archive/IdentityMarksMoveToKolIdentity.md`
**Ledger:** `~/dev/projects/kol-mirror/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** ⚫ `retired` 2026-12-30

## Why it went there
The identity marks leave `@kolkrabbi/kol-icons` for `@kolkrabbi/kol-identity` 0.1.0 (kol-branding, on npm); kol-icons keeps the names and `./identity/*` as aliases until 2027-01-04, then drops them. Mirror's `scripts/icons.mjs:4` copies from kol-icons' identity folder and the boot loader's graphic (`vite.config.js:19`) points into it; the switch is kol-mirror's code. The ticket also names the bases' new mark slots (kol-component 0.408.0, kol-workshop 0.50.0, kol-framework 0.77.0). Filed for plan-2026-12-05-brand-side-leaves-foundry-retires W5; ledger `docs/operations/01-release/04-retirements.md`, "The identity marks leave for kol-branding".

## What stays here
Nothing from this ticket. The drop was done 2026-12-05, not windowed: kol-icons 0.81.0 has no identity set; a dated note on the ticket says so (2026-12-05).

**Remainder here:** none

---

## ✅ RETURNED: 2026-12-30

⚫ `retired` in **kol-mirror**: the repo is retired (kol-monitor plan 29). The old names are still in its source, which no longer counts as a consumer.
**Remainder here:** none
