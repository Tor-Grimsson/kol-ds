# StyleSplitColoursAndType — The style word switches colours and type together; Monitor wants classic colours with kolbox type

**Staged:** 2026-12-27, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

kol-shell's `useStyle` stamps one word, `data-theme-variant`, and kol-theme hangs both the colours (`kol-color.css`) and the type (`kol-type-ui-classes.css`) on it. `classic` is classic colours with the mono type; `kolbox` is kolbox colours with Inter. Nothing gives one without the other.

The user on Monitor, 2026-12-27: "we want classic colors but not classic font. can we not get the cholor schema without mono font?" and then "ask for the split, full classic and color".

## The ask

Two choices in place of one, so these all exist:

| Colours | Type | Today |
|---|---|---|
| classic | classic (mono) | `classic`, full classic |
| classic | kolbox (Inter) | missing: this is what Monitor wants |
| kolbox | kolbox (Inter) | `kolbox` |

How it is stamped is KOL's call (a second attribute, or a third word). `useStyle` and the settings window's Style row should let an app set its own default for each and let the user pick.

## What Monitor does until then

Monitor's default is back on `classic` (`useStyle('default')` in `src/chassis/AppFrame.jsx`), mono type included. No local copy of the kolbox type tokens is written.

## Definition of done

- [x] An app can have classic colours with kolbox type, by a KOL switch
- [x] Full classic and full kolbox still work as they do today
- [x] The settings window offers the choice
- [x] The Chassis docs say which word or attribute does what

## ✅ RESOLUTION — 2026-12-27

**kol-shell 0.183.0, kol-theme 0.308.0**, on npm.

`useColors` (kol-shell) stamps `data-theme-colors` on `<html>`; `useStyle` keeps `data-theme-variant`, the type and the shapes. `HubSettingsRail` has a Colours row under Style. With no colours word the colours follow the style, as before.
