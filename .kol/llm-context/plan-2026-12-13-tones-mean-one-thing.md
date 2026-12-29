# Plan — A tone means one thing, in both Styles

**Raised:** 2026-12-13, him, on kol-website's tickets SecondaryToneIsNotSecondarySurface and KolboxColoursNotHolding (`lobby/inbox/`). Points verbatim:
- P1: "those are related, they both touch on variant vs tone right?"
- P2: "you think we need all these tones?"
- P3: "but why is primary color? why wouldnt color be 'accent' with primary as it always has been?"
- P4: "this is what I thought was default" (his picture: the website's Browse Typefaces button, the quiet grey fill)
- P5: "ok makes sense, do we have a plan?"
**Status:** CLOSED 2026-12-13. Built and published (kol-theme 0.277.0, kol-component 0.437.0). The estate step is done: kol-fxr's KolRelease0437Breaking names its changes, and kol-website's tickets closed with the version.
**Shape:** W › phase › list.
**Laws carried:** `docs/documentation/00-overview/06-one-system.md`: the same props give the same look in both Styles (5), a look is asked for, never a Style's choice (6), Kolbox's colours are Figma's (10), a colour is a tone, never a variant (11). His 2026-09-03 ruling: `secondary` is the page's own colour, `inverted` the ink. Never touch copy; nothing deleted, out goes to `_local/retired/`; an alias leaves by the retirement ledger; another repo changes only by ticket; a catalog doc moves with its file; gates and publish only on his word.
**How a phase closes:** measurable acceptance line first, gates green on his word, then Playwright against his own words. The picture he agreed to is `_local/trash/_media/screenshots/001-before-888/131-tones-proposed.png`, its AFTER half.
**Reverses:** his 2026-12-09 "kolbox has blue. Ive already said default should take blue as well", as it was built (Button's `primary` drew the accent in every Style). On P3 the blue is `accent` and `primary` is the grey fill again.

## What was read (2026-12-13)

- The `primary` tone is the grey field fill on every control (`.kol-tone-primary`, `kol-components-molecules.css` 2406). Only Button overrides it to the accent (`--kol-btn-primary-bg: var(--kol-accent-primary)`, `kol-components-atoms.css` 2066), so on a Button `tone="primary"` and `variant="accent"` are one blue button.
- A Button with no tone draws that same grey fill, and takes a tone wrapper's tone when it sits in one. `tone="primary"` forces the grey.
- `grey` and `faint` draw the same see-through grey as no tone, on every ground and over a picture.
- `secondary`: on Default the page's own colour, solid (his 2026-09-03 ruling). On Kolbox Button draws a grey tint instead (`--kol-btn-secondary-bg: var(--kol-ui-field)`).
- `inverted`: on Default the ink. On Kolbox Button draws primary's blue (`--kol-btn-inverted-bg: var(--kol-btn-primary-bg)`, 2101).
- Six of Button's `variant` values are tones under a second name (`tone.js` 35); `variant="secondary"` draws `inverted`. Uses: 0 in KOL's packages, 1 in the showcase, 12 in kol-website (11 `ghost`, 1 `primary`).
- Uses of what changes, Button only: `tone="primary"` 39 in KOL's packages, 23 showcase, 42 kol-website, 7 kol-fxr. `tone="secondary"` 32, 1, 1, 16. `tone="inverted"` 3, 9, 22, 1. Any control: `tone="grey"` 30, 35, 1, 9; `tone="faint"` 2, 0, 0, 0.
- The showcase sets its own accent to the ink (`showcase/src/index.css` 96), so there the accent button is black or white, not blue.
- KolboxColoursNotHolding, its two points: the beige inverse surface is Kolbox's own value (rule 10), and a block that sets its own `data-theme` inside a Kolbox page already gets Kolbox's light or dark (`kol-color.css` 229, 307). Its footer is near-black because Kolbox sets no third surface of its own and takes KOL's. Nothing in it is a defect of the tones.

## W1 — The tones (P2, P3, P4)

### 1.1 — `primary` is the grey fill on a Button too — ✅ measured in all four: no tone and `primary` one background, the field fill; `accent` the accent
- Button stops overriding `primary` to the accent; the blue is `variant="accent"`.
- Acceptance: in both Styles and both modes, `<Button>` and `<Button tone="primary">` compute the same background, the field fill; `<Button variant="accent">` computes the accent.

### 1.2 — `inverted` is the ink on Kolbox — ✅ Kolbox light `#3c3836`, dark white; not equal to `accent`
- Kolbox's `inverted` reads the ink and the page colour for its text, as Default's.
- Acceptance: on Kolbox, `tone="inverted"` computes the ink for its background (white on dark, `#3c3836` on light) and no longer equals `accent`.

### 1.3 — `secondary` is the page colour on Kolbox — ✅ Kolbox light `#f7f6f0`, dark `#1d2021`, the page surfaces
- Kolbox's `secondary` reads the page surface, solid, as Default's.
- Acceptance: on Kolbox, `tone="secondary"` computes the page surface colour, opaque, on every ground.

### 1.4 — `grey` and `faint` are `primary` — ✅ equal to `primary` on Button, Dropdown, Input in all four; two ledger rows; the old values in `_local/retired/203-button-tone-overrides/`
- Both names draw `primary` and go on the retirement ledger as aliases; `inverse` stays `sunken`'s alias.
- Acceptance: `tone="grey"` and `tone="faint"` compute what `tone="primary"` computes on Button, Dropdown, Input and ViewToggle, in both Styles; the ledger carries both rows.

## W2 — KOL's own uses

### 2.1 — Each use says what it meant — ✅ built on his yes; every edited file parses, the showcase pages holding them load with no errors
- The 39 `tone="primary"` Buttons in the packages and the 23 in the showcase: the one action of its surface becomes `variant="accent"`, the rest stay `primary`.
- The 32 `tone="secondary"` Buttons: one that wanted the tint becomes `primary`, one that wanted the page colour stays.
- `tone="grey"` and `tone="faint"` in the packages and the showcase become `primary` (or drop the prop where nothing wraps them).
- The sorted list is put to him before the edit, as one table of file, today's look, proposed.
- Acceptance: his yes on the table; after the edit, a walk of the showcase in both Styles shows no button that changed colour except the ones on the table.

## W3 — The books

### 3.1 — Tone pages and the lookup — ✅ control chrome, Button page, inventory, 06-one-system rule 13 and State; the tone lookup regenerated unchanged (it reads the tone bundles, which did not move)
- The tone lookup regenerated; the Button, Dropdown and tone docs say: default and `primary` the grey fill, `secondary` the page colour, `inverted` the ink, `outline`, `ghost`, `sunken`, and `accent` the colour.
- 06-one-system: a rule for P3 in his words, and the State rows.
- Acceptance: the showcase's Button page shows the seven looks under these names in both Styles; no doc calls `primary` the accent.

## W4 — Close — ✅ done 2026-12-13

### 4.1 — The estate
- A ticket to kol-website: its 42 `tone="primary"` Buttons turn grey (the actions take `variant="accent"`), its 22 `inverted` turn from blue to the ink on Kolbox, its 12 variant aliases move to tones.
- A ticket to kol-fxr: 7 `tone="primary"` Buttons, 16 `tone="secondary"`, 9 `tone="grey"`, each with what to write to keep today's look.
- SecondaryToneIsNotSecondarySurface closes with the version. KolboxColoursNotHolding is answered: the beige is Kolbox's own, nested mode works, the footer's near-black is Kolbox's third surface.
- Acceptance: both tickets filed with the files named; both lobby tickets carry the version.

## Left out, on purpose

- Dropping the six variant aliases. They leave by the retirement ledger once kol-website's 12 uses are gone.
- A third surface of Kolbox's own (the footer's near-black). Kolbox's colours are Figma's; it gets one when Figma has one.
- `secondary` against `sunken`, close on a light page. Both stay; they differ in dark.


## W2.1 table — for his yes (2026-12-13)

KOL's own Buttons whose look changes. `tone="primary"` is blue today and grey after; `tone="secondary"` is a tint on Kolbox today and the page colour after.

### A. `tone="primary"` → `variant="accent"`: the one action of its window or page, stays blue (48)

| Where | Label |
|---|---|
| `packages/shell/src/AppLanding.jsx:77` | {action} |
| `packages/shell/src/RightRail.jsx:83` | Export |
| `packages/shell/src/WindowSignIn.jsx:32` | OK |
| `packages/shell/src/WindowSignIn.jsx:55` | {okLabel} |
| `packages/component/src/molecules/TiltBento.jsx:199` | {buttonLabel} |
| `packages/component/src/utilities/ErrorBoundary.jsx:63` | Try again |
| `packages/component/src/organisms/CurveEditor.jsx:82` | Add |
| `packages/component/src/organisms/KeyframeEditor.jsx:120` | Add @ playhead |
| `packages/component/src/organisms/MediaLibraryPages.jsx:1001` | { if (confirm && !(await confi |
| `packages/component/src/organisms/MediaLibraryPages.jsx:3251` | {renaming ? 'Saving…' : 'Save' |
| `packages/component/src/organisms/MediaPicker.jsx:164` | use()} data-media-use>Use |
| `packages/component/src/organisms/MediaPicker.jsx:165` | Use |
| `packages/component/src/organisms/ModalRollScopes.jsx:32` | Done |
| `packages/component/src/organisms/MotionWindow.jsx:125` | Apply |
| `packages/component/src/organisms/RecordManager.jsx:329` | onPublish(record)}> {publishLa |
| `packages/component/src/organisms/WindowBatchExport.jsx:55` | Export all |
| `packages/component/src/organisms/WindowColorModes.jsx:163` | Apply to document |
| `packages/component/src/organisms/WindowExport.jsx:234` | Export |
| `packages/component/src/organisms/WindowExportFrame.jsx:69` | Export |
| `packages/component/src/organisms/WindowGenerator.jsx:359` | Apply |
| `packages/component/src/organisms/WindowOutput.jsx:48` | onExportPng?.(scale)} onMenu={ |
| `packages/component/src/organisms/WindowSaveAs.jsx:69` | Save |
| `packages/chess/src/dashboards/ChessHero.jsx:260` | View report |
| `packages/chess/src/dashboards/ChessHero.jsx:296` | View report |
| `packages/folio/src/FolioDocument.jsx:152` | navigate(`/edit/${doc.collecti |
| `packages/folio/src/FolioShelf.jsx:79` | navigate('/new')}>New document |
| `packages/folio/src/Rich.jsx:208` | onDone(f, v)}>Done |
| `packages/folio/src/Rich.jsx:223` | onApply(s)}>Apply |
| `packages/folio/src/Writer.jsx:890` | Export |
| `packages/store/src/PrintBuyButton.jsx:82` | {showPrice ? `${buyLabel} ${fo |
| `showcase/src/blocks/feature-showcase.jsx:43` | Read the docs |
| `showcase/src/blocks/settings-form.jsx:35` | Save changes |
| `showcase/src/blocks/shell-topbar.jsx:62` | {}}>Sign in |
| `showcase/src/sets/prints-store.jsx:214` | Add to cart |
| `showcase/src/lib/CollectionLanding.jsx:167` | setTab('all')}> {hero.browseLa |
| `showcase/src/previews/ButtonGroup.jsx:11` | Get started |
| `showcase/src/previews/ButtonGroup.jsx:15` | Save changes |
| `showcase/src/previews/ButtonSplit.jsx:32` | Export PNG |
| `showcase/src/previews/CodeBlock.jsx:13` | Save changes |
| `showcase/src/previews/ExhibitCard.jsx:9` | (icon) |
| `showcase/src/previews/ModalShell.jsx:10` | Apply |
| `showcase/src/previews/PanelShell.jsx:8` | Export |
| `showcase/src/previews/ProductDetailLayout.jsx:68` | Add to cart |
| `showcase/src/previews/SiteHero.jsx:18` | Styleguide |
| `showcase/src/previews/Slot.jsx:20` | Use |
| `showcase/src/previews/WalkthroughPanel.jsx:10` | Get started |
| `showcase/src/previews/WindowFrame.jsx:18` | setOpen(false)}>Apply |
| `showcase/src/pages/Home.jsx:403` | navigate('/components')}> Brow |

### B. `tone="primary"` stays: not the action of its surface, turns grey (16)

| Where | Label |
|---|---|
| `packages/workshop/src/tags/TagModeOverlay.jsx:108` | Clear filters |
| `packages/workshop/src/exhibit/ExhibitOverview.jsx:19` | Open metrics |
| `packages/shell/src/HubHome.jsx:293` | span]:w-full [&>span]:justify- |
| `packages/component/src/organisms/KineticPanel.jsx:90` | onEditOnCanvas?.()}> Edit on c |
| `packages/component/src/organisms/LayerStack.jsx:427` | onGroup(layerSelectedIds)} > G |
| `packages/component/src/organisms/LayerStack.jsx:478` | Add layer |
| `packages/chess/src/apparatus/ChessBoardWithSidebar.jsx:19` | (icon) |
| `packages/chess/src/apparatus/ChessSidebar.jsx:46` | (icon) |
| `packages/chess/src/apparatus/GameArchiveTable.jsx:395` | handleLoadMonth(selectedMonth) |
| `packages/chess/src/dashboards/ChessHero.jsx:11` | More |
| `showcase/src/open-questions/2026-09-30-c.jsx:149` | Shape parameters |
| `showcase/src/open-questions/2026-09-30-c.jsx:149` | Hover me |
| `showcase/src/open-questions/2026-10-09.jsx:118` | Hover me |
| `showcase/src/lib/BlockViewer.jsx:138` | {copied ? 'copied' : `${srcDir |
| `showcase/src/previews/Button.jsx:38` | Button |
| `showcase/src/previews/ErrorBoundary.jsx:10` | setArmed(true)}> Throw an erro |

### C. `tone="secondary"` → `tone="primary"`: tool buttons that were the tint on Kolbox, keep that look (34)

| Where | Label |
|---|---|
| `packages/component/src/molecules/BucketSplit.jsx:14` | setOpen((o) => !o)} onMenu={() |
| `packages/component/src/molecules/Modal.jsx:224` | {state.cancelLabel ?? 'Cancel' |
| `packages/component/src/molecules/NoticeBanner.jsx:25` | {action} |
| `packages/component/src/molecules/PlayTile.jsx:42` | (icon) |
| `packages/component/src/molecules/ReadingSettings.jsx:43` | {resetLabel} |
| `packages/component/src/organisms/Canvas.jsx:496` | setView({ zoom: 1, x: 0, y: 0  |
| `packages/component/src/organisms/EffectBody.jsx:71` | (e.altKey ? onReset(s) : onRol |
| `packages/component/src/organisms/EffectBody.jsx:120` | (e.altKey ? reset(all) : roll( |
| `packages/component/src/organisms/EffectBody.jsx:222` | { const rand = engine.mulberry |
| `packages/component/src/organisms/EffectBody.jsx:229` | patchStage(engine.nudgeSetting |
| `packages/component/src/organisms/FontWindow.jsx:35` | Randomise |
| `packages/component/src/organisms/FontWindow.jsx:36` | Reset |
| `packages/component/src/organisms/KineticPanel.jsx:109` | Randomize preset |
| `packages/component/src/organisms/KineticPanel.jsx:111` | rolls.onRandomise?.(null)}>Ran |
| `packages/component/src/organisms/KineticPanel.jsx:115` | Color |
| `packages/component/src/organisms/KineticPanel.jsx:116` | rolls.onRandomise?.(['style']) |
| `packages/component/src/organisms/KineticPanel.jsx:117` | rolls.onRandomise?.(['anim'])} |
| `packages/component/src/organisms/KineticPanel.jsx:118` | All elements |
| `packages/component/src/organisms/KineticPanel.jsx:206` | Group |
| `packages/component/src/organisms/KineticPanel.jsx:207` | Ungroup |
| `packages/component/src/organisms/KineticPanel.jsx:211` | Add element |
| `packages/component/src/organisms/KineticPanel.jsx:251` | setOpen(!open)}> {count ? `${c |
| `packages/component/src/organisms/KineticPanel.jsx:295` | onPoints?.([...shown, [0.5, 0. |
| `packages/component/src/organisms/KineticPanel.jsx:296` | onPoints?.(shown.slice(0, -1)) |
| `packages/component/src/organisms/RailLabs.jsx:43` | Add form |
| `packages/component/src/organisms/RailLabs.jsx:44` | Edit forms on canvas |
| `packages/component/src/organisms/RailLabs.jsx:60` | Color |
| `packages/component/src/organisms/RailLabs.jsx:61` | Transform |
| `packages/component/src/organisms/RailLabs.jsx:62` | Scale |
| `packages/component/src/organisms/RailLabs.jsx:63` | Animation |
| `packages/component/src/organisms/RailLabs.jsx:65` | Rearrange |
| `packages/component/src/organisms/RailLabs.jsx:81` | Reset |
| `packages/component/src/organisms/ReadingOverview.jsx:53` | {collectLabel} |
| `showcase/src/previews/NavDrawer.jsx:22` | setOpen(true)}>Navigation |

### D. `tone="grey"` and `tone="faint"`

No edit needed: they draw `primary` through the alias. They move to `primary` when the alias leaves.


## Added 2026-12-13 — the colour is a tone

On his "can you do me a favor and base your decisions on something?" eleven systems' Button docs were read (`docs/documentation/06-research/06-button-props.md`). Built on his "whatever you need to do": Button and ButtonSplit take `tone="accent"`; KOL's 47 `variant="accent"` Buttons and the two Export PNG splits moved to it; `variant="accent"` still draws. Measured: tone and variant accent one colour, both split halves the accent, Default and Kolbox.

## Decided 2026-12-13 — the tone names stay

On his "whatever needs doing that makes sense": `primary` and `secondary` keep their names. The ticket's ask 0 (names that cannot be read as surface names) is answered by the doc, not a rename: the tone table in `docs/documentation/03-components/05-control-chrome.md` says per tone what it fills with, solid or see-through, and that `secondary` is not `surface-secondary` nor `primary` `surface-primary`. A rename would break about 50 `tone="secondary"` and 100 `tone="primary"` uses across KOL, kol-website and kol-fxr for no change on screen. The reading agrees: Spectrum, Ant, Atlassian, Carbon and Primer all name buttons by emphasis (`primary`, `secondary`), not by what they draw.

Ticket state: asks 0 to 3 of SecondaryToneIsNotSecondarySurface are answered or built. Both tickets close with the version, in W4.

- MOVED 2026-12-13 to plan-2026-12-13-no-variant-names-a-style.md. Was PARKED: kol-fxr's File menu passes `<ButtonSplit variant="kolbox">`, a Style's name as a variant. It goes with the parked `DropdownField` one (plan-2026-12-12-dropdown-filled-in-both-styles).
