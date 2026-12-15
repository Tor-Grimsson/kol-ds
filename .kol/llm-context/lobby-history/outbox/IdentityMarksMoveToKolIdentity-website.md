# IdentityMarksMoveToKolIdentity → kol-website

**Filed:** 2026-12-05 → **kol-website**
**Entry:** `~/dev/projects/kol-website/lobby/inbox/IdentityMarksMoveToKolIdentity.md`
**Ledger:** `~/dev/projects/kol-website/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by kol-website, 2026-12-05

## Why it went there
The identity marks leave `@kolkrabbi/kol-icons` for `@kolkrabbi/kol-identity` 0.1.0 (kol-branding, on npm); kol-icons keeps the names and `./identity/*` as aliases until 2027-01-04, then drops them. the site draws `kolkrabbi` and `monitor` by name in metric (`Cards.jsx:48`, `:217`, `Dashboard.jsx:288`, the last two the monitor app's mark used as a screen glyph), imports the identity files by path in eleven lines across record, web and the workshop, and `scripts/icons.mjs:21` resolves them from kol-icons; the switch is kol-website's code. The ticket also names the bases' new mark slots (kol-component 0.408.0, kol-workshop 0.50.0, kol-framework 0.77.0). Filed for plan-2026-12-05-brand-side-leaves-foundry-retires W5; ledger `docs/operations/01-release/04-retirements.md`, "The identity marks leave for kol-branding".

## What stays here
Nothing from this ticket. The publish is the user's step; dropping the alias after 2027-01-04 is the plan's own W5.2.

**Remainder here:** none

## ✅ RETURNED by kol-website — 2026-12-05

kol-identity 0.1.0 in metric, record and web; every `kol-icons/identity` import and `scripts/icons.mjs` read `kol-identity/svg/`; metric draws kolkrabbi.io through `IconIdentity` and `desktop` where it drew `monitor`. Builds green, `pnpm icons` 55 files, the set byte-identical. Entry: `~/dev/projects/kol-website/lobby/done/IdentityMarksMoveToKolIdentity.md`.

**Remainder here:** none
