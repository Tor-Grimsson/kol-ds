# Plan — The 27 held masters; VariantsControl and the float parts leave

**Raised:** 2026-12-25, him. Points verbatim: P1 "27 without any suggestion? we could probably eliminate a few right off the bat for being outdated right? VariantsControl f.e." P2 "if you look through and eliminate classic and old float views then where do we stand" P3 "so the code also drops" P5 "not everything will move to chassis. so we maintain the old hub" P4 "it cant be a solution to maintain outdated components because of 2 repos outside of here 1 of which is irrevelant"
**Status:** BUILT 2026-12-25, code and Figma; the code is published (kol-component 0.464.0, kol-shell 0.180.0). Left: his publish of the rebuilt Figma file, then Code Connect.
**Shape:** W › phase › list.
**Files:** the rebuild `pkH8n7uJB7rIZltD92GtFk`, page `_held`. The list: `docs/operations/10-figma/13-remaining-groups.md`, On `_held`.
**Laws carried:** the code is the truth; his go before any Figma edit; nothing deleted (Figma to `_trash`, code to `_local/retired/`); a dropped export goes on the retirement ledger; he publishes.
**How a phase closes:** on its acceptance line. One audit and one look when the plan closes.

## W1 — Nine masters leave `_held`

### 1.1 — To `_trash` — ✅ built 2026-12-25
- No longer in the code: PageHeader, ActionButton, SiteLayoutTocSlot.
- The old look, his word: VariantsControl, VariantsControl/axis, VariantsControl/cell.
- Float views: MenuFloat, MenuFloatRows, AppFloatNav. FloatActionMenu stays for 3.3.
- **Acceptance:** `_held` holds 18 masters; the 9 are on `_trash` with the `_` prefix; 0 instances on the 18 library pages point at any of the 9.

## W2 — VariantsControl leaves the code (P3)

### 2.1 — The three demo pages switch without it — ✅ built 2026-12-25
- `apps/layouts/src/App.jsx`, `apps/layouts/src/rails/App.jsx` and `apps/tools/src/catalog/App.jsx` are its only users.
- Proposed: each page shows its variant rows as plain ToggleGroup rows at the top of the page.
- **Acceptance:** 0 imports of `VariantsControl` in `apps/`; each of the three pages still switches every variant it did.

### 2.2 — The component is retired — ✅ built 2026-12-25
- `VariantsControl.jsx` moves to `_local/retired/`, its export leaves kol-component's index, a row goes on the retirement ledger and the changelog.
- **Acceptance:** 0 matches for `VariantsControl` in `packages/*/src`; the ledger row exists.

## W3 — The float parts leave the code (P4, ruled 2026-12-25)

### 3.1 — MenuFloat retires into MenuList — ✅ built 2026-12-25; rows measured 44 high
- MenuList draws the tall rows (44 high, an icon each) through the phone density values; no variant, no second menu.
- Its five users switch to MenuList: `RailTrigger`, `TopControlsBar`, `DocumentCapsule`, `PhoneScreens` (kol-shell) and `Header` (kol-component). `AppFloatNav` goes in 3.2.
- `MenuFloat.jsx` moves to `_local/retired/`; `MenuFloat` and `MenuFloatRows` leave both indexes and go on the retirement ledger.
- **Acceptance:** 0 matches for `MenuFloat` in `packages/*/src`; a MenuList row under `data-density="phone"` measures 44 high in the browser.

### 3.2 — AppFloatNav retires; the phone bar is PhoneNav — ✅ built 2026-12-25; 0 px from the old bar at 390 wide; master `558:33382` on Phone
- The phone bottom bar is lifted out as `PhoneNav` in kol-shell, beside PhoneRail, PhoneTopBar and PhoneCatalog, with the props fxr passes today.
- The dock, panel and transport views are not carried over. `AppShell` and `HubHome` draw PhoneNav on a phone and nothing in their place on a desk; `AppShell`'s `touch="floats"` goes with them.
- `AppFloatNav.jsx` moves to `_local/retired/` and goes on the retirement ledger. The Chassis doc's Phone row names PhoneNav.
- A ticket to kol-fxr: `app/PhoneNav.jsx` and `mobile/screens/DevMobile.jsx` import PhoneNav. kol-foundry's typelab is not carried.
- A PhoneNav master is built in the rebuild's Phone page from the code.
- **Acceptance:** 0 matches for `AppFloatNav` in `packages/*/src`; PhoneNav in the browser at 390 wide matches the bar fxr shows today within 1px; the fxr ticket is filed.

### 3.3 — FloatActionMenu rebuilt on Button and MenuList — ✅ built 2026-12-25; master `51:65008` on Layouts
- The round button is `Button`, its menu is MenuList. Same props, same two users (`TopControlsBar`, `HubHome`).
- Its master on `_held` is redrawn from the code and moves to its library page.
- **Acceptance:** `FloatActionMenu.jsx` imports only Button and MenuList for what it draws; its master is off `_held`, 0 audit errors on it.

## W4 — The 17 left ("not everything will move to chassis. so we maintain the old hub"): 9 masters, 6 screens, 2 out

### 4.1 — One picture each — ✅ built 2026-12-25, pictures 808 to 824; the page organised, picture 825
- **Acceptance:** 17 pictures; 17 of 17 carry his keep or trash.

### 4.0 — Scrutiny before keep — ✅ read 2026-12-25
- Raised by him: "I just want you to scrutinise these before we accept these as 'keep'". The table is in `13-remaining-groups.md`.
- Frame, 4: AppShell, ShellLayout, SiteLayout, WebsiteLayout. Part, 1: CatalogGrid. Screen, 6: AppHub, HubHome, HubSettings, CatalogPage, StudioCreate, StudioDetail. Out, 1: AppStudio.
- AppShell, AppHub and AppStudio are one frame and two fillings: only AppShell is a master.

### 4.2 — TabsRow stacked leaves — ✅ built 2026-12-25, code and Figma
- Its master goes to `_trash`. The `stacked` variant, `StackedTabs` and its props (`placement`, `shape`, `collapsed`, `onExpand`, `trailing`) leave `TabsRow.jsx` for `_local/retired/`, with a ledger row and its CSS.
- **Acceptance:** 0 matches for `stacked` in `TabsRow.jsx`; the master is on `_trash`.

### 4.3 — The parts — ✅ built 2026-12-25
- ContentRow and ContentCard (without ActionButton) to Molecules; CatalogGrid to Layouts as one grid with a slot, `list` and `stack` as true/false, its 126 baked cards to `_trash`.
- Each matched to the code in the browser, dark and light, cut to the variants that change layout.
- **Acceptance:** each within 1px of the browser; 0 audit errors; 0 instances of anything on `_trash` inside them.

### 4.4 — The frames: chrome and slots, no content — ✅ built 2026-12-25
- A master draws only what its code draws. Demo content baked in to fill a frame leaves, and so does every wrapping frame the code has no element for (his word on PageShell: "why is it showing these views?", "mulitple uneccssary divs").
- PageShell: one frame, one slot, the code's padding, `fixed` and `capped` as true/false.
- AppShell: a rail and a page slot, `rail`, `phone` and `drawer` as true/false, PhoneNav on a phone. The Hub home drawn inside it goes.
- ShellLayout: its bar and rail columns, the code's default bar (tabs), its filter an Input set as a filter field.
- SiteLayout: header, page, footer and TOC slots, `phone` and `collapsed` as true/false, the phone's button the code's hamburger, the rail's labels whole.
- WebsiteLayout: redrawn from nothing as bar, page slot and footer.
- All five on Layouts. What leaves goes to `_trash`.
- **Acceptance:** each master's frame depth equals its code's element depth; 0 content of its own in any of the five; each within 1px of the browser; 0 audit errors.

### 4.5 — AccountForm: code first, then one master — ✅ built 2026-12-25, code and Figma; master `582:6464` on Organisms, measured in `SignInPage` only: `WindowSignIn` draws its own form
- Raised by him on its picture: "has all these variants, why?", "something totally different in the input", "it also uses mono and I just dont understand it".
- Code: its three lines leave `kol-mono-12` and its title the eyebrow for the UI text styles. `variant="box"` and `surface` (the float box, glass) leave; `HubHome`, the box's one user, draws the form on the one floating surface (`kol-overlay-surface`).
- Figma: one master in place of eight variants, `error` and `done` as true/false properties, busy as the Button's disabled state. The two fields are Input set as an email and a password field. To Organisms.
- **Acceptance:** 0 matches for `kol-mono` and `surface` in `AccountForm.jsx`; the master has 1 component and 2 boolean properties; within 1px of the browser in `SignInPage` and `WindowSignIn`; 0 audit errors.

### 4.6 — The screens stop being masters — ✅ built 2026-12-25; seven screens on `Screens — hub` `585:2840`, `_held` empty
- AppHub, HubHome, HubSettings, CatalogPage, StudioCreate and StudioDetail become screens on a new page, `Screens — hub`: each an instance of its frame (AppShell, PageShell) with the slots filled by library parts, 1440 by 900, as the kolbox screens page is built.
- AppStudio's master goes to `_trash`: it is AppHub with five fixed routes, and its drawing is HubHome's signed-out page.
- The six old masters go to `_trash`. Built after W5, so the screens are drawn from the corrected code.
- **Acceptance:** 6 screens, 0 loose layers in any (every child an instance); 7 masters on `_trash`; `_held` is empty.

## W5 — The code the scrutiny found (my four suggestions, in the plan on his word 2026-12-25)

### 5.1 — HubHome is the signed-in Home only — ✅ code built 2026-12-25; the 1px look is owed
- The signed-out landing leaves `HubHome.jsx` for its own component, `HubLanding`, in kol-shell, with the `signedOut` props it reads today. HubHome's callers (AppHub) show HubLanding when nobody is signed in.
- **Acceptance:** 0 matches for `signedOut` in `HubHome.jsx`; AppHub signed out draws the same page as before, within 1px.

### 5.2 — The browser frame moves to CatalogHome — ✅ code built 2026-12-25, as `CatalogFrame`; the 1px look is owed
- `CatalogPage`'s `browser` mode (sidebar beside the page) moves into `CatalogHome`, its only user. CatalogPage loses `browser` and `sidebar`.
- **Acceptance:** 0 matches for `browser` in `CatalogPage.jsx`; CatalogHome in the browser within 1px of before.

### 5.3 — ZoomBar is a part — ✅ built 2026-12-25, code and Figma; master `584:1763` on Canvas
- StudioCreate's hand-written zoom bar becomes `ZoomBar` in kol-component (the readout, the steps, a slot for the host's actions), with its showcase page and inventory row. StudioCreate draws it.
- **Acceptance:** 0 hand-written zoom markup in `StudioCreate.jsx`; ZoomBar has a showcase page; a ZoomBar master in the rebuild.

### 5.4 — StudioDetail on SpecList and SectionText — ✅ code built 2026-12-25; the look is owed
- Its hand-written headings and rows become `SectionText` and `SpecList`. No new part.
- **Acceptance:** 0 hand-written heading or row markup in `StudioDetail.jsx`; the page within 1px of before, or each difference named.

### 5.5 — AppStudio stays in code (ruled 2026-12-25)
- It is a ready-made setup of AppHub that kol-mirror and kol-monitor share: no code change. In Figma it has no master (4.6); its pages are screens.
- **Acceptance:** `AppStudio.jsx` unchanged; 0 AppStudio masters on the library pages.

## Close — ✅ built 2026-12-25

- Run 2026-12-25 on the 18 library pages and `Screens — hub`: 0 errors, 0 unlinked, 0 renamed, 0 on a master in `_trash`, 0 invalid assets, 0 fakes. SpecList's touching rows are exempt in `audit.js`, on Table's precedent; he has not ruled on it.
- `audit.js`, `invalid-assets.js` and `nesting-check.js` once on the library pages. One look at Molecules, Organisms and Layouts, dark and light.
- **Acceptance:** 0 errors, 0 unlinked, 0 renamed, 0 on a master in `_trash`.

## After

- He publishes the rebuilt file and kol-theme, then Code Connect is repointed (1278 files, its own plan).
