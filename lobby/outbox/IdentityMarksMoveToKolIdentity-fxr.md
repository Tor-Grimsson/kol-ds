# IdentityMarksMoveToKolIdentity → kol-fxr

**Filed:** 2026-12-05 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/inbox/IdentityMarksMoveToKolIdentity.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by kol-fxr, 2026-12-06

## Why it went there
The identity marks leave `@kolkrabbi/kol-icons` for `@kolkrabbi/kol-identity` 0.1.0 (kol-branding, on npm); kol-icons keeps the names and `./identity/*` as aliases until 2027-01-04, then drops them. fxr draws its mark by name from kol-icons' identity set in three places (`src/editor/ui/HomeRail.jsx:140`, `:144`, `src/editor/pages/Home.jsx:619`) and its two scripts copy from kol-icons' identity folder (`scripts/icons.mjs:5`, `scripts/mac-icon.mjs:7`); the switch is kol-fxr's code. The ticket also names the bases' new mark slots (kol-component 0.408.0, kol-workshop 0.50.0, kol-framework 0.77.0). Filed for plan-2026-12-05-brand-side-leaves-foundry-retires W5; ledger `docs/operations/01-release/04-retirements.md`, "The identity marks leave for kol-branding".

## What stays here
Nothing from this ticket. The drop was done 2026-12-05, not windowed: kol-icons 0.81.0 has no identity set; a dated note on the ticket says so (2026-12-05).

**Remainder here:** none

## ✅ RETURNED by kol-fxr — 2026-12-06

kol-identity 0.1.0 with kol-icons 0.81.0 in one bump; the three marks draw through `IconIdentity` with `kol-icon-hairline shrink-0`, and `scripts/icons.mjs` and `scripts/mac-icon.mjs` read `kol-identity/src/kol-icon-set-identity/fxr/`. Icons byte-identical, gates green, walked `vite preview` with 0 console messages. Entry: `~/dev/projects/kol-fxr/lobby/done/IdentityMarksMoveToKolIdentity.md`.

**Remainder here:** none
