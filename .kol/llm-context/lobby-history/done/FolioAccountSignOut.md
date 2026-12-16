# FolioAccountSignOut — the host's rows in Folio's account menu (Sign out)

**Staged:** 2026-12-15, from kol-website (record)
**Versions seen:** kol-folio 0.11.0, kol-component 0.450.0

## The problem

Record passes `account` (2026-12-15) and gets HomeRail's chip at the rail's foot, as fxr has it. The chip's menu is fixed: `Browser.jsx:102` passes `accountMenu={[panels]}`, so a host cannot add a row. Record needs Sign out there. The one sign-in is media's: `DELETE https://media.kolkrabbi.io/api/login` (with credentials) clears the `kol_session` cookie on `.kolkrabbi.io`; record's edge middleware then sends the next request to the sign-in page.

## The ask

- `account` takes `menu`: `[{ label, icon?, onPress }]`, rows drawn in the chip's menu after Folio's own (HomeRail's `accountMenu` groups).
- Nothing about signing in is Folio's: the host passes the row and does the request.

## Definition of done

- [x] A host row passed in `account.menu` shows in the chip's menu and its `onPress` runs; the fixture passes one.
- [x] Without `menu`, the chip's menu is as in 0.11.0.
- [x] Published, the version in the resolution.

## Remainder at kol-website once it ships

Bump kol-folio; record passes `menu: [{ label: 'Sign out', icon: 'log-out', onPress }]`, where `onPress` sends the DELETE and reloads.

## Resolution — 🟢 closed 2026-12-15

**kol-folio 0.12.0.** `account` takes `menu: [{ label, icon?, onPress }]`; the rows are drawn in the chip's menu as their own group after Folio's Shortcuts and Settings, and a row's `onPress` runs on select. Without `menu` the chip's menu is as in 0.11.0; without `account` there is still no chip. The fixture (`apps/folio/src/App.jsx`) passes a Sign out row that does nothing. Not checked in a browser (no gates).

For record: `account={{ name, initial, menu: [{ label: 'Sign out', icon: 'log-out', onPress }] }}`, where `onPress` sends the DELETE and reloads.
