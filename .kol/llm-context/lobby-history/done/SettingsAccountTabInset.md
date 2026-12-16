# SettingsAccountTabInset — the settings window's Account tab is inset twice

**Filed:** 2026-12-15 from **kol-fxr** (plan 101 W2)
**Part:** kol-shell `HubSettingsRail`, `frame="window"` (0.169.0)

## What is wrong

The window wraps every tab but Settings in `px-4` (`tab === 'settings' ? '' : 'px-4'`). The Account tab's sections are `LabeledControlSection variant="editor"` and carry their own 16 inset, so on Account:

| measured in the 480 window | Settings tab | Account tab |
|---|---|---|
| section's left and right edge | 0 and 0 | 16 and 16 |
| section label's x | 16 | 32 |
| control column's x | 664 | 680 |

So the Account tab's dividers stop 16 short of each edge, and its labels and controls sit 16 right of the Settings tab's. Pictures: `_assets/SettingsAccountTabInset-account.png`, `_assets/SettingsAccountTabInset-settings.png`.

fxr passes `account={{ content: <Profile /> }}`, where Profile is kol-shell's `SettingsAccount` (Profile and Invites).

## The ask

The Account tab's sections reach the window's edges and line up with Settings, the same rule for `account.content` and `account.sections`. Shortcuts, About and Docs keep their inset if they need it.

## Acceptance

Signed in, every divider on both tabs runs from the window's left edge to its right edge; a section label sits at x 16 on both.

## Resolution — 🟢 closed 2026-12-15

**kol-shell 0.170.0 (and kol-theme 0.289.0).** `HubSettingsRail frame="window"` drops `px-4` on the Account tab as it does on Settings; kol-theme gives the Account tab's sections Settings' 16 inset. Read at 480: section edges 0 and 0, labels at x 16 on both tabs, for `account.content` and `account.sections`.

**Remainder in kol-fxr:** bump to kol-shell 0.170.0 and kol-theme 0.289.0.
