---
title: Chassis
type: reference
status: active
created: 2026-12-15
updated: 2026-12-31
description: The app frame that began in fxr
aliases:
  - chassis
  - fxr system
  - home system
  - home and rails
sources:
  - packages/component/src/organisms/HomeRail.jsx
  - packages/component/src/organisms/RailSwitcher.jsx
  - packages/component/src/organisms/Rail.jsx
  - packages/component/src/utilities/ChassisEditor.jsx
  - packages/shell/src/ChassisHome.jsx
  - packages/shell/src/CatalogPage.jsx
  - packages/shell/src/ToolRail.jsx
  - packages/shell/src/OutputFrame.jsx
  - packages/shell/src/HubSettingsRail.jsx
  - packages/shell/src/frame.js
  - packages/shell/src/browserNav.js
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[../01-foundations/01-tokens|Tokens]]"
  - "[[26-kolbox-system|Kolbox style]]"
  - "[[16-app-anatomy|App anatomy]]"
  - "[[19-rails|Rails]]"
  - "[[17-settings|Settings]]"
  - "[[11-shell-system|Shell system]]"
  - "[[../00-overview/05-names|names]]"
  - "[[30-search-system|Search system]]"
  - "[[../09-apps/INDEX|Apps]]"
  - "[[../09-apps/06-monitor/INDEX|Monitor]]"
  - "[[../09-apps/06-monitor/01-monitor|Monitor app]]"
  - "[[31-sign-in|Sign-in]]"
  - "[[33-landing-pages|Landing pages]]"
  - "[[../10-products/02-chassis/INDEX|Chassis product]]"
  - "[[../10-products/02-chassis/01-overview|Chassis overview]]"
  - "[[../10-products/05-chess/INDEX|Chess product]]"
  - "[[../10-products/05-chess/01-overview|Chess overview]]"
  - "[[../10-products/02-chassis/04-phone|Chassis on mobile]]"
  - "[[../10-products/02-chassis/05-the-middle|What the middle may hold]]"
  - "[[../03-components/05-control-chrome|Control chrome]]"
  - "[[20-markdown-page|Markdown page]]"
  - "[[27-docs-set|Docs set]]"
  - "[[../10-products/08-docs/INDEX|Docs, the product]]"
---

# Chassis

The Chassis is the frame kol-fxr, Folio, chess, record and Monitor stand in: Home, the rails, the switcher, the dock and the windows. It decides where things go and how they move.

[[26-kolbox-system|Kolbox]] is a Style, not this frame: [[../10-products/02-chassis/01-overview|Chassis, Rules]].

The name is for docs and speech. No component, class or package carries it.

## The map

fxr is the origin (ARCHITECTURE §12). Its files are under `kol-fxr/src/editor/`.

| Region | What it is for | What goes in | What never does | KOL part | fxr's file |
|---|---|---|---|---|---|
| Home | The app's file system, its first screen | Every file and every place in the app | The switcher, a tool, a setting | `ChassisHome` (kol-shell), on `CatalogFrame` | `pages/Home.jsx` |
| Home rail | Getting to a place | The title as the main menu, the search field, the places, Settings last, Starred, the account at the foot, the theme toggle at the head's right (`useThemeAction`, kol-shell) | A second rail beside it, a control that changes the page | `HomeRail` (kol-component) | `pages/Home.jsx` |
| Top bar | Where you are, and making a new file | Back, Forward, the path, the create buttons, a field that searches this place alone | Filters, settings, a search of everything | `BrowserTopBar` (kol-shell), as `ChassisHome`'s `topBar` | `home/BrowserTopBar.jsx` |
| List row | Narrowing and ordering what Home lists | The count or the tabs at the left; the app's filters, the sort, grid or list at the right. It stands where Home has no `title`; inside a folder the title row takes its place | A search field, a create button | `BrowseBar`, `BrowseControls` (kol-shell), as `ChassisHome`'s `controls` | `pages/Home.jsx` |
| Switcher | Moving between screens outside Home | The main menu's mark, File and Home or, in an app with pages, Home and those pages, the screen's own tools, Settings at the foot | Files, shelves, labels, anything on Home or under 768 | `RailSwitcher` (kol-component) | `KolboxView.jsx`, `nav/spaces.js` |
| Left rail | Where you are in the file | The file's name and menu, its pages, layers or chapters; `footer`, a row in view while they scroll | A setting for the selection | `LeftRail`, `Rail mode="docked"` (kol-component) | `ui/LeftRail.jsx` |
| Canvas | The work itself. What may stand in it: [[../10-products/02-chassis/05-the-middle\|What the middle may hold]] | The document, the board, the player | Permanent controls; they go in a rail or the dock | `ChassisEditor`'s `children` (kol-component) | `pages/Editor.jsx` |
| Right rail | Settings for the selection or the screen | Account, Preview and Export on top, then sections; `footer`, a row in view while they scroll | Navigation, a list of files | `EditorRightRail` (kol-shell), `LabeledControlSection` | `ui/RightRail.jsx` |
| Output | The picture the work makes, when what makes it is out of view | One frame in a corner of the canvas, moved by a drag and resized from any edge or corner, its shape kept unless `aspect` is `free`; `resize="grip"` draws a grip instead; a press goes to its source | Controls | `OutputFrame` (kol-shell) | `monitor/rack/OutputCorner.jsx` |
| Dock | The tools in hand | Tools, or a transport's play and step buttons | Settings, menus of files | `ToolRail`, `Transport` (kol-shell) | `shell/tools/ToolDockEditor.jsx` |
| Timeline | Time, at the canvas's foot | Tracks, keys, the playhead; it covers the dock | Anything with no time in it | `TimelineDock` (kol-component) | `pages/Morph.jsx` |
| Search | Reaching anything by name | The field on Home's rail and its panel, the results in the canvas, a place's own field in the top bar, ⌘K, and the app's keys on `S` in the same window | Two searches that answer differently, being the only way to a thing | `useSearch`, `SearchPopover`, `CommandOverlay` (kol-component), `CatalogSearch` (kol-shell). The same field and panel serve Home's rail, the showcase's icon page and the database's Filter: [[30-search-system\|Search system]] | `search/ModalSearchHost.jsx` |
| Docs | The app's written pages | One Docs slot in the switcher, the pages in `DocsArticle`, On this page beside the text with no line and no head, the page's action at the top bar's right. The pages are markdown files ([[20-markdown-page\|the forms]]): [[../10-products/08-docs/01-overview\|Docs]] | A slot for each written page, a right rail for On this page | `DocsArticle` (kol-shell), `MarkdownBody` (kol-framework) | `src/docs/`, outside `editor/` |
| Windows | Work that floats over a live canvas | Settings, one effect, one generator | An address; a window is never a page | `HubSettingsRail frame="window"`, `PopoverPanel` | `shell/windows/WindowSettings.jsx` |
| Main menu | Every command, from the mark | Home, Actions, the screen's own menus, Settings | A row that repeats the rail beside it | `Menu`, `MenuTrigger` (kol-component) | `ui/MenuMain.jsx` |
| Mobile | The same app on mobile, a tablet upright included | Home's rail over its list; a bottom bar in place of the switcher. Region by region: [[../10-products/02-chassis/04-phone\|Chassis on mobile]] | The switcher, two rails side by side | `PhoneNav` (kol-shell) | `app/PhoneNav.jsx`, `app/GateNarrow.jsx` |
| Signed out | What an open app shows before sign-in | One of `AppLanding`'s four variants, `window`, `stage`, `sentence` or `split`: the app's mark and name, Sign in once, and the app's own work. Which one: [[33-landing-pages\|Landing pages]] | The app itself, a second Sign in | `AppLanding` and `DemoBar` (kol-shell) | `landing/Landing.jsx` |
| Sign in | Getting in | A locked app's full page or an open app's window, over one account connection | A password in `modal.prompt` | `SignInPage`, `WindowSignIn`, `useSession` (kol-shell): [[31-sign-in\|Sign-in]] | `app/WindowSignIn.jsx` |

## The flow

1. An app opens on Home. Home has one rail, at the window's edge, and no switcher.
2. A place on Home (a list, a shelf) fills the space beside the rail. The rail stays where it is, and the row for the open place is the lit one. A page of the app opens beside the switcher, its tile lit, with a left rail of its own parts if it has any.
3. A file opens in an editor: the switcher, the left rail, the canvas, the right rail.
4. What each side holds is fixed: [[../10-products/02-chassis/01-overview|Chassis, Rules]].
5. Settings is a window over the screen you are on. It has no address, so its row is never lit.
6. Home is one press away from every screen, and Back retraces each hop. No hop reloads the page.

## House rules

The house rules are on the product's page: [[../10-products/02-chassis/01-overview|Chassis, Rules]].

## Three switches

Three attributes, three separate choices. None of them moves a region.

| Attribute on `<html>` | What it decides | Values | Set by |
|---|---|---|---|
| `data-theme-variant`, the style word | Type and shapes: faces, sizes, heights, radii | `classic`, `kolbox`, `folio`; none is kolbox | `useStyle` (kol-shell) |
| `data-theme-colors`, the colour switch | Colours, whatever the style is | `classic`, `kolbox`, `folio`; none follows the style word | `useColors` (kol-shell) |
| `data-theme` | Light or dark | `light`, `dark`; none follows the system | `useTheme` (kol-framework) |

An app sets its own default for each once, at its root. The user's pick is saved apart (`kol-style`, `kol-colors`) and wins:

```jsx
import { useColors, useStyle } from '@kolkrabbi/kol-shell'

useStyle('kolbox')
useColors('classic')
```

The settings window's Display section holds Mode, Style and Colours. Colours offers As the style, Classic and Kolbox. `display={{ colors: false }}` hides the row, as `{ style: false }` hides Style.

A colour set of an app's own: [[../01-foundations/01-tokens|Tokens]], Colour sets.

## The apps

| Region | fxr | Folio | chess | record | Monitor |
|---|---|---|---|---|---|
| Home | On it | On it: the library | On it | Off it: its own router beside Folio's | On it: the saved patches |
| Home rail | On it | On it since kol-folio 0.9.0 | On it | Off it: its own sidebar, until it passes Folio its `pages` | On it |
| Top bar | On it | On it: the path, no Back or Forward | On it | Off it | On it |
| Switcher | On it | On it: Home, the host's pages, Print | On it | Comes with Folio | On it |
| Left rail | On it | On it: chapters in the reader, the shelf in the writer | On it | Comes with Folio | On it: the modules; on Stage the stages |
| Canvas | On it | On it | On it | Comes with Folio | On it |
| Right rail | On it | On it: contents in the reader, the document in the writer | On it | Comes with Folio | On it: the case, the rack's settings or the stage's |
| Dock | On it | Not needed: the writer's tools are its tool row | On it: the game's transport | Not needed: no canvas tools | On it |
| Timeline | On it | Not needed: nothing in time | Not needed: the move list is the time | Not needed: nothing in time | Not needed: a patch runs, it has no length |
| Search | On it | On it | On it | Comes with Folio | On it |
| Windows | On it | On it | On it | Comes with Folio | On it |
| Docs | Not in the Chassis: its `/docs` is `DocsSite` | No Docs slot: its reader draws documents on `ReaderPage` | On it: one Docs slot | Comes with Folio | Not needed: no written pages |
| Main menu | On it | On it: the mark's, with the writer's own menus in it; on Home the title's | On it | Comes with Folio | On it |
| Phone | On it | Partly: [[../10-products/02-chassis/04-phone\|what is missing]] | On it: a bottom bar of four places and More, and a phone form of Board and Play | Comes with Folio | Partly: a bottom bar; the working screens have no phone form |

Monitor's Home and its four working screens are on [[../09-apps/06-monitor/01-monitor|Monitor app]].

## Pictures

fxr, Home and the editor:

![[../_assets/chassis/fxr-home.png]]

![[../_assets/chassis/fxr-editor.png]]

Folio, the same two, with a host's page between them:

![[../_assets/chassis/folio-home.png]]

![[../_assets/chassis/folio-page.png]]

![[../_assets/chassis/folio-editor.png]]

chess, the same two:

![[../_assets/chassis/chess-home.png]]

![[../_assets/chassis/chess-editor.png]]

## Building one

1. Open fxr's file for the screen first, then Folio's. Where they differ, fxr wins.
2. List the app's places. They are the rows of Home's rail, in one list, with Settings last.
3. Draw Home: `ChassisHome` with `HomeRail` as its `sidebar`.

   ```jsx
   import { useState } from 'react'
   import { Button, HomeRail, IconFrame } from '@kolkrabbi/kol-component'
   import { BrowserTopBar, ChassisHome } from '@kolkrabbi/kol-shell'

   const GAME = <IconFrame size="3xs" name="file" color="green" />
   const FILES = [{ id: 'one', name: 'Morning game', icon: GAME, state: 'open', modified: Date.now() - 7200000, created: Date.now() - 86400000 }, { id: 'two', name: 'Long endgame', icon: GAME, state: 'done', modified: Date.now() - 172800000, created: Date.now() - 259200000 }]
   const STATES = [{ value: 'all', label: 'All games' }, { value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]
   const SORTS = [{ value: 'modified', label: 'Last modified' }, { value: 'created', label: 'Created' }]

   export default function Home() {
     const [state, setState] = useState('all')
     const [sort, setSort] = useState('modified')
     const files = FILES.filter((f) => state === 'all' || f.state === state).sort((a, b) => b[sort] - a[sort])
     return (
       <div className="h-dvh">
         <ChassisHome cards={files} cardProps={{ onOpen: () => {} }}
           columns={[{ accessor: 'name' }, { accessor: 'modified' }, { accessor: 'created' }]}
           controls={{
             filters: [{ id: 'state', label: 'State', value: state, onChange: setState, options: STATES }],
             sort: { value: sort, options: SORTS, onChange: setSort },
           }}
           sidebar={<HomeRail title="Chess" items={[{ id: 'recents', icon: 'clock', label: 'Recents', selected: true }]} account={{ name: 'Ada Berg', initial: 'A' }} />}
           topBar={<BrowserTopBar crumbs={['Recents']} actions={<Button size="md" radius="full" onClick={() => {}}>{GAME}New game</Button>} />} />
       </div>
     )
   }
   ```

   With places, a folder, picking and creating in it: [[../10-products/02-chassis/01-overview|Chassis overview, Adding it]]. It runs in the showcase at `/components/chassis-home`.

   A list over the files (Recents, Drafts, Trash) passes no `title`: its name is the crumb, and the list row stands over the list. A folder passes its name as `title`, and the title row stands there. `listTop` passed by the app wins.

   Handed `cards` alone, Home starts as a list (`view="grid"` starts it as a grid), draws the grid and list switch, holds the view and keeps the choice (`viewKey`, the app's name unless set). The list is a `FilesList` of the same cards, its columns `columns`. A card's `media` is its cover and its row's small picture, its `meta` its line of text. `switch={false}` is the app saying it wants one view.

   On the grid a cover fills a 16 by 9 place. `fit="contain"` shows the whole picture with 8 round it, on the cover's ground, and `coverRatio` is the place's shape (`1 / 1` for photos). A card's `foot` is a row of controls 24 high under its name, such as `Rating` and `RatingFlag`: the card grows by it, a press on one neither selects nor opens the card, and the list does not draw it.

   A Home with more than its files takes `sections`, boxes drawn over Recents: `{ title, count, more, cards }`, `presses` in place of `cards` for buttons, or `content` for the app's own. Under 768 the same props give the phone's Home.

4. Draw one editor screen: `ChassisEditor docked`, navigation in `left`, settings in `right`, tools in `toolbar`. One editor with every region filled, to copy whole, with what never goes in each region beside it: [[../10-products/02-chassis/01-overview|Chassis overview, Adding it]].

   ```jsx
   import { ChassisEditor, LeftRail } from '@kolkrabbi/kol-component'
   import { EditorRightRail, ToolRail } from '@kolkrabbi/kol-shell'

   <ChassisEditor docked left={<LeftRail />} right={<EditorRightRail />} toolbar={<ToolRail />}>
     {canvas}
   </ChassisEditor>
   ```

5. Put `RailSwitcher` left of every screen but Home, once, in the app's frame. Hide it under 768. Home's rail lists the same pages, because Home has no switcher to reach them by.
6. Open Settings with `HubSettingsRail frame="window"`, search with one model: [[30-search-system|Search system]]. Open the keys on `S` with `<CommandOverlay mode="shortcuts" shortcuts={keys} />`, the list Settings takes.

   The frame's wiring is four hooks from kol-shell, each called once in the app's frame. The app writes no `keydown` handler for these keys.

   | Hook | What it does |
   |---|---|
   | `useFrameKeys({ onSearch, onShortcuts })` | ⌘K calls `onSearch`, `S` calls `onShortcuts`. A key with no handler is left to the screen |
   | `useBrowserNav()` | `{ back, forward }` for `BrowserTopBar nav`; a way with nowhere to go is undefined and its arrow is dimmed |
   | `useAccount(client, { onSettings })` | The account's chip, sign-in window and Settings tab: [[31-sign-in\|Sign-in]] |
   | `FrameContext`, `useFrame()`, `useScreenMenus(rows)` | The frame provides an object with `menus`, a `useRef([])`. A screen calls `useScreenMenus` and its rows stand in the main menu while it is up |

   ```jsx
   import { FrameContext, useBrowserNav, useFrameKeys } from '@kolkrabbi/kol-shell'

   const menus = useRef([])
   const nav = useBrowserNav()
   useFrameKeys({ onSearch: () => setSearch((on) => !on), onShortcuts: () => setKeys((on) => !on) })

   <FrameContext.Provider value={{ menus, nav, openSettings }}>…</FrameContext.Provider>
   ```

   The mark's `Menu` takes `menus.current` as one of its groups, and a screen's top bar takes `useFrame().nav`.

7. If the app is a library of documents, do not build a Home. Mount Folio and hand it the app's pages:

   ```jsx
   import { Folio } from '@kolkrabbi/kol-folio'

   <Folio client={client} library={library} base="/" pages={[
     { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: Dashboard },
     'resume',
     'brand',
   ]} />
   ```

8. Walk it: every place from the rail, then Back to the start. One rail on each screen, one lit row, no reload.

9. Give every place a page in [[../09-apps/INDEX|Apps]]. `pnpm validate` fails on a place with none.

A part KOL lacks: [[../10-products/02-chassis/01-overview|Chassis, Rules]].

## Wrong builds

| Build | His words | The rule it broke |
|---|---|---|
| chess, 2026-12-14 | *"WHERE ARE THE RAILS?! one left holds the site nav and features on different pages, right one holds settings. like FXR"* | Left is where you are, right is settings |
| chess, 2026-12-14 | *"even FXRs biggest feature is the home system, but you just took the colors"* | Kolbox is a Style; the frame is the Chassis |
| record, 2026-12-14 | *"this should all be in folio not this view"* | One Home rail holds every place in the app |
| record, 2026-12-14 | *"only studio brings you to a totally different view"* | Every page stands in the one frame, the switcher beside it |
| record, 2026-12-14 | *"you jolt into"* Folio *"but cant get back to dashboard"* | No hop reloads, and Back retraces each one |
| Monitor, 2026-12-27 | *"focus should never appear unless TAB is pressed, I keep saying the same thing to so many repos"* | A focus ring shows only once Tab is pressed |
| chess, 2026-12-27 | *"chess still uses wrong shortcut modal it should be command overlay"* | The keys open in the command window, as ⌘K does |
| Monitor, 2026-12-27 | *"DS own ui not content"* | The app sets which sections and rows its Rail holds |
| Folio, 2026-12-15 | *"seems we are missing the railswitcher? which should hold the different features, like resume dashboard etc."* | The switcher is on every screen but Home; only Home shows the library's rail |

## Main menu

A screen's own menus go in the mark's menu through `useScreenMenus` (kol-shell), each a row that opens to the right, so every command is there with both rails hidden. The file name's menu holds File only.

| App | What the mark's menu holds |
|---|---|
| fxr | Listed screen by screen in `kol-fxr/docs/documentation/01-frame/04-wave-mark-menus.md` |
| Folio | Home, New document, Search; in the writer File, Edit, Insert, Format, View, Tools and Help; Shortcuts, light or dark, Settings |
| chess | Home, Actions, the screen's own rows, About, Settings |

## Switcher states

Measured in fxr, moved here from the Kolbox page 2026-12-15.

From plan-2026-11-20-kolbox-everything-left W1 and W2, after the reference shell (measured in Chrome 2026-11-20). There is no
top rail: its file is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/024-rail/top-rail-retired/`.

| Part | What it is | Where |
|---|---|---|
| `RailSwitcher variant="kolbox"` | The narrow rail at the far left on every screen but Home: the mark (opens the screen's main menu), a divider, File, Home, the open screen's own tools, and Settings at the foot. 49 wide (48 and its edge line), each space a 32 tile 8 apart by a gap, 18 glyphs drawing 14 tall (the 24 set fills 18 of its box, so 18 is what draws 14), the lit space on the accent tint with the accent glyph; each row has its tooltip. Under 768 it steps aside for the phone's bottom bar | kol-component `organisms/RailSwitcher.jsx`; mounted by `KolboxView.jsx` |
| The left rail's top | The file name (its split button and menu) and the button that undocks, named Undock; `RailPill`'s, which docks again, is named Dock | `ui/LeftRail.jsx`, `pages/Editor.jsx` |
| The right rail's top | Row one the account, Preview and Export; row two the zoom at the right | `ui/RightRail.jsx` (`RightRailTop`, through `RailTop`) |
| Docked | RailSwitcher, both rails at the edges, the dock | `app/chrome.js` `ui: 'docked'` |
| Undocked (Dock / undock, ⇧⌘§) | As Figma's minimized UI (plan-2026-12-16-minimized-ui W2, KOL's parts; kol-fxr draws the older form until its ticket): the canvas edge to edge, the dock stays. Left, `RailPill`, 48 high at radius 12 (the mark opens the main menu, the file name, the toggle that docks again), with `LeftRail float`'s Pages and Layers pieces under it: KOL keeps Layers in view, where Figma floats none (his ruling 2026-12-16). Right, `RailPillRight` holding the screen's `EditorRightRail` whole as one floating card at radius 12: the rail's top (account, play, Export; Design and Prototype with the zoom), the selection's header, its sections; as tall as its content, at most the canvas less 12 top and foot, the body scrolling; its top level with the pill's. Both stacks sit 12 inside the rulers when they show and 12 from the canvas's edge when not: `ChassisEditor docked rulers` sets `--kol-canvas-ruler` (18) on the canvas, which they read. The dock stays 12 from the foot; there is no bottom ruler. With a `toolbar`, `ChassisEditor docked` sets `--kol-canvas-dock` on the same canvas: the height the dock covers at its foot (60: the bar's 48 and the 12 under it), `0px` with none and on a phone, so a picture fits with `pb-(--kol-canvas-dock)`; the `canvasFooter` is not in it | kol-component `organisms/LeftRail.jsx`, `utilities/ChassisEditor.jsx`; kol-shell `RightRail.jsx` |
| Hidden (Show/Hide UI, §) | The canvas alone; the key returns to the state it was pressed in | `app/chrome.js` |
| Minimize left navigation bar (`\`) | RailSwitcher goes on every screen, the left rail moves to the edge; on the editor the mark then stands before the file name. In kolbox the rails' own key is ⇧\ (the editor's left rail, Labs' rails, Home's rail) | View menu, `app/chrome.js` `useSwitcherKey` |
| Media | Opens from the main menu, the Library on its MEDIA tab: the host's media client, or the editor's sample library with its one line | kol-fxr `src/editor/pages/Library.jsx`, `app/sampleMedia.js` |
| Home's files | Several select (press, ⇧ range, ⌘ add, a band over the ground); the menu's verbs act on all; they drag onto a rail folder or Trash, lit while over it | kol-fxr `src/editor/pages/Home.jsx`, `ui/HomeRail.jsx` |
| Rail sizes | Each rail resizes by a drag on its canvas-side edge (`col-resize`), the Pages and Layers line by a drag (`row-resize`); floor 240 for the rails, 96 for Pages, the kit's ceiling three times the default; a double press puts it back; remembered. `ChassisEditor docked resizable` wraps both rails itself; a rail handed over already in a `RailResize` gets no second edge | `app/RailResize.jsx` on the kit's `useDragResize`, the sizes in `kolbox.css` |

The state, the floating choice and the sizes are kept in this browser profile's storage, as the rulers are. The View
menu's rows are [35]: Minimize left navigation bar, Dock / undock, Show/Hide UI, Panels.

## Behaviour

One set for every kolbox screen, carried by the shared parts so a fix reaches every place at once (plan
2026-11-19-kolbox-whats-left T5; the audit's rows in [[../../operations/07-apps-tier/11-kolbox-audit|Kolbox audit]]).
Where nothing was ruled, the reference editor was read.

| Area | The behaviour | Where it lives |
|---|---|---|
| Control | Works, or is dimmed with its reason in a tooltip, or is not drawn. Never live and dead | the inspector's `Act` (`reason`) and `Dim` (`editor/properties/parts.jsx`) |
| Field | One click selects the whole value; a second places the caret | `Input variant="kolbox"`, `selectOnFirstPress` |
| Field | Plain words: `md` with no glyph is 8 in, as `sm`; `sm` with `text` sets the sans 11 / 16, unset it keeps the mono for values (2026-11-28) | `Input variant="kolbox"` `text` |
| Field | Enter or leaving commits a changed value | `useKolboxField` (Input's `onCommit`) |
| Rail keys | `[` hides or shows the left rail, `]` the right. They are the frame's own: `ChassisEditor` binds them and remembers the two states, so an app writes nothing and lists nothing. Off while typing in a field, on key repeat and with a modifier held. A key on a side with no rail does nothing; no other part takes these keys. An app that owns the state hands it in (`leftHidden`, `onLeftHidden`); `railKeys={false}` turns them off | `ChassisEditor`, `useRailKeys` with `EDITOR_RAIL_KEYS` |
| Frame keys | ⌘K opens the search, in a text field too; `S` opens the shortcuts, not while typing. Neither answers on key repeat or with Shift or Alt held. ⌘, is the settings window's own (`HubSettingsRail onOpen`) | `useFrameKeys` (kol-shell) |
| Back and Forward | Each arrow is dimmed when there is no screen of the app that way; a push ends what was forward; a reload keeps it | `useBrowserNav` (kol-shell) |
| Settings | The settings window lists what holds everywhere first, then the sections of the screen he is on. A row that acts on another screen is not listed: the app marks a section with its screen (`screen: 'board'`, or a list) and hands the window the current one | `HubSettingsRail` (`screen`, and `screen` on a section) |
| Field | Escape puts back the value from before the edit and leaves the field; the next Escape reaches the window or the editor | `useKolboxField` |
| Field | ArrowUp and ArrowDown step a number by 1, with Shift by 10, and commit; a hex does not step | `useKolboxField`, `stepText`; `ColorInputRow variant="kolbox"`'s hex and opacity |
| Field | Differing values read "Mixed"; an edit applies to all | the many-selected inspector |
| Mixed content | Several layers selected (15.5, Figma): Effects whose layers do not carry the same rows in the same order, and Fill or Stroke whose lists differ (a layer with none is left out; a styled row matches by its style), list nothing and read "Click + to replace mixed content"; the plus replaces every layer's rows with the new one in one undo step. The same rows draw once; an effect setting, a stroke weight or position the layers do not share reads "Mixed" in its field | `editor/Properties.jsx` (`MultiProperties`, `paintsOf`, `fxSigOf`), `ui/PopoverEffect.jsx` (`mixed`) |
| Effect | With several layers selected every effect opens on the selection: each layer carries its own copy with the same settings (never one combined shape), one undo step. Generate and Repeat's window shows the first layer's row, reads Mixed beside a control the rows disagree on, and its Apply, Live preview, Cancel and Expand act on every row (a Repeat of its own layer stays its own). Tune's stage shows the first shape; Done writes each tunable layer its own Tune row, fitted to its box (Modify on the layer's outline reads each layer's own). Pattern, kinetic type and loop open their card on the first row and write the same patch to every row | `editor/generate/GeneratorWindow.jsx` (`editContentAll`), `editor/generate/ContentScopeAll.jsx`, `editor/tune/TuneMode.jsx` (`openTune`'s `more`) |
| Menu | Opens with no row lit; the accent follows the pointer or the keys; the current choice carries a check, no fill | `Menu variant="kolbox"` (`highlighted` marks the chosen row only), `MenuDropdown variant="kolbox"` |
| Menu | A letter moves to the next row starting with it; Escape closes | `Menu variant="kolbox"` |
| Menu | A MenuDropdown's list opens under its field, 4 apart, and over it only when there is no room under; `align="right"` puts the right edges together (2026-11-28, was laid over the field) | `MenuDropdown variant="kolbox"`, `PopoverLayer` `bottom-start` / `bottom-end` |
| Menu | A row that does not apply is greyed, no tooltip, as the reference's menu rows | `Menu variant="kolbox"` |
| Window | A window beside the rail holds through a press on the empty canvas (the press is spent, so the selection it edits stays); a press on a layer selects that layer; it closes by its close, Escape or its caller's toggle | `PopoverPanel variant="kolbox"` (`PopoverLayer` kind `popover`) |
| Window | A dialog (Settings, Media, the search modal, a confirm) closes on a press outside | `ModalDialog variant="kolbox"`, `CommandOverlay` |
| Tooltip | Every icon-only button shows its name; one already inside a tooltip keeps that one | `Button variant="kolbox"` `iconOnly` (its `aria-label`), `Tooltip variant="kolbox"` `asChild` |
| Tooltip | Opens after 1000 ms of rest (`delay`), at once within 500 ms of the last tip closing, closes at once on leave, press or blur; 24 high, 4 by 8, radius 5 on `--kol-ui-tooltip`, white 11 / 16 at 450, a 14 by 7 point, under its trigger 6 clear and over it when there is no room (2026-11-28) | `Tooltip variant="kolbox"` |
| Window | A prompt or confirm acts on Enter's key up, so the opener that takes the focus back never hears the press (2026-11-28) | `ModalProvider`, `useModal` |
| Right-click | The canvas and a Layers row list the same rows; the row's adds Rename | `editor/layers/LayerMenu.jsx` |
| Right-click | A page: Copy link to page, Rename, Duplicate, Move up, Move down, Delete | `pages/Editor.jsx` |
| Layers keys | The arrange keys on the selected row, one undo step a press: ⌘] (⌘Ä) one row up, ⌘[ (⌘Ö) one row down, ] (Ä) to the top of its siblings, [ (Ö) to the bottom. One row is a row as drawn: past a frame's first or last layer the row leaves the frame, and a page row that meets a frame goes in at its near end. A group's child moves among the group's children | `ui/listMoves.js` (`rowStep`, `rowEnd`, on the engine's `placeLayer`) |
| Touch drag | A finger held still 250 ms on a Layers or Pages row lifts it and the list stops scrolling under it; a finger that moves sooner scrolls | `ui/listMoves.js` (`useTouchHold`) |
| Pages drag | A page row drags to a new place by mouse or touch, with the drop line Layers draws; one undo step through the engine's `movePage`; Escape cancels | `ui/LeftRail.jsx` (`Pages`) |
| Find | ⌘F (or the Pages search icon) opens find in the place of Pages and Layers: the field, the options (Find or Replace; All, Text, Frame / Group, Image, Shape, Other with counts; Match case; Whole words) and the close; in Replace, "Replace with…" and Replace and Replace all; then `N results · This page` (or All pages, grouped under each page with its count) with the previous and next arrows, each hit its type icon and its name with the match in bold accent, and on This page "See results on other pages". Layer names and the words in text layers match. Enter selects the next hit (the first press the lit one), ⇧Enter the one before, opening its page and zooming to it. Replace and Replace all change the words in text layers only, each one undo step across pages; names are not touched. Escape or the close puts Pages and Layers back; the browser's find bar does not open | `ui/Find.jsx`, the engine's `replaceTexts` (`compose/state.jsx`) |
| Export | The Export window writes the frame, the selection or every frame as PNG, JPG, SVG, PDF or Video; video bakes one loop per picture, several in one .zip, its progress at the window's foot | `editor/export/WindowExport.jsx`, `render.js` (`regionVideos`) |
| Export | A rail export row is: scale (none for SVG), format PNG, JPG, SVG or PDF, a minus, and a suffix under them (empty, a scale over 1 writes `@2x`). JPG is the PNG on white; PDF is one page the picture's size in points holding that JPG, written by `pdfOf` with no library | `editor/properties/Export.jsx`, `render.js` |
| Export | With nothing selected the section is the page's: its plus adds a row and Export writes one picture of the whole page, every frame and layer in their bounds | `editor/properties/Export.jsx` (`page`), `render.js` (`page`) |
| File | Media kept writes photos and video clips into the file as data: the portable `.kol.json` any clip, the browser's library clips up to 1.5 MB (bigger ones keep their address, so a save never overruns the storage) | `files/portable.js` (`keep`, `LIBRARY_CLIP_BYTES`), `render.js` (`inlineMedia`) |
| Frame | A frame turns: the Rotation field, Rotate 90° right (the same button as a shape's: 45 to 135) and the selection's corner zones; its layers turn with it about its centre, on the canvas and in export (a turned frame exports in the box that holds it turned) | the engine's `turnMembers` (`compose/frame.js`), `editor/properties/Canvas.jsx` |
| Frame | Clip content (Layout, under W and H; on for a new frame): its layers are cut to its outline on the canvas, the cut part neither drawn nor pressed, and in export; its own stroke is not cut; a layer being dragged is drawn whole until it is let go | `compose/CanvasArea.jsx` (`layerStack`), `compose/build.js` |
| Frame | A drop in Layers moves a layer into, out of and between frames; a layer dragged off its frame on the canvas leaves it; ⌘D on a frame copies its layers into the copy; Use as mask is in its menu, masking the layer under it | `compose/frame.js` (`placeInList`), `compose/state.jsx` (`duplicateLayer`), `compose/masks.js` |
| Frame | Its header has no actions (no mask, boolean or nodes); alone on its page it draws no alignment row. Create component is drawn nowhere: components are parked | `editor/properties/Sections.jsx` (`HeaderActions`, `PositionSection alignable`) |
| Styles | A color style or a text style is a name and a value kept with the file (`styles` in the file, the draft and the portable `.kol.json`). Fill, Stroke, the Page row and Typography each have a Styles button: it lists the file's styles (a swatch or "Ag" in the style's font with its size and line height, the one in use checked); a press applies it, the plus saves the current value as a new style and opens its settings (name, value, Delete style). With several rows the button works on the top row; a row that uses a style shows its swatch and name, a press on it opens the list for that row, its link icon detaches it. The Color window's Add style and the Page's Styles list (text styles, then color styles, each opening its settings) save and edit them too | `compose/styles.js`, `editor/properties/Styles.jsx` |
| Styles | A style's change reaches every layer that uses it on every page, and a page that follows it, in one undo step; a removed style leaves each layer its value; a direct edit (a type value, the Color window, the page row) detaches the style, keeping the value | `compose/state.jsx` (`updateStyle`, `removeStyle`), `editor/properties/Typography.jsx`, `color/useColorTarget.js` |
| Stroke | Position Inside, Center or Outside on a rectangle, an ellipse and a frame; Individual sides opens top, right, bottom and left weights on a rectangle and a frame; unset reads Inside on every side, as before | `compose/stroke.js`, `editor/properties/Sections.jsx` (`StrokeLine`) |
| Fill, Stroke | Several of each on shapes, paths and frames: the plus adds a row on top (a fill `#d9d9d9`, a stroke black), each row with its color, opacity, eye and minus; listed top first, drawn bottom first, strokes over fills; the own row's minus brings the next row down. Kept as `fills` and `strokes` over the layer's own fill and stroke, so an old file opens as it was | `compose/layerModel.js` (`paintStack`), `editor/properties/Sections.jsx` (`PaintRows`) |
| Colour | Edit, Color is greyed with nothing selected; the eyedropper shows its cursor until a press or Escape | `editor/MenuBar.jsx`, the engine's `pickFromCanvas` |
