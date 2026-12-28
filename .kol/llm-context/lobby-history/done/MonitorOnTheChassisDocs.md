# MonitorOnTheChassisDocs — Monitor is on the Chassis: its page in `09-apps` and its column in the Chassis table

**Staged:** 2026-12-26, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

kol-monitor left kol-shell's `AppStudio` on 2026-12-26 and now stands on the Chassis. `docs/documentation/04-compositions/29-chassis.md` has a table of regions by app with columns for fxr, Folio and chess, and `09-apps` has a page per app. Monitor is in neither.

## The facts

- Frame: `kol-monitor/src/chassis/AppFrame.jsx`, built after `apps/chess/src/screens/Frame.jsx`. `RailSwitcher` with Home, Library, Create, Rack, Stage, Field, and Media (signed in) and Settings at the foot. The mark opens the main menu. `PhoneNav` under 768. `CommandOverlay` on Cmd+K. `HubSettingsRail frame="window"`. `ShortcutsOverlay` on `S`. The switcher hides on `\`.
- Home: `CatalogHome` beside `HomeRail` (`src/chassis/HomeRail.jsx`). Places beside that rail: Recents, Saved, Search results, Library, patch page, module page.
- Working screens, each `EditorShell docked`: Create, Rack, Stage, Field. Left Rail `RailModules` and `RailRack`; right Rail the screen's settings; the dock; the output frame on Rack and Field.
- Search: one kol-search model over patches, stages and modules (`src/chassis/search.js`), read by Home's field, the results place and Cmd+K.
- Style: Kolbox by default, Classic as a saved choice.
- Not built: the phone layout past the places bar.

## Definition of done

- [x] a Monitor page in `docs/documentation/09-apps`
- [x] a Monitor column in the regions table of `29-chassis.md`

## ✅ RESOLUTION — 2026-12-26

**docs only, beside kol-hardware 0.16.0**, on npm.

`docs/documentation/09-apps/06-monitor/` has an index and the app page, and the regions table in `29-chassis.md` has a Monitor column. Docs, so nothing to install.
