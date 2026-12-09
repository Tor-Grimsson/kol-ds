# SettingsWindowFromKol → kol-fxr

**Filed:** 2026-12-09 → **kol-fxr**
**Entry:** `~/dev/projects/kol-fxr/lobby/inbox/SettingsWindowFromKol.md`
**Ledger:** `~/dev/projects/kol-fxr/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` by kol-fxr, 2026-12-09

## Why it went there
WindowSettings becomes kol-shell's HubSettingsRail frame="window", with its Display section (Mode, Style)

## What stays here
Nothing.

**Remainder here:** none

## ✅ RETURNED by kol-fxr — 2026-12-09

fxr's WindowSettings draws `HubSettingsRail frame="window"` from its rows as data; Style flips the skin and survives a reload; 0 ModalDialog, TabsRow or LabeledControl left in the file. kol-shell 0.144.0 added. Entry: `~/dev/projects/kol-fxr/lobby/done/SettingsWindowFromKol.md`.

Found by fxr: SettingsSections keyed a section by `label` (two "Canvas" sections collided; fixed here 2026-12-09, unpublished, fxr folded Show grid into the first meanwhile). The signed-in Profile has no DS place in the window: it rides as one stacked `render` row drawing its own sections, not checked signed in.

**Remainder here:** his call whether the settings window gets a DS place for a signed-in profile.
