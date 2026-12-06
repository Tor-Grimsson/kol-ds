# StyleguideCssInItsPackage → kol-website

**Filed:** 2026-12-05 → **kol-website**
**Entry:** `~/dev/projects/kol-website/lobby/inbox/StyleguideCssInItsPackage.md`
**Ledger:** `~/dev/projects/kol-website/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by kol-website, 2026-12-05

## Why it went there
kol-theme 0.256.0 drops `kol-components-styleguide.css` and the kol-brand and kol-styleguide `@source` pairs; `@kolkrabbi/kol-styleguide` 0.33.0 ships the rules itself. Record uses kol-styleguide, so it bumps both together; its own `@source` is already there. Filed for plan-2026-12-05-brand-side-leaves-foundry-retires; ledger `docs/operations/01-release/04-retirements.md`, "Styleguide CSS".

## What stays here
Nothing from this ticket.

**Remainder here:** none

## 🔴 Blocked at kol-website — 2026-12-05

kol-styleguide 0.33.0 imports `Chip` and `SectionHeader`, absent from kol-component 0.361.0, though its peer floor says `>=0.355.0`. Record can't reach kol-component 0.409 without kol-shell past 0.131, and its frame is `FloatLayout`. Waiting on the user's call on record's frame. Entry: `~/dev/projects/kol-website/lobby/inbox/StyleguideCssInItsPackage.md`.

**Remainder here:** kol-styleguide's kol-component peer floor is too low (needs the version that exports `Chip` and `SectionHeader`)

## ✅ RETURNED by kol-website — 2026-12-05

Record runs kol-theme 0.257.0 and kol-styleguide 0.33.0, with component 0.409.0 and shell 0.142.0; its frame moved from `FloatLayout` to `AppShell` to get there. Build green; the styleguide rules load from the package. Entry: `~/dev/projects/kol-website/lobby/done/StyleguideCssInItsPackage.md`.

**Remainder here:** kol-styleguide's kol-component peer floor (`>=0.355.0`) is too low: 0.33.0 imports `Chip` and `SectionHeader`, which 0.361.0 lacks

## Remainder done here — 2026-12-05

`@kolkrabbi/kol-styleguide` 0.33.1 sets the kol-component peer floor to `>=0.379.0`, the first version that exports `Chip` and `SectionHeader` (measured against the published 0.378.0 and 0.379.0). No code change.

**Remainder here:** none
