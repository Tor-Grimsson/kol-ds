# @kolkrabbi/kol-shell

## 0.199.0: 2026-12-31

- `ChassisHome`, `CatalogListing`: from 200 files on, the list draws only the rows near the screen, as the grid does; build `cards` and `columns` once to keep a click cheap.
- Needs kol-component 0.493.0 (`FilesList hold`).
- New: `MobilePicker`, a press on mobile that opens a list in a rail, and a pick closes it. Takes `icon`, `label`, `options`, `value`, `onPick`, or `groups` for several lists.
- The filter press of `ChassisHome` and `MobileFiles` is drawn with `MobilePicker`; it looks the same.
- `CatalogSearch` draws more rows with kol-component's `useLoadMore`, one batch each time the end comes near.
- New: `useFrameKeys({ onSearch, onShortcuts })`, the app frame's ⌘K and `S`, off on key repeat and with Shift or Alt; `S` is off while typing.
- New: `FrameContext` and `useFrame()`, the object an app's frame hands its screens; `useScreenMenus(rows)`, a screen's own rows in the main menu while it is up.
- New: `useBrowserNav()`, Back and Forward for `BrowserTopBar nav` from the browser's history; an arrow with nowhere to go is dimmed.
- New: `useAccount(client, { onSettings })`, an open app's account in one call: the chip and menu for `HomeRail`, the sign-in window and the Account tab.
- `HomeSections` cards take `media`, a node in place of `src`.
- New export: `PHONE_TYPE`, the mobile type sizes and weights as class strings.

## 0.198.0: 2026-12-31

- `CatalogListing`, `ChassisHome`: from 200 cards on, the grid draws only the rows near the screen and holds the place of the others. 5,000 cards: 36 to 60 drawn, a draw under 7 ms. The rows are taken to be one height.
- A card whose object is the same one as before is not drawn again when another is selected. A host that builds its `cards` once (`useMemo`) gets it.

## 0.197.0: 2026-12-31

- BREAKING, change of look: `SignInPage` draws its form in KOL's window (`ModalShell`), still, in the middle of a sunken ground with a pattern of dots. `picture` takes the host's own picture for the ground. On a phone the page takes the phone's sizes. No prop changed.

## 0.196.0: 2026-12-31

- `ChassisHome`, `CatalogListing`: `fit` (`'cover'`, `'contain'`) and `coverRatio` (`16 / 9`). `contain` shows the whole picture with 8 round it.
- A card in `cards` takes `foot`, a row under the name for controls 24 high. A press inside it does not select or open the card. Not drawn in the list.
- Needs kol-component 0.487.0, kol-icons 0.91.0 and kol-theme 0.320.0.

## 0.195.0: 2026-12-31

- BREAKING: `ChassisHome` starts as a list. `view` defaults to `'list'`, and the list's top row shows when there is no `title`. Pass `view="grid"` to keep the grid.
- BREAKING, change of look: `EditorRightRail` fills its tab row, so the tabs spread across the rail.
- `EditorRightRail`: `footer`. `RightRailTop`: its first row is at least 48 high.
- `PhonePage`: a ghost icon button at the right edge ends on the 16 margin.
- `DocsSite`: the back button stands 12 from the foot, in the Rail's foot. It was 16.
- Needs kol-component 0.485.0 and kol-theme 0.319.0.

## 0.194.0: 2026-12-31

- `DeckScreenChrome`: its file head is `RailHeader`'s `file`. Same props.
- `OutputFrame` is the old name of a floating `Output`. Same props. Its marks `data-output-place` and `data-output-frame` are gone.
- `HomeSections` draws its covers with `Output`. Needs the kol-component that ships `Output`.

## 0.193.0: 2026-12-30

- `Transport`: `showLength` draws `length` after the time, to read only, in the picked unit (`1.20 s / 5.00 s`). With `onLength` it stays editable in the window.
- `Transport`: `lengthLabel` is the length as text, for a `time` that is text.
- `Transport`: `onStep` is drawn when `time` is a number too, one step on each side of the time and its length, off with `atStart` and `atEnd`.
- `ChassisHome` handed `cards` alone holds the view: it draws the grid and list switch, keeps the choice (`viewKey`), and draws the list as a `FilesList` of the same cards (`columns`). `switch={false}` is one view. A card takes `media` and `meta`.
- `ChassisHome` with its own `list`, no `controls.onView` and no `switch={false}` warns in dev. `ToolRail` inside a `ToolRail` warns in dev. `CatalogFrame` passes extra attributes to its root.
- `ShellLayout`: the header's sections are links. A command-click opens the section in a new tab; a plain click routes as before.
- `ChassisHome` (new name of `CatalogHome`): the same part, the same props. `CatalogHome` resolves for one release.

## 0.192.1: 2026-12-29

- `HomeSections`: on mobile, a Start button with a menu has no pressed state.
- `PhoneNav`: a place with a menu, and More, have no open or pressed state. The open page stays the lit one.

## 0.192.0: 2026-12-29

- `AppClassic` (new): the Classic app frame, in three steps. `step="frame"` is the app rail beside the page, `"pages"` adds the standard pages, `"studio"` adds Library, Create and the studio.
- `AppShell`, `AppHub` and `AppStudio` are deprecated: old names of `AppClassic`, the same props. They still work.
- `DocsSite`: a wikilink in a heading reads as its label in On this page and in search, and the entry jumps to the heading.
- `DocsCards`: a long path breaks inside its card.
- `AppLanding`: `pictureAlt`, the words that stand for the `split` picture.
- Needs kol-framework 0.98.0.

## 0.191.1: 2026-12-29

- Zoom, a Home button with a menu, and the name and More on a working screen have no open state.
- Needs kol-component 0.475.1 and kol-theme 0.315.1.

## 0.191.0: 2026-12-29

- `MobileHome`, `MobileFiles`, `MobileFileList`, `MobileBrowse`, `MobileWork`, `MobileTools`, `MobileStart` and `MobilePlaces` (new): the screens an app is made of on mobile. Each is a frame, and the app hands in what stands in it.
- BREAKING: `PhoneNav` has at most four places. With more, the first three stand there and More has the rest. A place takes `menu`, its pages, and `tools` makes it the bar of a working screen.
- BREAKING: `HomePhone` has no Create button, and `onNew` and `createRows` do nothing.
- BREAKING: `CatalogFrame` has no `home` and does not draw `sidebar` on mobile. It takes `places`.
- CHANGE OF LOOK: `PhoneTopBar` has no band. Its buttons and the name stand on a round see-through fill.
- CHANGE OF LOOK: what scrolls up on a `PhonePage` blurs under the status bar.
- `DocsSite` has a search over every page's text on ⌘K: titles, headings and paragraphs, and a hit goes to its heading. `/` goes to the rail's filter.
- `DocsSearch` and `DocsPlaces` (new) are its search and, on mobile, its list of pages in a rail from the foot.
- Needs kol-component 0.475.0, kol-framework 0.97.0, kol-icons 0.88.0 and kol-theme 0.315.0.

## 0.190.0: 2026-12-29

- `DocsSite` (new): a docs site whole, outside the Chassis: the top bar over the full width, the pages in the left rail under a filter, a front page of cards, and each page with its path, On this page and Copy page.
- BREAKING: `DocsRail` has a filter at its head in place of the title and the search icon. `/` and ⌘K go to it, and ⌘F is the browser's again. It takes `footer`.
- BREAKING: `DocsTopRail` is 64 high with a line under it, and is the first row of a column; it was fixed.
- BREAKING: `PhoneRail` and `PhoneWindowRail` have no rule for a tablet: from the foot, the screen's width. `data-side` is gone.
- CHANGE OF LOOK: `ReaderPage` with `ground` stands on the primary surface.
- CHANGE OF LOOK: `PhoneNav` is round at both ends, as is its lit place, and stands 21 above the foot whatever the safe area is.
- CHANGE OF LOOK: `HomeSections` on a desk has nothing round its sections.
- CHANGE OF LOOK: `DocsArticle`: On this page is 192 wide (was 240) and the text starts at the path's left.
- `useStyle` with nothing saved and no fallback keeps Kolbox when the app's own `<html>` says `data-theme-variant="kolbox"`. It was put on Classic.
- Needs kol-component 0.474.0 and kol-theme 0.314.0.

## 0.189.0: 2026-12-29

- BREAKING: `ScreenLanding`, `ScreenSettings` and `ScreenLogIn` are gone. Use `AppLanding`, `HubSettingsRail frame="window"` and `WindowSignIn`.
- BREAKING: `HomePhone` has no `card` and `onGotIt`; `ScreenFile` has no `comments`.
- `AppLanding` takes `variant`: `window`, `stage`, `sentence` or `split` (the default).
- A tablet held upright gets the mobile layout, with `PhoneRail` 360 wide at the right. `PhonePage` and `PhoneLayout` take `wide`; `PhoneRail` and `PhoneWindowRail` take `fit`.
- `PhoneNav` has a fill that stands off the page. `PhoneTopBar`'s More closes on a second press.
- `HomePhone` lists the files as rows down the page. A section's `strip` puts its cards in a row that scrolls sideways.
- `AppShell`'s `drawerBelow` follows the mobile rule when it is not set; it was 768.
- Needs kol-component 0.473.0, kol-framework 0.96.0 and kol-theme 0.313.0.

## 0.188.0: 2026-12-29

- `CatalogFrame` and `CatalogHome` under 768 open the Menu rail from the foot, where it floated at the left. `DocsArticle` and Folio's browser get it too.
- `CatalogHome`'s Filter and sort under 768 opens a rail from the foot, where it was a menu.
- `CatalogSearch` under 768 carries `data-density="phone"` on its own, so its table and controls have the phone's text and sizes; with `flow` its table stands on the page's margin.
- `WindowSignIn` under 768 stands in a rail from the foot, its fields and buttons 44 high; it floated as a window.
- `DocsArticle`'s usage comment: the text variant is `docs` on a phone too.
- `PhoneTopBar`: the name starts on the margin and has 27 more room, so "Packing + Lloyd" shows whole at 390. The filled button and `PhoneHoldButton` take the phone's strong weight, 600.
- A `PhoneRail` head's filled button ends on the 16 margin; it ended at 382 of 390.
- Needs kol-component 0.472.0 and kol-theme 0.312.0.

## 0.187.0: 2026-12-29

- `PhoneLayout` (new): an app's frame on a phone: its places, a title or a bar, and one rail.
- `HomeSections` (new): a Home's sections. `CatalogHome` and `HomePhone` take `sections`; `HomePhone` takes `title`.
- CHANGE OF LOOK: `CatalogHome` draws its own phone page under 768: a large title and one list, the name over its date.
- `CatalogHome`: `cards` no longer defaults to an empty list. Leave it out and `list` is drawn.
- CHANGE OF LOOK: `PhoneNav` has the tool rail's ground, corner and lit square.
- `HubSettingsRail frame="window"` is a phone rail page under 768.
- BREAKING: `ReaderPage` has no `railHeader`. `toc` is a plain column beside the text, and `top` spans both.
- CHANGE OF LOOK: `DocsArticle` has no line and no head on On this page, `actions` stand in the top bar, and the title is 32, was 64. Pass `MarkdownBody variant="docs"`.
- `DocsTopRail` is 49 high with no line. `DocsHome`'s title is 32.
- `BrowserTopBar` and a page in `AppShell` with the phone's bar stand clear of the phone's status bar.
- Needs kol-component 0.471.0 and kol-theme 0.311.0.

## 0.186.0: 2026-12-28

- `OutputFrame` resizes from any edge or corner, with nothing drawn; the pointer changes. `resize="grip"` is the grip as before, `"both"` has the two, `false` neither. Needs the kol-component release after 0.469.0.
- `OutputFrame` takes `aspect` (`"locked"`, the default, `"free"` or a number; Shift held turns one into the other) and `handles`, which sides resize.
- `DocsArticle` takes `leftOpen`, `onLeftOpenChange`, `rightOpen` and `onRightOpenChange`: the app holds the two rails. `railKeys` binds `[` and `]` to them.
- `DocsArticle` takes `foldersOpen` (`'all'`, `'current'`, `'none'` or a function), and `openFolders` with `onOpenFoldersChange` for an app that holds them.
- `DocsArticle` takes `headingLevels` (default `[2]`), the deeper level indented, and `renderRail`, the app's own left rail.

## 0.185.0: 2026-12-28

- `AppShell` and `AppHub` take `groups`, `account` and `defaultOpen`, passed to the rail. The groups' rows are in the phone bar, the search and the Option number keys too; the account is drawn in the rail only.
- A rail row of `AppShell` and `AppHub` takes `count` and `trailing`, at its right end.
- The side rail of every `AppShell` and `AppHub` app has a new look and is 256 wide when open: see kol-component and kol-theme. Needs both.

## 0.184.0: 2026-12-27

- `RightRail` takes `children`: the page's own block under the title, in place of its headings.
- `ReaderPage` takes `top`, a bar over the text column only, and `railHeader`, the right rail's head. The right rail runs the page's full height beside the bar.
- `DocsArticle`: the top bar ends where On this page begins. The rail's head is the editor's right rail's, its title On this page and `actions` at its right; the list stands 16 in, 24 before. With no chapters, or under 1024, `actions` stays in the top bar.
- `DocsArticle`: a row of `pages` may hold `pages` of its own, which stand under its name in the rail.
- `DocsArticle` on a phone: the button at the title's right opens the pages, the open one lit, over the page's chapters. It is there on a page with no chapters too.
- `CatalogSearch flow` draws more rows by itself when the first 60 do not fill the page. On a tall window it stopped at 60.
- No em dash in any text it draws: a colon, a comma or two sentences stand in its place.
- `CatalogSearch` and `CatalogGrid browser` take `stacked`: the grid's cards one a line, 8 apart, for a card as wide as the listing.
- `CatalogSearch` takes `foldFilters`: every filter in one Filter button, each opening its own list, the ones that are on at its top.
- `PhoneListRow` takes `value`, at its right, and `variant="tile"`: the row on a fill of its own, the lit one inside the accent line.

## 0.183.0: 2026-12-27

- `useColors` (new, with `applyColors`, `readColors`, `resetColors`, `COLORS_KEY` and `COLORS_OPTIONS`): the app's colours apart from its style, stamped as `data-theme-colors` and saved as `kol-colors`. `useStyle` works as before. Needs kol-theme 0.308.0.
- `HubSettingsRail`'s window has a Colours row under Style: As the style, Classic, Kolbox. `display` takes `colors: false`, `colorsDefault`, and `colors` with `onColors`.
- `useStyle` switches on the rule that a focus ring shows only once Tab is pressed.
- `OutputFrame` moves by a drag and resizes by a grip you can see; neither calls `onGo`. It takes `corner` and `storageKey`. Needs kol-component 0.467.0.

## 0.182.0: 2026-12-26

- `DocsRail` has no Filter field: the search icon in its head, ⌘F, `/` and ⌘K open find in its place. `filterRef` is given `{ focus() }`, no longer the input. Needs kol-component 0.466.0.
- `HubSettingsRail` takes `screen`; a section marked with `screen` shows only on that screen.
- `ShellLayout` binds `[` and `]` through `useRailKeys`.
- `ReaderPage` takes `ground` (on for `docs`, off for `article`), which puts the page on the canvas ground; `DocsTopRail` stands on the rails' ground; the face on its name and on `DocsHome`'s title now applies; headings clear the On this page bar under 1024.
- Needs kol-component 0.466.0.
- `DocsArticle` (new): an app's written page beside a rail of its pages and the open page's chapters, with the breadcrumb and On this page.
- `PageDocked` (new): a page inside a docked screen, `title`, `actions` and `children` on the page's ground.
- `PhonePage`, `PhoneRow`, `PhoneRailPage` and `PhoneDeskOnly` (new): a phone's list screen, its row, a page standing in the rail, and the card for a screen a phone does not carry.
- `PhoneRail` takes `half` (px or a ref) for where its middle rest begins. With `head` unset it draws no head row and the tabs show at `min`. `min` adds the safe bottom, and an open catalog covers the places bar.
- `PhoneNav`: the lit item's icon and name are one colour, one item is lit at a time, and the bar sits `max(21px, safe bottom)` off the foot.
- `PhoneRail` takes `top="safe"`: a window that opens just under the status band.
- `ScreenSettings` stands on the phone margin and type, sets `data-density="phone"`, and takes `account={false}` for an app with no accounts. `MobileNavBar`'s Done is the quiet button the rail's windows use, on the phone margin.
- `PhoneTopBar` stands on the phone margin (16), 8 before. `PhoneCatalog`'s rows stand on it too.
- `DocsArticle` takes `phone`: the page alone in one column, its chapters in a `PhoneRail`.
- `MobileScreen` reads `--kol-safe-top`.
- `WindowSignIn`: a field with `type: 'password'` is a password input with its eye. It was drawn with no type, so what was typed showed.
- `OutputFrame` (new): the output's picture in the stage's bottom right corner, `label`, `onGo` and `canvasRef`. You draw the canvas. Its shadow is `--kol-shadow-float`.
- ToolRail's tools with `onClick` take `lit`, grey while what they switch is on.
- Needs kol-theme 0.307.0.
- `PhoneScreen` (new), with `PhoneTitleBar`, `PhoneFootBar`, `PhoneHero`, `PhoneTabs`, `PhoneCard`, `PhoneFigures`, `PhoneTable`, `PhoneValueRow`, `PhoneChips`, `PhoneStepper`, `PhoneSection`, `PhoneStrip`, `PhoneStack`, `PhonePress`, `PhoneListRow`, `PhoneCaption`, `PhoneWindow` and `PhoneWindowRail`: a phone's full screen and the parts its pages are made of. An app's screen wires data to them and holds no layout.
- `PhonePage` takes `action`, a press held above the places bar.
- `PhoneNav` takes `more="list"`: More opens the places past the bar as a full list from the foot. The lit place's icon is the solid one where the set has it.
- `ScreenSettings`: captions in capitals, rows 45 high, and a row may be `{ label, choice: { value, options, onChange } }`, its value at the right and a press opening the list. `MobileSettingsRow` is a full-width row with a hairline.
- `PhoneTopBar`: the chevron is small and grey on the title's line.

## 0.181.0: 2026-12-25

- BREAKING: `DocumentCapsule`, `FooterStrip`, `PanelsRestore`, `PeriodNav`, `RailFlyout`, `SceneBreadcrumb`, `TopControlsBar` and `ZoomReadout` are gone, and `ToolRailSlot` with them. What to write instead is in `docs/operations/01-release/04-retirements.md`.
- BREAKING: `AppCarousel`, `HubHome`, `HubLanding`, `RailTrigger`, `ShellNavColumn`, `ShellRail` and `TouchDeviceOverlay` are no longer exported; the part that draws each one is. `ShellRailModeContext` and `useTouchPrimary` stay.
- Needs kol-component 0.465.0 and kol-framework 0.92.0.

## 0.180.0: 2026-12-25

- `HubLanding` (new): a hub's front page when nobody is signed in. AppHub draws it for `home.signedOut`, or a `home.stage` with no files, as before; `home` takes the same props.
- BREAKING: HubHome is the signed-in Home only. `signedOut`, `stage`, `chromes`, `surface`, `signInAction`, `signedOutActions`, `signInForm` and `dockMore` are HubLanding's (`surface` is gone).
- `CatalogFrame` (new): the frame a file browser stands in, `sidebar` beside the page, with `home`. CatalogHome is drawn in it.
- BREAKING: CatalogPage's `browser`, `sidebar` and `home` are gone; write `<CatalogFrame sidebar={...}>`.
- BREAKING: AccountForm's `variant="box"` and `surface` are gone; put the form on your own box. Its title and its lines are the UI text now, not the mono and the eyebrow.
- StudioCreate's zoom is kol-component's `ZoomBar`.
- StudioDetail draws its sections as `SectionText` and its rows as `SpecList`: a line between rows, the value at the right, `kind` before the label and `hint` after the value.
- Needs kol-component 0.464.0.

## 0.179.0: 2026-12-25

- `PhoneNav` (new): an app's places on a phone, the labelled bar at the foot of the screen. It is what `AppFloatNav variant="phone" labels` drew, with the same `items`, `currentPath`, `onNavigate` and `iconComponent`. It has one look, so it takes no `variant` and no `labels`.
- BREAKING: `AppFloatNav` and `APP_FLOAT_NAV_VARIANTS` are gone, with the dock, the panel, the transport, the toolbar and the bar without labels. The phone bar is `PhoneNav`, the transport is `Transport`.
- BREAKING: AppShell on a phone draws `PhoneNav` for `touch="bar"` and `touch="pill"`, which are now the same. `touch="floats"`, `floats`, `navVariant` and `moreItems` are gone. `barActions` come after the places, and `phoneNav.sheetItems` are the rows after the first four.
- BREAKING: HubHome's signed-out Home draws its `chromes` in `PhoneNav` on a phone and nothing on a desk; a chrome's `sub` is not drawn.
- BREAKING: `MenuFloat` and `MenuFloatRows` are no longer exported; use kol-component's `MenuList`.
- RailTrigger, PanelsRestore and DocumentCapsule open a `Menu`, and the phone screens' menus are a `MenuList` at phone density. Their props are unchanged.
- FloatActionMenu is a `Button` and a `MenuList`, with the same props.
- Needs kol-component 0.463.0 and kol-theme 0.305.0.

## 0.178.0: 2026-12-21

- CatalogFile: the actions sit beside the name, not under the sections (kol-fxr plan 115).
- CatalogHome draws its files through the same listing as CatalogLibrary: picking with click, Shift and Cmd, the drag band and drops.

## 0.177.1: 2026-12-21

- BrowseControls' grid or list switch is ToggleGroup's `variant="icons"` again, the joined group with only the on icon lit; 0.177.0 dropped `icons` without the new name and drew the grey track (BrowseControlsViewIcons).

## 0.177.0: 2026-12-21

- Comments and More on the phone's file screen are two round Buttons, 8 apart, and no longer one joined bar.
- BREAKING: the old names are gone: `TabStrip`. Each one's replacement is in `docs/operations/01-release/04-retirements.md` under Dropped 2026-12-20.
- The icon buttons in CatalogPage and StudioCreate use Button's `primary` and `ghost`.
- The docs site's shell lives here: ShellLayout, ShellRail, RightRail and their contexts, from kol-workshop. Needs `react-router-dom`, and brings kol-markdown and kol-search.
- Its settings rows are LabeledControls.
- Its search fields are `<Input type="search">`, and its copy, close and row menu buttons are Buttons.
- ToolRail's `variant` is `tools` (the default) or `labels`, and both take `orientation`; labels down the side are icons in a bar of 40. `labels` and `variant="dock"` still draw and warn. `size` is gone and warns.
- Transport's play and pause are the larger `preview` and `preview-pause` icons.
- Transport takes `onStep`, `atStart` and `atEnd`: a button on each side of its field.
- Every button in the dock and the transport, and ScreenLanding's own, is kol-component's `ToolSplit` (5.4), with a chevron only when it has a group. The chevron has a fill on hover and is grey while open.
- `ToolRailSlot` is still exported for one release and warns; use `ToolSplit` from kol-component.
- BREAKING: ToolRail is the dock, and the round floating column is gone with `surface`, `more` and `search` (plan-2026-12-19-button-seven-looks 7.6). `orientation` is `horizontal` (the default, it was `vertical`) or `vertical`, and `size` is `md` or `xs`, 48 or 32 thick. `variant="dock"` is accepted and does nothing.
- ToolRail opens a group's menu itself when `onVariants` is not given, and then the bar keeps showing the tool last picked. Down the side a tool with others has a small triangle: hold it for 0.4 seconds, or press the right arrow key.
- ToolRail `labels`: tools as words with their icon, 24 high in a bar of 40, with `onClose` for an X at the end (7.7). Give the first bar no `value` while this one is open, so only one tool is lit.
- New `Transport`: play that turns into pause, auto-keyframe, and the time as a field with its unit, length and loop behind a sliders button (7.8). `before`, `after` and `end` take an app's own tools.
- `AppFloatNav variant="toolbar"` draws `Transport` for one release and warns. Rewind and Stop still show while `onRewind` and `onStop` are given. Pause is no button of its own any more.
- DeckScreenChrome's Select has the `pointer-node` icon.
- The Preview button in `RightRail` and ScreenLanding's Open have the `preview` icon.
- Needs the kol-component and kol-theme released with it.

## 0.176.0: 2026-12-19

- Its buttons ask for Button's new names: nav is ghost, so a button with words is a little fainter at rest. Export in `RightRail` takes the size's space at the sides, 4 more each.
- CatalogLibrary's groups, DeckScreenChrome's grid view, AppFloatNav's tabs and ToolRail's tools are Toggles; its buttons that open something use `aria-expanded`. WindowSignIn's line at the foot ends in a text Button, grey and not teal.
- Needs kol-component >=0.459.0 and kol-theme >=0.300.0.

## 0.175.0: 2026-12-19

- BrowseControls' grid or list switch draws as joined icons (ToggleGroup `icons`) in place of the filled two-cell group (BrowseViewSwitchLook, kol-fxr). Peer `@kolkrabbi/kol-component` >=0.458.0.

## 0.174.0: 2026-12-19

- Peers: `@kolkrabbi/kol-component` >=0.457.0, `@kolkrabbi/kol-theme` >=0.298.0.
- MenuBar: `variant="capsule"` is deprecated (warns once in dev) and draws the bar; its menus carry `kol-menubar-menu`.
- `CatalogPage browser` on a phone (BrowserMenuOnPhone, kol-website): under 768 the page comes first and the `sidebar` is a left Rail opened by `BrowserTopBar`'s new Menu button; a tap on a row closes it, scrolls the page to its top and focuses it; Escape and a tap outside close it. `home` keeps the sidebar in the column above the page. 768 and wider unchanged.
- kol-fxr's phone set: `PhoneRail`, `PhoneTopBar`, `PhoneButton`, `PhoneCatalog` and `PhoneHoldButton`, a phone's editing screen with one rail over the picture at three rests. `MobileScreen`'s top is `max(8px, env(safe-area-inset-top))`, was a fixed 47 (MobileScreenSafeArea).

## 0.173.0: 2026-12-17

- `applyStyle`/`useStyle`: the word `default` is stamped as `data-theme-variant="classic"` (no attribute now draws kolbox). The Style choice reads Classic and Kolbox.
- `SettingsAccount invites={false}` draws the profile rows alone.
- `MenuBar`: ArrowLeft and ArrowRight walk the bar while a menu is open; its buttons keep their fill when hovered and open.
- Its controls pass the new size names, the same heights as before. Needs kol-component 0.456.0 and kol-theme 0.297.0.
- `DocsSite` titles read `--kol-font-family-sans-set`.
- `MenuBar`'s lists are the KOL menu, with the theme's list and rows; `width` is the least width, with no default.
- The search fields of `CatalogLibrary`, `DocsSite` and `PhoneScreens` are the one `SearchInput`.
- Prop comments for `ToolRail`, `ZoomReadout`, `SelectionMeasure` and `Timecode`.
- `ZoomReadout`'s buttons are drawn on kol-component's `ButtonBase`.

## 0.172.0: 2026-12-16

- **BREAKING:** `RailFloat` is no longer re-exported (kol-component retired it, plan-2026-12-16-minimized-ui 3.1); `RailHeader` stays. Needs kol-component unreleased.
- `RailPillRight` holds the right rail whole (plan-2026-12-16-minimized-ui 2.2): its `children`, the screen's `EditorRightRail` under its `RailTop`, draw as one floating card at radius 12, as tall as their content and no taller than the canvas less 12 top and foot, the body scrolling; its top 12 inside the top ruler (`--kol-canvas-ruler`, set by kol-component's `EditorShell docked rulers`). Given `account`, `zoom` or `onPreview` it draws the old small pill with the children under it, so kol-fxr draws as before until it moves. Needs kol-component unreleased.
- `AppLanding`: the header and the hero fill the first screen, the hero centred in what the header leaves (`min-h-[calc(100dvh-4rem)]` under the 64 header); the screens and the footer follow on scroll. The 1200 width stays. The hero picture is capped to the height the screen leaves (32dvh on a phone), so the header and hero fit one screen at 1440×900 and 390×844.

## 0.170.0: 2026-12-15

- **`BrowseControls` and `BrowseBar`**: one set of browse controls (plan-2026-12-15-browse-alignment 1.1). `BrowseControls` draws a filled Dropdown per filter, the sort Dropdown with its Sort by and Order groups, and the grid or list switch on its track, from data only: `filters` `[{ id, label, value, options, onChange }]`, `sort` `{ value, options, onChange, dir, orders, onDir }`, `view`, `onView`. No size, tone or variant: the look is KOL's. `BrowseBar` is the 24 row over a listing, a `lead` or a `count` at the left and the controls at the right.
- `CatalogHome` takes `controls`, the head's right as data (a `BrowseBar` in the list row, `BrowseControls` in the title row); `filters` stays until kol-fxr moves. `CatalogSearch`'s filters, sort and switch and `CatalogLibrary`'s switch come from the same part, so the Dropdowns are filled everywhere and the switch is the track (1.2).
- **`BrowserTopBar`**: the 49 high bar over a browser page, from kol-fxr's (`crumbs`, `lead`, `nav`, `actions`, the breadcrumb `size="lg"`) (1.4).
- **`useThemeAction()`**: the light and dark toggle as `{ icon, label, onClick }` from kol-framework's `useTheme`, for `HomeRail headAction` (2.1).
- **`AppLanding` is the signed-out landing** (plan-2026-12-15-browse-alignment W5, ticket SignedOutLanding): the hero is a `SectionSplit` with one large `picture` (new prop) beside the words, under them on a phone; it draws one action, the one marked `primary`, as `Button variant="accent"` on a desk as on a phone, and never one that repeats `headerAction`'s label, so Sign in shows once. The `stills` sit in a `Carousel`, one screen large with the next showing, arrows and drag. The page scrolls; it was locked to one screen. `DemoBar` is unchanged.
- `HubSettingsRail frame="window"`: the Account tab drops its `px-4` as Settings does, so its sections reach the window's edges and line up with Settings (ticket SettingsAccountTabInset). Shortcuts, About and Docs keep it.

## 0.169.0: 2026-12-15

- **One sign-in** (SignInProtocol, kol-website; the protocol is `docs/documentation/04-compositions/31-sign-in.md`). `SignInPage`: a locked app's full-screen sign-in on `AccountForm`, in the app's theme; it reads `?next=`, signs in through the account connection, shows errors in the form and returns only to `next` when `safeNext` allows it. `safeNext(next, allow, fallback)`: a same-origin path, or a URL on this origin or one in `allow`, else the fallback. `useSession(connection)`: `session`, `signIn`, `signOut` (awaits the server; on failure sets `error` and answers false, no reload), `lapse()` (through the app's sign-in and back) and `refresh`. The connection is `{ session(), signIn(values), signOut(), signInUrl(next) }`, which kol-media-client 0.8.0 matches.

## 0.168.0: 2026-12-15

- **`CatalogSearch`**: the results of a search, for every app (plan-2026-12-15-one-search). Tabs with counts, filters that fold when they do not fit, the order, grid or list, a place searched alone, and the empty, loading and failed states. kol-component's `useSearch` fills it. Needs kol-component 0.450.0 and kol-theme 0.288.0.

## 0.167.0: 2026-12-14

- **BREAKING:** the mono switch is gone (ticket MonoToggleNotWanted): the settings window's Mono row, the saved `kol-mono` word, and `useMono`, `applyMono`, `readMono`, `resetMono`, `MONO_KEY` and `MONO_OPTIONS` with their exports. `useStyle` no longer stamps a mono. Needs kol-theme 0.287.0.

## 0.166.0: 2026-12-14

- Mono, beside Style in the settings window's Display section: JetBrains or TG Rot Mono, saved as `kol-mono` and stamped as `data-mono` on <html> (`useMono`, `applyMono`, `readMono`, `resetMono`, `MONO_KEY`, `MONO_OPTIONS`; `mono.js`). `useStyle` stamps the saved mono on mount, so every app that keeps a Style keeps its mono; Reset clears it; `display.mono: false` leaves the row out. Needs kol-theme 0.285.0 (plan-2026-12-14-tg-rot-mono 3.1).

## 0.165.1: 2026-12-13

- WalkthroughPanel, StudioDetail, HubHome, AppLanding and DeckScreenChrome name `tone="primary"` where they wrote its alias `grey`; the same paint (plan-2026-12-13-checks-that-see W3). Needs kol-component 0.446.0 for the field Dropdown in DeckScreenChrome to stay filled.

## 0.165.0: 2026-12-13

- `AppFloatNav variant="toolbar"` shows a string `time` as given (a number still reads `0.00 s`), and draws the loop and its length only with `onLoop`; every caller today passes it (plan-2026-12-13-chess-ui-match 8.3).

## 0.164.1: 2026-12-13

- MenuBar's list reads `--kol-menu-shadow` instead of a typed shadow (plan-2026-12-13-shadows-and-effects W2).

## 0.164.0: 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged. Figma is no longer named as the source of a look in the docstrings (W4).

## 0.163.0: 2026-12-13

- **BREAKING: `variant="kolbox"` and `variant="folio"` are no longer read** (kol-fxr plan 99 W2, ticket NoVariantKolbox): MenuBar `variant="rail"`, ToolRail `"dock"`, AppFloatNav `"toolbar"` or `"phone"`, DocumentCapsule `breadcrumb`, CatalogPage and CatalogGrid `browser`.
- DocumentCapsule no longer takes `variant` at all; it was read by nothing.

## 0.162.0: 2026-12-13

- **On the system** (plan-2026-12-13-tracker-to-green W1): StudioDetail's and ScreenLanding's scrims mix `--kol-color-ab-black`, not typed black. The right rail's pill wears `kol-overlay-surface` in place of the retired `kol-kolbox-surface` (same rule).

## 0.161.0: 2026-12-13

- **DocumentCapsule off float** (plan-2026-12-13-component-families 6.7): its default look is a bar on the secondary surface with the line at radius 4, no shadow, its name and status in `kol-mono-*` type that follows the Style; the ▾ menu card is the same surface. The ←, the menu and the status are kept. `surface` is accepted and does nothing. The `breadcrumb` look is unchanged.

## 0.160.0: 2026-12-13

- **PeriodNav, FooterStrip, TopControlsBar and RailFlyout on KOL's tokens** (plan-2026-12-13-component-families 6.1): bars on the secondary surface with the line, radius 4, no float surface; `surface` is still accepted and does nothing on these.
- `variant="kolbox"` calls inside kol-shell say their job (plan-2026-12-13-no-variant-names-a-style 1.2); needs kol-component 0.440.0.

## 0.159.0: 2026-12-13

- **WindowSignIn draws a password field as `PasswordInput`** (plan-2026-12-13-component-families 5.2): the reveal is there; same field props and look.
- Settings parts use `ControlSection` (needs kol-component 0.439.0).

## 0.158.0: 2026-12-13

- **BREAKING: 9 unused parts removed** (plan-2026-12-13-component-families W4): AccountFooter, CanvasHint, DataStatus, GlobalActions, ProgressDock, PropertyRail, RailDisplayControls, ReaderBar, StatusStrip. `WorkspaceStrips.jsx` keeps FooterStrip and PeriodNav, `CanvasReadouts.jsx` keeps ZoomReadout, SceneBreadcrumb and SelectionMeasure. Nothing in the estate imported the nine.

## 0.157.0: 2026-12-12

- **Look:** AppLanding's action, RightRail's Export and the sign-in window's OK: the one action of its surface asks for the colour with `tone="accent"`, as `tone="primary"` is the grey fill again (kol-theme 0.277.0, plan-2026-12-13-tones-mean-one-thing W2.1).
- **Corners 4, was 5** in DeckScreenChrome's new-slide row (2026-12-13, every control corner is 4).
- **Mono follows the Style (look, Kolbox only).** Every place that wrote JetBrains Mono itself (Tailwind `font-mono`, `font-family: var(--kol-font-family-mono)`) reads `var(--kol-type-text-font, var(--kol-font-family-mono))`: mono on Default as before, Kolbox's sans on Kolbox (needs kol-theme 0.277.0). AsciiCursor and Folio's Writer keep mono, their layout is fixed-width.

## 0.156.0: 2026-12-12

- **BREAKING (an export leaves):** the `FloatModule` re-export is dropped with kol-component 0.436.0; use `RailFloat`.

## 0.150.0: 2026-12-09

- **`ReaderPage` takes what kol-fxr's docs page has** (plan-2026-12-08-ds-owns-the-ui 3.3). `bare`: no reading column, `children` drawn as they are with the rails kept (a docs home of cards). `crumbs`: a node over the title, drawn as given (a breadcrumb `nav`). `aside` is now also in the opened On this page bar under 1024, under the headings, so a Copy page key is not lost when the right rail folds.

## 0.149.0: 2026-12-09

- **The docs left rail opens over the page under 1024** (plan-2026-12-08-ds-owns-the-ui 3.3). `ReaderPage` takes `leftOpen` and `onLeftClose`: under 1024 the rail is hidden while false and lies over a scrim while true; a scrim click or Escape calls `onLeftClose`. Left out, the rail stays docked at every width.
- **`DocsRail`:** `filterRef` (the host's ref on the filter field), a page with `isIndex` reads "Overview", and the open page's row scrolls into view.

## 0.148.0: 2026-12-09

- The phone tab bar carries `.kol-phone-tabs`, which the theme reads to set `--kol-phone-nav-clear`.

## 0.147.0: 2026-12-09

- plan-2026-12-08-ds-owns-the-ui 3.2: the parts kol-fxr drew itself, lifted here; fxr's engines arrive as props (`engine`, callbacks, slots). None run in a browser here; kol-fxr measures them on its swap. The prop contract per part: `_local/tmp/193-fxr-48-contracts/contracts.md`.
- New: `DeckScreenChrome` (+ `DECK_TOOLS`, `DECK_SWITCHER_TOOLS`), `MobileScreen`, `MobileNavBar`, `MobileSettingsRow`, `AppCarousel`, `ScreenLanding`, and the phone screens `HomePhone`, `ScreenActivity`, `ScreenMirror`, `ScreenSearch`, `ScreenSettings`, `ScreenLogIn`, `ScreenFile`.
- `AppFloatNav variant="phone"` takes `labels` (fxr's tab bar: a label under each glyph) and its `items` are data: up to five sit in the bar; with more, four sit in the bar and More lists the rest, so no place is dropped. The plain `phone` variant routes by `path` too (a row with only a `path` did nothing).

## 0.146.0: 2026-12-09

- **BREAKING (look): `CatalogGrid browser`'s tracks are no narrower than 250** (was 240): four cards a row at 1680, as Figma's file browser (CatalogGridBrowserTracks, kol-fxr's plan 94 1.2).

## 0.145.0: 2026-12-09

- `ToolRail variant="dock"`: the tools group wraps centred under 768, as the dock and its end do (Monitor's dock ran 400 wide in a 374 dock at 390). ToolRailDockPhoneWrap, kol-fxr.
- `AppFloatNav variant="toolbar"` takes `rewindLabel` (default "Rewind"): the Rewind slot's tooltip and name. AppFloatNavRewindLabel, kol-fxr.

## 0.144.0: 2026-12-09

- HubSettingsRail takes `onOpen`: given, the part binds ⌘, (Ctrl+, off a Mac) itself, opening and closing, in a text field too. An app passes it in place of its own key (plan-2026-12-08-ds-owns-the-ui 6.1). AppHub's rail keeps its bare `,`.
- New: `ReaderPage`, a docs page from parts (plan-2026-12-08-ds-owns-the-ui 3.1): a left rail slot, a reading column in a text style (`variant`, default `docs`) with eyebrow, title, lede and prev and next, and a right rail with On this page (`toc`) and `aside`. Under `lg` the right rail is a bar above the text.
- New: `DocsRail`, a docs page's left rail: a filter (`/` focuses it), sections, groups with a count and a chevron, pages. `--kol-docs-rail-w` wide.
- New: `DocsCards`, a grid of link cards (icon, title with an arrow, one line) for a docs front page.

- HubSettingsRail takes `frame="window"`: kol-fxr's settings window, lifted (plan-2026-12-08-ds-owns-the-ui 2.1). A centred `ModalDialog`, the tabs a full-width track, one height for every tab (`--kol-settings-window-h`, 656), the reset key in the foot and a `foot` slot before it. The rail stays the default.
- The window's own Display section: Mode (Dark, Light, System) and Style (Default or Kolbox), `display={{ style: false }}` to leave Style out, `{ mode, onMode, modes }` and `{ style, onStyle }` for an app that keeps them (2.2).
- New: `useStyle(fallback)`, with `applyStyle`, `readStyle`, `resetStyle`, `STYLE_KEY` and `STYLE_OPTIONS`. The window's Reset returns Style to the app's default. The app's skin as one saved word on `data-theme-variant`; the app names its default, the window follows.
- MenuBar's and ToolRail's rows go through `MenuList` (plan-2026-12-06-media-kolbox 8.2); nothing drawn changes. Needs the kol-component release with MenuList's `iconLeft` and `tone`.
- HubSettingsRail's Shortcuts tab draws each key as a `Kbd` (SettingsSections `type: 'key'`, plan-2026-12-06-media-kolbox 6.1). Needs the kol-component that ships with it.

## 0.143.0: 2026-12-06

**BREAKING: three aliases dropped, and a re-export** (the retirement ledger, R3: past 30 days, nobody in the estate imports them).

- `PhoneNav`: use `AppFloatNav`, same props; `variant="nav"` is `variant="mobile"`.
- `PHONE_NAV_VARIANTS`: use `APP_FLOAT_NAV_VARIANTS`; `nav` is `mobile`.
- `TransportPill`: use `AppFloatNav variant="transport"`, same props.
- `Logomark` (kol-component's, re-exported here): use `VectorLoader`, which kol-shell still re-exports. kol-component 0.412.0 dropped the name.

## 0.142.0: 2026-12-05

Needs kol-component ≥ 0.409.0 (peer floor raised: TabsRow's and MenuFloatRows' `iconComponent`).

- **`iconComponent` on `AppFloatNav`, `RailFlyout` and `RailTrigger`** (AppHub's seam and contract: an `ElementType` given `{ name, size, className }`, default kol-icons `IconLoader`): AppFloatNav's items, actions and sheet rows in every variant (the pill, the dock, `transport`, `phone`), RailFlyout's section glyph and rows, RailTrigger's card rows. AppHub had it and its phone nav did not; now `AppShell` hands its `iconComponent` to the phone nav and the rail trigger too. Not passed, nothing changes.

## 0.141.0: 2026-12-05

Needs kol-theme ≥ 0.252.0 (peer floor raised: the `--kol-app-*` tokens live there).

- **The float style's names are `app`:** AppFloatNav, ToolRail, PropertyRail, MenuBar, RailFlyout, RailTrigger, DocumentCapsule, ReaderBar, Timecode, TopControlsBar, GlobalActions, CanvasReadouts, RailDisplayControls, WorkspaceStrips and FloatActionMenu wear `kol-app-*` and read `--kol-app-*` and `--kol-font-family-sans` where they wore `kol-float-*`. Names only: nothing renders differently, and the components keep their names.

## 0.140.0: 2026-12-03

Needs kol-component ≥ 0.401.0 (peer floor raised).

- **`ToolRailSlot` lives in kol-component** (the Breadcrumb ruling, lobby ToolRailSlotToComponent); ToolRail and AppFloatNav import it from there and kol-shell re-exports it, so `import { ToolRailSlot } from '@kolkrabbi/kol-shell'` still works.

## 0.139.0: 2026-12-03

Needs kol-component ≥ 0.399.0 (peer floor raised).

- **`Breadcrumb` lives in kol-component** (user ruling 2026-12-03); kol-shell re-exports it, so `import { Breadcrumb } from '@kolkrabbi/kol-shell'` still works and draws the same.

## 0.138.0: 2026-12-03

Needs kol-theme ≥ 0.241.0 (peer floor raised: the crumbs' type now lives in kol-theme).

- **Breadcrumb's look is the theme's** (lobby BreadcrumbPart, kol-fxr): the type, gap and inks read `--kol-breadcrumb-*` (`.kol-breadcrumb`), unset as before; kolbox draws fxr's media picker path (the UI text, 4 apart, crumbs oq-64, the page and hover the ink). Crumbs truncate, the page holds; the accent's 1px focus line; `aria-label` overrides the nav's name.

## 0.137.0: 2026-11-29

Needs kol-theme ≥ 0.240.0 (peer floor raised). The theme words leave the names (plan-2026-11-29-one-set-fold W6). Names only: nothing renders differently.

- **Classes on the markup:** ToolRail and AppFloatNav `kol-kolbox-icon` → `kol-icon-hairline`; ToolRail's dock `kol-kolbox-surface` → `kol-overlay-surface`; DocumentCapsule `kol-kolbox-chevron` → `kol-chevron`. The old classes still answer in kol-theme until 2026-12-29.

## 0.136.0: 2026-11-29

Needs kol-theme ≥ 0.238.0 (peer floor raised). One component set (plan-2026-11-29-one-set-fold W4 run 2).

- **AppFloatNav `variant="toolbar"`**: kolbox's transport on ToolRail's dock under a plain name; **`variant="phone"`**: kolbox's phone nav (four slots in a pill, More the whole nav), its fills `--kol-rail-field` and `-strong` from the theme. `kolbox` with `transport` draws `toolbar`, `kolbox` alone `phone`.
- **DocumentCapsule `breadcrumb`**: the top rail's document title (the slash, the name and its chevron) under a plain name.
- **CatalogPage `browser`** and **CatalogGrid `browser`**: the file browser frame and its grid under a plain name.
- **Aliases** (retirement ledger): `variant="kolbox"` and `"folio"` stay accepted on all four and draw the plain builds above; every kolbox host draws as before, and the default theme measures as before.
- **BREAKING (look, folio):** Folio's own transport is gone: `AppFloatNav variant="folio"` draws `toolbar`, which reads `time` and `playing`, not `timecode`. `variant="folio"` on DocumentCapsule, CatalogPage and CatalogGrid now draws the plain build too (it drew the default before; there are no such callers in this repo). Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w4b.jsx`.

## 0.135.0: 2026-11-29

Needs kol-theme ≥ 0.237.0 (peer floor raised).

- **ToolRail `variant="dock"`** (plan-2026-11-29-one-set-fold W4 run 1): kolbox's tool dock under a plain name; a tool with `more` is `ButtonSplit iconOnly onMenu`; its rules and slot fills read `--kol-rail-line` and `--kol-rail-field`, set by the theme. **ToolRailSlot** is one look (`.kol-tool-slot`). The float default is unchanged. `variant="kolbox"` and `"folio"` are accepted and draw `dock` (retirement ledger).
- **BREAKING (look, folio):** Folio's own toolbar row is gone; `variant="folio"` draws the dock. apps/folio draws its row itself. Copy in `_tmp/2026-11-29-one-set-fold/ToolRail.pre-w4a.jsx`.

## 0.134.0: 2026-11-29

Needs kol-component ≥ 0.389.0 and kol-theme ≥ 0.235.0 (peer floors raised).

- **MenuBar `variant="rail"`** (plan-2026-11-29-one-set-fold W3 run 2): kolbox's bar under a plain name, the top rail's 56 with `menus` and `children`, its lists the one `Menu`, its look the theme's `--kol-menubar-*`. `variant="kolbox"` and `"folio"` are accepted and draw `rail` (retirement ledger).
- **BREAKING (look, folio):** Folio's own bar (48 between two rules, inline lists) is gone; `variant="folio"` draws `rail` in the theme's look. Copy in `_tmp/2026-11-29-one-set-fold/MenuBar.pre-w3b.jsx`.

## 0.133.0: 2026-11-29

Needs kol-component ≥ 0.384.0 and kol-theme ≥ 0.230.0 (peer floors raised).

- **`AppFloatNav`'s folio transport** (play, stop, loop) passes `keepFocus` to its Buttons: Button's `variant="folio"` is accepted and does nothing since kol-component 0.384.0 (plan-2026-11-29-one-set-fold 1.4), and the transport keeps the press off the focus as before. Its look is the theme's.

## 0.132.0: 2026-11-27

- **BREAKING: float is out** (ARCHITECTURE §8, 2026-11-27, no aliases). `FloatLayout` is gone, and the `FloatModuleHeader` re-export with it. The float chrome parts drop the `variant="float"` they passed to their controls and render on the default controls; `FloatActionMenu` loses its float look (`variant`, `surface`, `title`). `PropertyRail`, `AppFloatNav`, `FloatActionMenu` and `HubHome` stay.

## 0.131.0: 2026-11-13

Needs kol-component ≥0.378.0 (plan-2026-11-12-one-header W10.1, W11):

- **`PropertyRail` `windows`**: `[{ id, title, kind, sections, children, footer, defaultCollapsedV, … }]`: the Rail as a stack of separate RailFloat windows, 24 apart, each its own Header with collapse-v collapsing alone; the stack scrolls only when they outgrow it. Unset, one Rail as before. **`kind`**: the title's quiet second text.
- **PropertyRail sections**: a collapsible section is LabeledControlSection's own `collapsible` (the 12 chevron at the head's RIGHT end, was left); no section pads itself (the compact `pt-4` / `pt-3` / `pt-1` gone), the body's gap spaces them.
- **`AppFloatNav variant="transport"` collapse-h**: `collapsibleH`, `collapsedH`, `defaultCollapsedH` (true), `onCollapseH`; `foldable`, `folded`, `onFoldChange` their deprecated aliases. The inline capsule collapses to its last item (the play/pause) + the timecode + any lit item (Loop on); one 12 chevron (oq-64) directly left of the play/pause, ‹ collapsed, › expanded; the extras open to its left, so the play/pause and the right edge never move. Remembers the choice (`kol-float-transport:collapsed-h`). The phone pill keeps its edge fold.

## 0.130.0: 2026-11-12

Needs kol-component ≥0.377.0:

- **`MenuFloat`, `MenuFloatRows`** live in kol-component now (ButtonSplit's float menu is the same one); kol-shell re-exports both, same names. AppFloatNav, FloatActionMenu, DocumentCapsule, RailTrigger and TopControlsBar import them from there.

## 0.129.0: 2026-11-12

Needs kol-component ≥0.376.0 (plan-2026-11-12-one-header W1.1, W2.1):

- **PropertyRail**: expand and collapse-h are the `Header`'s (`onCollapseH`; `onCollapse` still accepted, deprecated); collapse-v is `collapsibleV`, `collapsedV`, `defaultCollapsedV`, `onCollapseV` (`foldable`, `folded`, `defaultFolded`, `onFold` deprecated aliases).
- **MenuFloat**'s card header is `Header variant="property"` (was `RailHeader variant="float"`, the same row).

## 0.128.0: 2026-11-12

- **`MenuFloat title`**: the card opens on `RailHeader variant="float"`, the header every float Rail wears (`titleActions` its actions slot). Each opener passes the label of the button that opened it: AppFloatNav (the tab, More), DocumentCapsule (the name), FloatActionMenu (`title`, default Actions; float variant), RailTrigger (the app title, its × in `titleActions`, the hand-rolled head row is gone), TopControlsBar Panels (the label).

## 0.127.0: 2026-11-12

Family-prefix renames: needs kol-component ≥0.373.0:

- Re-exports **`RailFloat`** and **`RailHeader`** (kol-component's renames of FloatModule / FloatModuleHeader; the old names still re-exported). PropertyRail draws on RailFloat.
- The float menu joins the Menu family: `MoreSheet.jsx` → `MenuFloat.jsx`, `FloatMenu` → **`MenuFloat`**, `MoreRows` → **`MenuFloatRows`** (internal to kol-shell, not exported, so no aliases). It stays its own component, not `MenuMore variant="float"`: MenuMore owns its ⋮ trigger and Menu's flyouts, MenuFloat is a trigger-less card wrapper whose levels replace or hang beside rows, merging changes behaviour.

## 0.126.0: 2026-11-12

plan-2026-11-12-float-rails-figma W11.1: needs kol-theme ≥0.222.0:
- **RailFlyout's current row shows its dot, no fill** (it was lit fg-16); hover is the only fill. Rows stay 2px apart.


## 0.125.0: 2026-11-12

plan-2026-11-12-float-rails-figma W8.1 and W10.1: needs kol-component ≥0.367.0:
- **PropertyRail's selected line is kol-component's `LayerRow variant="head"`**, the same look.
- **Every PropertyRail section is a float `LabeledControlSection`**, collapsible ones included (the chevron is in its head), and a `subhead` with the rows under it is one of its own; the generator Rails' group heads draw it. Same look.
- The fold chevron is the 12 chevron token (FloatModuleHeader); the footer renders only when given. `FloatModuleHeader` is re-exported beside `FloatModule`.
- Rows read `LabeledControl horizontal` (was `inline`).

## 0.124.0: 2026-11-12

plan-2026-11-12-float-rails-figma 2.1: needs kol-theme ≥0.221.0, kol-component ≥0.366.0:
- **The float Rails are 264 and 360**: PropertyRail is 264 (`wide` 360) and FloatLayout's nav footprint and inspector slot 264, all from kol-theme's tokens (were 272, 352, 280). No API change.

## 0.123.0: 2026-11-12

plan-2026-11-12-float-system W4.1: needs kol-component ≥0.365.0:
- **`PropertyRail` draws on kol-component's `FloatModule`**: same props; the header's actions now sit before the fold (was fold first), and the body scrolls under a fixed header when the Rail is height-capped. Re-exports `FloatModule`.

## 0.122.0: 2026-11-12

plan-2026-11-12-float-system W3:
- `ZoomReadout`'s chevron and `MenuBar variant="capsule"`'s trigger chevrons read `--kol-float-chev-sm` (12; were 16 and 10).

## 0.121.0: 2026-11-12

plan-2026-11-12-float-system W2: needs kol-component ≥0.363.0, kol-theme ≥0.219.0:
- **`PropertyRail` is a float-spec module**: `wide` takes `--kol-float-module-w-wide` (352), the default is `--kol-float-module-w` (272); `width` still overrides (a phone's `100%`). Regular rows sit `--kol-float-module-gap` apart; a collapsible section's chevron reads `--kol-float-chev-sm`.
- **Changed: every labelled row is `LabeledControl variant="float"`**: `labeled` (inline, the label column token, was a 110 literal), `select` (stacked), `slider` (the label and its formatted value over a bare Slider float), `switch` (inline, the switch at the end; its label is now the float hint role, was the panel role).

## 0.120.0: 2026-11-12

- **`PropertyRail` states: open and folded** (`foldable`, `folded` / `defaultFolded`, `onFold`). The fold ⌃ in the header folds the Rail to its header pill; every float panel is a module. A `children` body slot after the sections takes a panel that is not rows (ReadingContents `bare`, Labs' params). Peer `@kolkrabbi/kol-component` >=0.362.0.

## 0.119.1: 2026-11-12

- `PropertyRail`'s collapse button draws `panel-right` (the right-hand twin of RailDisplayControls' `panel-left`). It borrowed `skip-end`, which kol-icons 0.69.0 redrew as the transport's triangle-and-bar.

## 0.119.0: 2026-11-12

- **`AppFloatNav variant="transport"`: a lit slot draws its glyph's `-solid` cut** when kol-icons ships one (outline at rest, solid when lit); `loop` and `repeat` have none, so the slot's fill shows their state. Peer `@kolkrabbi/kol-icons` >=0.69.0.

## 0.118.0: 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.117.0: 2026-11-08

needs kol-icons ≥0.61.1:
- **Changed: `StudioDetail`'s back link draws its chevron as an `Icon` (`chevron-left`, at the text's size)**, not the `‹` character. Still a text link; no API change.

## 0.116.0: 2026-11-07

plan-2026-11-07-menu-system W4.1: needs kol-component ≥0.349.0:
- **Changed: MoreRows' account row (an action with `avatar`) renders kol-component's `ModalHeader`**: same row, same press; no API change.

## 0.115.0: 2026-11-06

plan-2026-11-06-buttons-page 2.3: needs kol-theme ≥0.215.0:
- **Changed: DocumentCapsule's name ▾ is a `MenuTrigger variant="float"`** (was a hand-rolled `<button>`): clear at rest on the capsule, lit while its menu is open, 8 in at the side.

## 0.114.0: 2026-11-06

plan-2026-11-06-buttons-page 1.4:
- **New: `DocumentCapsule statusIcon`**: an icon before the status (`check` for a saved document). The "✓" in `status="✓ Saved"` was a text character; pass `status="Saved" statusIcon="check"`.

## 0.112.0: 2026-11-05

plan-2026-11-05-float-editor W7.6:
- **New: PropertyRail carries a tool Rail**: `onExpand` (the ↗ to the tool's expanded form, beside the ⇥), `collapsible` sections (`open`, `onToggle`: a chevron, the title in `kol-float-panel`, `meta` at the end), `labeled` rows (the label in a 110 column, the control right) and `subhead` rows (a group's caps head), a `footer`, and `density="compact"` (8 between rows, 24 before a section, 20 before a subhead). Everything else as before; the design editor's generator Rails are the first.

## 0.111.0: 2026-11-05

plan-2026-11-05-float-editor W2b:
- **New: `MenuBar variant="capsule"`**: his phone menu capsule (frame 06, 19:9544): the menus on a float sheet (the secondary surface, the window round, 20 in), each trigger the float label role in caps at fg-48 with a 10 chevron, lit fg-96 while open. The same menus, lists and keys as the bar; `bar` (default) unchanged.

## 0.110.0: 2026-11-05

plan-2026-11-05-float-editor W2:
- **Fixed: `MenuBar` labels sat high in their pill**: the trigger's line box is the pill now (leading 26, was 13: a 13 line box centred in 26 started on a half pixel). The label's cap centre on the pill's centre, measured in Chromium and Firefox (0 at 2×; ±0.5 at 1×, the 9px cap's own rounding); his frame 20:13601 draws the caps on the same rows.
- **New: `ToolRail orientation="horizontal"`**: the slots in a row, each named above (the phone's tool row, his frame 06). Default `vertical`, as before.
- **Fixed: `DocumentCapsule`'s ▾ never opened its `menuItems`**: an `onClick={undefined}` after the popover's props wiped its press.
- `MoreSheet`'s level context is made once on a global key (the relative-imports gate).

## 0.108.0: 2026-11-04

FloatActionStatesAndMotion (kol-website): needs kol-component ≥0.341.0, kol-theme ≥0.212.0:
- **FloatActionMenu's state ladder**: rest the solid inverted circle (with `variant="float"`, the float shadow), hover the same fill at `--kol-float-hover-opacity`, pressed `--kol-float-press-scale`, open the × on the same fill. It greyed on hover until now.
- **FloatActionMenu `iconMotion`**: `'rotate'` (default) turns the + 45° into the × and back; `'swap'` exchanges the icon as before.
- **`motion` on FloatActionMenu, RailTrigger, RailFlyout, TopControlsBar and FloatLayout**: `true` (default) the `--kol-float-*` tokens, `false` none, `{ duration, ease }` per app. FloatLayout hands it to every piece: the rail's expand ↔ collapse and hide ↔ show (the width opens from and closes to 0), RailFlyout and RailTrigger's card in and out, the search modal, the + and its card.

## 0.107.0: 2026-11-04

FloatActionMenuExport (kol-website):
- **`FloatActionMenu`**: HubHome's private `HomeMenu`, exported as is: the inverted round `more` / `plus` (× while open), its sheet to the LEFT, top edges level, 12 off; `variant="float"` + `surface` dress the sheet. HubHome draws it as before.
- **TopControlsBar `menu`**: `[{ label, icon?, onPress }]`, FloatActionMenu (`plus`, the float sheet on the bar's `surface`) at the very end. FloatLayout's `bar.menu` puts it in the top-right corner.

## 0.106.0: 2026-11-04

FloatSearchAndPanels (kol-website):
- **FloatLayout `panels`**: `false` drops Panels ⌄ from the bar; the way back is RailTrigger's Show navigation row and `⇧\`. Default `true`, as before.
- **FloatLayout `search`**: CommandOverlay's props; the frame draws the search modal on its own `surface`. The app keeps the data (`results`).
- Peer kol-component ≥0.340.0.

## 0.105.1: 2026-11-04

- **AppShell: `⇧\` shows the app rail as it was**: open or collapsed, the state it had when it hid (FloatLayout's `lastShown`, now on the app rail too). It came back at its 48 rest. Peer kol-component ≥0.339.1.

## 0.105.0: 2026-11-04

Two kol-website tickets on the float frame and the rail keys (RailShortcutsAllFrames, FloatRailOverlayShadowRestore):
- **`railKeys` on AppShell and FloatLayout**: `\` expands ↔ collapses the rail, `⇧\` hides ↔ shows it (FloatLayout back to `lastShown`); on by default, `false` off, `{ collapse, hide }` rebinds (kol-component's `useRailKeys`). A controlled `rail` + `onRailChange` still wins.
- **`railToggleKey` is an alias** for `railKeys.hide`: `'\\'` keeps `\` hiding as before. The Hub stops passing it, so every Hub app gets the rule, and lists both keys in its keymap (sheet, ⌘K, Settings) as **Rail**.
- **FloatLayout `railMode`**: `push` (default, as before) or `overlay`: the rail floats over the content at the 24 inset, the content keeps its full width, so expand, collapse and hide never move the page; the top bar and Panels ⌄ keep their places, the hidden state's RailTrigger sits over the bar's start.
- **RailTrigger `onRestore`**: the card ends on a **Show navigation** row that brings the rail back as it was; FloatLayout passes its `lastShown` (the Panels ⌄ path). The card no longer draws a blank row for a nav `{ heading }`.
- Peer kol-component ≥0.339.0.

## 0.104.0: 2026-11-04

The exploration frames, 1:1 (plan-2026-11-04-float-figma-review W1.3 and W3.5):
- **GlobalActions: undo and redo are one glyph pair**: redo draws kol-icons `redo`, the mirror of `undo` (it drew `rotate-right`, a circular arrow from another family).
- **SelectionMeasure draws its outline**: a 1px rim on oq-64 round the selected thing, the handles centred on it: with a size cap (the measure, kol-float--style 9:8594) eight 6 handles, corners and edge middles; without (the selected row, 9:14340) four 4 corner handles. It drew four 8 corner handles and no outline.

## 0.103.0: 2026-11-04

The float chrome's missing seams (plan-2026-11-04-float-operational W1 + W4.2):
- **FloatLayout `bottom`**: a bottom Rail under the content AND the inspector, 24 below them at its own height; the content row takes what is left. Below `md` it scrolls with the content, after the inspector. apps/float record float's filter capsule + Task index dock live in it (kol-float--style 9:14340).
- **FloatLayout `eyebrow`**: a line in the 40 under the bar, 25 below it, taking no height (the content still starts 40 down); below `md` in flow under the bar. Record float's WORKSPACE / TASKS, so its canvas starts at y 140.
- **AppFloatNav `variant="transport" inline`**: the desktop capsule (9:8791): at ≥ md a 48 capsule in flow where it is placed, 6 in, float Buttons (ghost, icon-only, 36) 4 apart, the lit slot fg-16, each named by the float Tooltip, the Timecode 12 in after them (378 × 48 with the timecode; the frame's 374). A `sheetFor` slot opens its rows 12 above the slot. Below md the phone pill as before. Unset, unchanged.
- **PropertyRail tabs at the inspector size**: TabsRow float `size="xs"` (26), the `tab` value the lit chip (`aria-selected`); the tablist is named `<title> tabs`.

## 0.102.1: 2026-11-04

- **SelectionMeasure: the size cap is optional**: with neither `width` nor `height` the frame is the four handles alone (the selected brief in kol-float--style 9:14640, apps/float Rails, plan-2026-11-04-float-views W3.4). With either set, unchanged.
- **FloatLayout `defaultExpanded`**: the nav's sections open at mount, handed to `NavRail variant="float"` (the frame's Dashboard open over its six rows, kol-float--style 9:14486).

## 0.102.0: 2026-11-04

- **FloatLayout**: the float workspace frame (plan-2026-11-04-float-views W1.1, kol-float--style 9:15449 and its rule sheet 9:15179), assembled from the float chrome with nothing drawn of its own: `NavRail variant="float"` in three states (`rail` / `defaultRail`: `expanded` 280, `collapsed` 72, `hidden` 0, where RailTrigger and the `breadcrumb` take the corner), RailFlyout beside a 72 slot that holds a section (on hover), RailDisplayControls at the expanded foot, the 64 TopControlsBar (`bar`), the content slot (`children`) and ONE inspector slot (`inspector`, a node or `({ hide }) => node` for PropertyRail's `onCollapse`). Panels ▾ (PanelsRestore) shows in the bar exactly while the nav or the inspector is hidden, and brings it back as it was (the nav at its last width). 24 round the page and between the Rails, 40 under the bar; below `md` the nav is the trigger and the inspector stacks under the content. Peer kol-component ≥0.337.0 (`NavRail float onItemHover`).

## 0.101.1: 2026-11-04

- **The transport's Timecode sits inside the pill** (float-everything W5 row 70): `AppFloatNav variant="transport" timecode` passes it to TabsRow's new `trailing` (kol-component 0.335.0) instead of a capsule 8 off the pill. The slots stay where a pill without it puts them; the pill grows rightward. Peer kol-component ≥0.335.0.

## 0.101.0: 2026-11-04

Float, all of it: W5 Chrome + W9 Navigation (plan-2026-11-04-float-everything; the gap map's rows 63–81 and 129–144, kol-float--style). The editor's and the workspace's chrome on the float tokens, every boxed part on its `surface` (`solid`, `glass-dark`, `glass-light`), composed from kol-component's float controls, nothing forked:
- **ToolRail**: the tool column: a 52 capsule, 40 slots (`--kol-float-row`) 4 apart, the armed tool lit `--kol-fg-16`, each named beside it by the float Tooltip with its key.
- **PropertyRail**: the 272 float inspector (`--kol-float-menu-r`, 16 in, 18 between): header with the collapse ⇥, chip tabs (TabsRow float), the selected object's line, sections with an optional + and rows kol-component draws (`fields` two-up Input float, `select` Dropdown, `slider` Slider float, `switch` ToggleSwitch float, `render`). No section hairlines (no-borders law).
- **AppFloatNav `variant="transport"` `timecode`** `{ current, total }`: the readout in its own capsule 8 off the pill's right end (the `···` idiom), and **Timecode** on its own: `kol-float-timecode`, the total at oq-48.
- **DocumentCapsule** (←, name ▾ its float menu, ✓ Saved, 48 tall), **GlobalActions** (undo, redo, the inverted action, the account slot), **ZoomReadout** (58.3% ▾ ⤢), **SceneBreadcrumb**, **CanvasHint**, **SelectionMeasure** (handles, label, the size cap), **TopControlsBar** (one 64 bar: `document`, `tabs`, `onSearch`, `panels`, `action`, or `start`, `center`, `end`), **PanelsRestore** (Panels ▾, `children` for kol-component's PanelsMenu, else `items`), **ReaderBar** (back + path, Contents, search, bookmark, Aa tools), **ProgressDock** (‹ ›, page line, share, the Slider float's track).
- **RailTrigger**: the rail's hidden state: a 44 float button and the breadcrumb, a press opens the whole nav as a float card (the More sheet's rows, nested levels in place). **RailFlyout**: a section's children beside a 72 rail (34 rows on `--kol-float-list-r`, counts in `kol-float-ruler`; `anchor` hangs it off a row). **RailDisplayControls**: ThemeToggle over a well with Collapse, Hide. **AccountFooter**, **StatusStrip**, **Breadcrumb**, **FooterStrip**, **PeriodNav**, **DataStatus**.
- kol-theme 0.211.1 carries the chrome's CSS and the float rail's footprints (`--kol-shell-float-rail-open` 280, `-width` 72, `-hidden` 0). Peers on kol-theme ≥0.211.1.

## 0.100.0: 2026-11-03

- **The floats fold either way, into the grey handle** (FloatFoldBothSidesGrey, kol-fxr). AppFloatNav takes `foldSide` and `foldTone` on the nav and the transport and forwards them to TabsRow (`'swipe'` folds to the edge the swipe went toward, `'handle'` is the grey edge tab); unset, the nav folds left and the transport right on the pill's ground, as before. **AppShell `floats.fold = { side, tone }`** sets both for the top float and the transport under `touch="floats"`: the only way an app reaches the top float, since AppHub owns `phoneNav`. Peers on kol-component ≥0.333.0.

## 0.99.4: 2026-11-03

- **`touch="floats"`: the Rail overlays the stage** (FloatsRailOverlaysShadow, kol-fxr). The stage is the whole screen (`h-dvh`) and never resizes; `floats.rail` is pinned `absolute inset-x-0 bottom-0` over it, up to `railHeight`, on `--kol-shadow-rail-up`, so opening, closing or dragging the Rail leaves the picture where it is. The stage is `isolate`, so its own stacking stays under the Rail; both floats stay over the Rail. The 0.99.3 spacer past the last row stays.
- **AppFloatNav `panel` preset: `shadow: true`**: the top float carries the transport's drop shadow, now that it floats over the stage and the Rail.

## 0.99.3: 2026-11-03

- **`touch="floats"`: the floats hover over the content, no bands** (FloatsOverlayNoBands, kol-fxr). The stage loses its `padding-top` (safe area + 98) and starts at y=0, under the status bar and the top float; the wash rule (one owner per pixel) is unchanged. The bottom Rail loses its `padding-bottom` (98 + safe area): its rows run under the transport float, and an absolute spacer past the last row adds the 98 + safe area as scroll range only, so the last row still scrolls clear and nothing shows while unscrolled. Reverses 0.97.0's insets.

## 0.99.2: 2026-11-03

- **The signed-out Home is pinned to the screen** (HubHomeSignedOutPinned, kol-fxr): its box was `relative min-h-dvh`, and in an iPhone home-screen app (`viewport-fit=cover`) iOS sizes `dvh` short, so the page scrolled and left a band under the dock. It is now `fixed`, from the rail's edge (`--kol-shell-rail-width`) to the screen's, top to bottom; `overflow-hidden` and every child's offsets are unchanged.

## 0.99.1: 2026-11-01

- **More rows without a `path` are no longer all lit** (MoreRowsNoPathLit, kol-atlas). `MoreRows` and AppFloatNav's More-lit check matched `undefined === undefined` when nothing was active; both now require `i.path != null`.

## 0.99.0: 2026-11-01

- **HubHome holds its chrome under an intro stage** (LoaderAppIntro, kol-fxr): when the signed-out `stage` is an element with `intro` (GrowthLineStage), the mark, the +, the dock and everything else but the stage start at opacity 0 and fade in (700 ms) 800 ms after the stage's `onIntroBreath` (chained onto the stage's own); the classes leave after, so the sign-in transitions are untouched. Reduced motion: shown at once. Peers on kol-component ≥0.331.0.

## 0.98.0: 2026-10-31

- **`AppShell touch="floats"`: `floats.items`, `floats.actions`** (FloatsOwnItems, kol-fxr 2026-10-31, *"keep it as flexible as possible"*). A page passes its own rows for the top float's slots (`floats.items`, AppFloatNav items) and its More's actions (`floats.actions`). One rule for every app: the More keeps the app's whole nav (`barItems`, else items + bottomItems), so the page's rows replace the slots, never the way back; a `phoneNav.sheetItems` still wins. Unset, nothing changes.
- **Nested levels on every AppFloatNav variant.** A sub row with its own `sub` opens a level, the same row shape to any depth: `items[].sub`, More's `actions` and the transport's `sheetFor` rows alike (`FloatMenu`, MoreSheet.jsx). On the `dock` a level opens beside its row (the + menu's `usePopover` + `PopoverPanel` card, right of the row, bottom edges on one line). On every phone variant it replaces the card's rows under a Back row. A row that opens a level has a chevron at its end. A leaf runs its `onPress` and closes every level, and a sub row without `onPress` routes to its `path` (before, a sub row with only a `path` did nothing). Escape and an outside press close everything. Keys: ↑ ↓ move, → / Enter open a level, ← goes back one. AppHub's phone pill now passes `home.chromes[].sub`, as the dock already did.

## 0.97.0: 2026-10-31

- **`AppShell touch="floats"`: the two floats** (PhoneTwoFloatLayout, kol-fxr 2026-10-31, fxr's Labs on a phone). Under 768 the nav is an `AppFloatNav variant="panel"` overlay pinned at the top (the bar's rows and actions), `floats.transport` an `AppFloatNav variant="transport"` overlay over the foot, and between them the stage (children) and `floats.rail`, a bottom Rail (`floats.railHeight`, default `50dvh`). Both insets are `TABBAR_PILL_INSET + TABBAR_PILL_H + TABBAR_PILL_INSET` (98) plus the safe area: the stage starts under the top float, the Rail's rows scroll clear of the transport. The Rail rises on `--kol-shadow-rail-up`, no rule. The stage paints the page's wash itself, under the top float too, and hands the page `transparent` (PageLayout's one-owner rule), so no band shows under the float. AppHub treats `floats` as a bar (Home's New and Walkthrough ride More). Needs kol-theme 0.207.0 (peer raised).

## 0.96.0: 2026-10-31

- The dock's slot hover moves into TabsRow (kol-component); AppFloatNav drops its `!` override. Needs the kol-component that ships it.

## 0.95.0: 2026-10-31

- **The Home dock, round 4** (HomeDockRound4, kol-fxr 2026-10-31). **The + no longer follows `home.surface`**: it is the inverted round button on every surface; the surface still dresses the dock and every menu, the +'s included (*"this also changed the action button, but it is not supposed to change"*). **`AppFloatNav variant="dock"`: `···` sits inside the pill** (no split circle, *"I dont love this being disconnected"*) and **opens a card beside it** the way HubHome's + opens its menu, the same `usePopover` + `PopoverPanel` card, right of the pill, bottom edges on one line, `···` lit while open; no tall sheet, no × swap, no "Close". **Each dock slot lights on hover** like a menu row: the nav row's `--kol-oq-04` ground and `--kol-surface-on-primary` ink. Other variants are unchanged.

## 0.94.0: 2026-10-31

- **`HubSettingsRail extra`**: `[{ id, label, draw }]`, an app's own tabs after the Hub's named ones; `draw({ app, shortcuts })` returns the body (MetricDashboardUpstream, kol-website metric's Deploys tab).

## 0.93.0: 2026-10-31

- **The signed-out Home picks its float material** (HubHomeFloatSurface, kol-fxr 2026-10-31, user: *"we can see it first, but I think probably solid"*). **`HubHome surface="solid|glass-dark|glass-light"`** (AppHub: `home.surface`, default solid, unchanged) reaches the dock (`AppFloatNav variant="dock"`, pill, `···` circle, sheets), the + and its menu; on a glass the + is the float's material instead of the inverted round button.

## 0.92.0: 2026-10-31

- **Round 3's float, accepted** (W16, 2026-10-31). **`AppFloatNav surface="solid|glass-dark|glass-light"`** (default solid) on every variant: the pill, its circle and its sheets; `···` stands apart as a 66 circle 8 off the bar; `labels` draws the tab bar with labels. The sheets sit over the new geometry (66 tall). Menus (`MoreRows variant="float"`) are r 26 (30 touch), 6 in, rows 40 (48), the current row oq-16; the signed-out Home's menu wears the solid surface (with its shadow). **`AccountForm surface`** for `variant="box"`: 340 wide, 28 round, 20 in, 8 between rows. AppShell's pill clearance reads `TABBAR_PILL_H`. `PhoneNav` / `TransportPill` pass `surface` through. Needs kol-component and kol-theme (Unreleased).

## 0.91.3: 2026-10-31

- **The Home dock floats over a stage** (HomeDockShadow, kol-fxr 2026-10-31, user: *"this needs the drop shadow blur we use in labs?"*). HubHome passes `shadow` to its `AppFloatNav variant="dock"` when it has a `stage`, so the dock wears the transport's `--kol-shadow-float`, light and dark. The `dock` preset is unchanged (no shadow) for docks on a plain surface.

- **The stage slides to the grey, never resizes** (kol-fxr 2026-10-30, user: *"when shelf opens, then growth center shifts to center the gray visible area"*). 0.91.2 dropped the re-centre with the resize; it is back as a transform: with the sign-in column open the stage moves half the column right (`md:translate-x-[336px]`, 300 ms), so its centre sits in the middle of what the column leaves and nothing reseeds.

## 0.91.2: 2026-10-30

- **Sign in overlays Home, never resizes the stage** (SignedOutStageStill, kol-fxr). HubHome's stage stays `absolute inset-0` open or closed; the column slides over it and the grey layer fades. The old `left` re-centre reseeded any stage that sizes to its box. Supersedes 0.91.0's "the stage re-centres".

## 0.91.1: 2026-10-30

- **The closed sign-in column is inert.** HubHome passed `inert=""`, which React 19 reads as false, so the hidden column's fields stayed in the tab order. Now `inert={!formOpen}`. Seen on studio-hub, which now passes `signIn.form`.

## 0.91.0: 2026-10-30

- **`AppFloatNav`**: the floating nav, one family (FloatingStyleAndSignInDemos, kol-fxr, the user's name, canvas Round 3's board). `variant`: `mobile` (an app's phone nav), `dock` (the desk dock: the rail rows in rail order, then `···` which opens the whole nav and turns into ×), `panel` (Labs' top pill), `transport` (Labs' transport). A row with `sub: [{ label, icon?, onPress }]` opens its rows above its slot; each slot is named on hover by the KOL Tooltip; `menuBorder` draws the sheets' hairline (off by default). `APP_FLOAT_NAV_VARIANTS` is the preset table.
- **`PhoneNav` and `TransportPill` are deprecated aliases** of `AppFloatNav`, on the retirement ledger, same props; PhoneNav's `variant="nav"` maps to `mobile`, TransportPill is `variant="transport"`. Existing call sites keep working.
- **`AccountForm`**: sign in, sign up, request an invite, drawn from data (`title`, `fields`, `okLabel`, `footer`, `onSubmit`, `check`, `done`): `variant="column"` (style A, the desk column) or `"box"` (style B, the phone box; passes `variant="float"` to its fields and button).
- **Sign in over Home: `AppHub signIn.form`**: AccountForm's props. Signed out, every Sign in the Hub draws opens it over Home instead of `signIn.page`: on a desk the 672 column slides in from the left (the mark stays above it, the rest of Home turns surface-secondary and the stage re-centres; the + and the nav stay); on a phone the style-B box, centred over the stage. Escape closes it; signing in closes it. **The signed-out + shows on the phone too**, top-right on the mark's line.
- **`MoreRows variant="float"`**: the float menu's rows (`.kol-more-sheet-float`).
- Needs kol-component ≥0.318.0 and kol-theme ≥0.201.0. **The float values are provisional**: they will change in later releases as the research lands; consumers change nothing.

## 0.90.0: 2026-10-29

- **The signed-out Home on one gutter, the rail hidden, Sign in as a page, Sign out in the foot** (HubSignedOutGutterAndSeams, kol-fxr: *"cavnas 'padding' is a bit off"*; *"when you are signed out, we should have the rail already hidden"*; *"we already choose which sign in to use, we made a artifact!!!"*; *"wrong button for sign out, wrong sizes"*). Walked on studio-hub (`_tmp/2026-10-29-hub-signed-out/`).
  - **One 64 gutter** on the signed-out Home's desk: the mark 64 in and 64 down (was 80 and 64), the + 64 in and 64 down on the mark's line (was 64 and 72), the dock unchanged; the walkthrough on the mark's line.
  - **`AppShell railHidden`**: the rail's resting state: hidden on first paint and on every route entry, `railToggleKey` still toggles it, flipping the prop lands the rail on the new rest. **`home.railHidden`** says it on the Hub; unset, the signed-out Home hides the rail and signing in returns it. No consumer hides it a frame late any more.
  - **`signIn.page`**: a path, or a function: signed out, every Sign in the Hub draws goes there instead of the DS dialog, the rail's foot row, the signed-out + and the phone's More. **`AppStudio` forwards `phoneNav`** to AppHub (it did not).
  - **`account.footer` is the rail's foot** on the Account tab: a full-width `Button size="md"` in `RailFoot`, where the toggle and reset sit on the other tabs (frame D2). It was an outline sm chip at the end of the tab body.

## 0.89.1: 2026-10-29

- `HubSettingsRail`'s tab row asks for `overflow="wrap"` (TabsRow scrolls by default since kol-component 0.316.0), so five tabs still break to a second line in the 380 rail.

## 0.89.0: 2026-10-29

- **`HubSettingsRail`** (WorkshopSettingsRailAndBars, kol-hq (*"I dont want any reinventions"*): AppHub's settings rail, lifted out as it was and exported (with `hubThemeToggle`) so kol-workshop opens the same rail) Settings, Shortcuts, About, Docs, the toggle and reset in the footer. AppHub draws it unchanged.

## 0.88.0: 2026-10-29

Three kol-fxr tickets, walked on studio-hub:
- **The app owns its rows** (HubAppOwnsItsRows: *"I dont wanna file every goddamn change"*). `home.menu`, `home.signedOutActions`, `shell.foot` and `AppHub phoneNav.more` each take `(defaults) => rows`, so an app keeps the Hub's rows and edits them, or replaces them. Rows are `{ icon, label, onPress | path, avatar? }`, and the Hub still draws them; a pressing row travels the rail as a sentinel. Absent, nothing changes.
- **The account in Home's menu** (HomeMenuAccountRow: *"here is supposed to be user space as well"*). Signed in, the masthead's menu and the phone's More end on the account row, with the picture or the outline `user` glyph and the name. It opens the profile, or the Account tab.
- **An Account tab in Settings** (SettingsAccountTab: *"why isnt account just in settings in account tab?"*). `signIn.account: { sections, content?, footer? }` is a tab first in the settings rail while signed in: typed rows, a node for the picture and Upload, and Sign out in its foot. Without `onProfile` the account row opens the rail on it. `MoreRows` actions take an `avatar`.

## 0.87.2: 2026-10-29

- **The account row's no-picture glyph is the outline `user` icon** (AccountRowNoPictureIsTheIcon, kol-fxr: *"gross icon why are you introducing a new icon style? if no image then just use outline"*). Signed in, `HubAccountRow` drew `Avatar size="xs"`, so with no `avatar` it showed a filled disc with the initial among outline glyphs. It now draws the picture when `user.avatar` is set, and otherwise the rail's own `user` glyph, drawn like every other row. Walked on studio-hub, signed in with no picture.

## 0.87.1: 2026-10-29

- **Contexts are made once** (WebsiteFrameContextStillSplit, kol-website): every `createContext` is created on a global key, `globalThis[Symbol.for('@kolkrabbi/<pkg>/<Name>')] ??= createContext(…)`. On Vite 5 a barrel's re-exports carry `?v=` and the package's inner imports do not, so a context module loaded twice and a provider and its hook held two contexts (kolkrabbi.io's `/work`). A second copy now hands back the first one's context. `validate-relative-imports` refuses a bare `createContext(`. No behaviour change.

## 0.87.0: 2026-10-28

- **More turns to × while its sheet is open** (PhonePillMoreTurnsToClose, kol-fxr, frame A2: *"[...] that makes a list and nav turns to (X)"*): with `moreKeepsOpen` (the signed-out Home's pill, the `panel` variant) the More slot draws `x` and reads Close while the list is open, and a press closes it; the pill keeps its slots. Walked on studio-hub at iPhone 13.

## 0.86.0: 2026-10-28

Two kol-fxr tickets from its plan 44, built to frames A2 (phone) and B2 (desk) and walked on studio-hub (`_tmp/2026-10-28-hub-signed-out/`, 6/6).

- **The signed-out Home** (HubHomeSignedOut: user: *"we shouldnt see any files until you've LOGGED-IN. we should rather have something unique to an unlogged experience"*). `home.signedOut` (or `home.stage` with no files): no catalog, views or filters. `home.stage` lies full-bleed behind the page; the app's mark sits top-left alone (48 on a phone, 112 on a desk); the masthead's round button is `+` (× while open) and carries New, Walkthrough and Sign in, the `signIn` row joins the actions while signed out; `home.chromes: [{ icon, label, onPress }]` are the desk's dock and the phone's pill, where More lists the rail: its rows, the page's actions, then the pinned foot. The walkthrough opens over the stage. Signed in, Home is unchanged.
- **`PhoneNav variant="dock"`** (PhoneNavDock: *"I moved the Phone nav in desktop, that component shoudl probablyget its own variant"*): the `nav` pill on a desk, md and up, at the content's bottom-left (64 in from the rail's edge, 64 up), no More. Needs kol-component ≥0.311.0 (TabsRow `dock`).
- PhoneNav `sheetItems` (More's rows when they are not the pill's; rows flagged `foot` sit after the actions) and AppShell `phoneNav` (any further PhoneNav prop for the pill).

## 0.85.0: 2026-10-28

Five kol-fxr tickets from its plan 43, walked on studio-hub at 1440 and at iPhone 13 (`_tmp/2026-10-28-fxr-phone-walk/`, 8/8).

- **`PhoneNav variant="nav" | "panel" | "transport"`** (PhoneNavVariants, user: *"So we should ship variants? or presets? because if we only ship props then each repo has to tune to the same settiings and we get drift"*). A variant is a preset of the pill props, `PHONE_NAV_VARIANTS` the table (exported); props still override. `nav`: no hairline, no shadow, the circle. `panel`: frame E, on top, foldable, More keeps the panel open, no hairline. `transport`: the shadow. New `shadow` passthrough. **`AppShell navVariant` (default `nav`)** passes it to the pill it draws, so Home's pill loses its hairline with no prop set; pass it through `AppHub`/`AppStudio`'s `shell`. `TransportPill` reads its look from the table's `transport` row.
- **More is the whole nav** (PhoneMoreWholeNav, *"when you press [...] you should get the entire Nav menu list … but also ship with prop so you can customise"*): every rail row, the pill's own and the pinned foot included, then the page's actions. `moreItems` (PhoneNav, `AppShell`) filters it: an allow-list of paths or `(item) => boolean`.
- **Home's phone chooser is fxr's original stack** (HubHomePhoneChooser (*"I want taht instead of this 2x2 bullshit"*, *"not with the padded container"*): `touch.label` as the eyebrow, then one full-width large button per door, the icon on both ends, the label centred) fxr's `EntryScreen` class for class, without its card. The 2 × 2 grid is gone.
- **The account row** (HubAccountRow: *"I am the only user. and we will treat me THE ONLY USER as a proper user"*, *"why does it say password for library sync? … stupid."*): `signIn.user: { name, avatar? }` + `signIn.onProfile()`. Signed out, the DS dialog asks Email and Password ("Sign in") and calls `onPress({ email, password })`; signed in, the rail row is the user, the avatar at the glyph's 20 (the initial when none) and the name, and opens `onProfile()`, which owns sign-out. Without `user` the shared-password row is unchanged. Needs kol-component ≥0.309.0 (`modal.form`, `Avatar size="xs"`).

## 0.84.0: 2026-10-28

- Re-exports **`VectorLoader`** beside `Logomark` (kol-component 0.308.0 renamed the loader; the old name stays an alias on the ledger). Needs `@kolkrabbi/kol-component` ≥0.308.0.

## 0.83.0: 2026-10-27

- **`PhoneNav` as the phone panel picker** (PhoneNavTopAndFold, kol-fxr 2026-10-27, frame E): `placement="top"` (the pill on top, More's sheet below it), `border`, `active="circle"`, `foldable`, `folded`, `onFoldChange` (fold to a left edge tab), `moreKeepsOpen` (More opens without collapsing the pill to the ×, lights only while open, and the open panel stays, a clear scrim). An item may carry `onPress` (a panel the app owns, a second tap its call) and `selected`.
- **New: `TransportPill`** (TransportPill, kol-fxr 2026-10-27): the phone transport as PhoneNav's pill of action slots, `items` `{ id, icon, label, onPress?, selected? }`, `sheetFor` (a slot that opens a sheet of rows centred above it, lit while open), the shadow, the circle, `foldable` to a right edge tab, `placement`. Same TabsRow, so it is the nav's size and look.
- **`MoreRows` rows take `checked`**: a pick list's 22px check, its space kept when false (the loop lengths).
- Needs kol-component ≥0.304.0 and kol-icons ≥0.47.0 (`stopwatch-solid`).

## 0.82.0: 2026-10-24

- **`HubHome` takes `backReveal`** (HubHomeBackReveal, kol-monitor 2026-10-24): a page-level `backReveal` (`flip-image`, `flip-card`, `hover`) for every Home card, and a file's own `backReveal` wins. Home's file → card map dropped it, so Home's cards were always the default `flip-image` while the Library's turned whole. Monitor passes `home={{ …, backReveal: 'flip-card' }}`.

## 0.81.0: 2026-10-24

- **`CatalogPage` and `HubHome` take `flipped`, `backHover`** (AppCardWholeFlip, kol-monitor 2026-10-24, *"make the cards flip on a shortcut and disable the hover"*): a page-level `flipped` turns every card that has a `back` (the app binds a key), `backHover` opts the hover reveal in (off by default since kol-component 0.301.0); a card's own from `toCard` wins. Needs kol-component ≥0.301.0.
- **`AppHub defaultTheme`** (AppHubDefaultTheme, kol-mirror 2026-10-24, *"make this repo dark mode default"*): `"light"` | `"dark"` (or `app.defaultTheme`) is what the rail's reset and the toggle's system choice land on, instead of the OS: the Hub stamps `data-theme-default` and kol-framework ≥0.55.0's `applyTheme('system')` reads it. A dark-first app stays dark through a reset on a light-mode Mac; omit it and nothing changes. kol-framework peer ≥0.55.0.

## 0.80.0: 2026-10-24

- **`CatalogPage` keeps its place on Back** (CatalogPageKeepsPlaceOnBack, kol-mirror 2026-10-24, user: *"going back from module or patch to library or some hub page, previous location is not respected"*). The page keeps a place per HISTORY ENTRY (`history.state.key`, react-router's, a hash router too) and catalog name: the chips, the search, LIST / GRID, the page's own view and the fixed region's scroll come back when Back or Forward shows the same entry again; a fresh navigation is a new entry and starts clean. Always on, nothing to pass; a consumer's `filtersProps` handlers (`onFilterChange`, `onLayoutChange`, `initialFilters`) still apply; a view the consumer controls (mirror's `?view=`) stays the consumer's. Without a router's history key the page is as before.
- **The settings rail's Docs tab; Repo folds into About** (SettingsRailDocsTab, kol-mirror 2026-10-24, user: *"settings are so overloaded with information that its hard to navigate … we should just start a documentation tab for it"*). `app.docs: [{ label, paragraphs }]` draws a Docs tab on the rail: an app's explanatory prose as data, each entry a section in About's voice, out of the settings sections' notes; `app.links` draw under About (a Links section over the colophon), so the row is Settings, Shortcuts, About, Docs, four words on one line on every hub. No `app.docs` = no Docs tab. The page tier (`HubSettings`) keeps its own ABOUT and REPO.

## 0.79.0: 2026-10-24

- **`HubHome` files carry `images`; `onBack`, `onImages`** (FileRailImages, kol-monitor 2026-10-24): a file's `images` `[{ id, src, label? }]` reach the card's rail as its Files section (kol-component), and the Hub hands the picks and writes through: `onBack(file, src)` and `onCover(file, src)` are the Cover and Back picks (the picked image's src, `null` when that image is removed), `onImages(file, next)` the Upload tile and the ×: the whole list back. A file without `images` keeps today's rail. Needs kol-component ≥0.299.0.
- **`HubHome` files carry `back`** (AppCardBackCover, kol-monitor 2026-10-24): a file's second cover (src | node), mapped to the card's `back` as `cover → media` is; the Hub draws nothing else for it. Needs kol-component ≥0.299.0, kol-theme ≥0.187.0.

## 0.78.1: 2026-10-24

- **Create's parts have the cog and the rail**: `StudioCreate` mounts `AppItemMenuProvider` around its parts grid, as `CatalogPage` does, so a part's card carries every icon the Library's does (cog, trash, download, Insert) and its right-click the one menu. The pass caught it on the reference: `create.parts.fields` read `cog: false` on studio-hub and every hub alike.

## 0.78.0: 2026-10-24

- **`StudioDetail`**: a module's or a patch's own page, made once (plan home-library-detail-one-card 3.1; user, on three hand-written pages: *"why was this not designed for in rack-hub"*, *"what back is this"*). From data: `back` (a TEXT LINK `‹ Back` in the masthead's eyebrow, never a pill), `title`, `subtitle` (`SectionText level="app"`), `description`, `sections` of rows (`{ kind?, label, value?, hint? }` or `text`), `code` (the first lines and a full-source overlay with download), `preview` (an image with click-to-expand, or the consumer's node), `actions` `[{ label, onClick }]` as DS Buttons, `notFound`. kol-monitor's page of 2026-09-02 was the source; the twins (rack-hub, mixer-hub, studio-hub) render theirs through it at `/library/module/<id>`, `/library/patch/<id>`: a patch card opens its page, Load lives there.
- **`StudioCreate` parts are the one card**: `onPlace` becomes the card's `onInsert` (kol-component 0.297.0) when the consumer's `toCard` hands the file card (verbs, tags), so a part shows title, date, size, cover with download, cog, trash AND Insert; a card with no plate keeps the plate action as before.
- **`HubHome onCover(file, src)`**: the rail's Upload image (kol-component 0.297.0) hands the picked picture to the consumer; the Hub passes it through to every card.
- In the tree: the twins' Library is what the app ships (the shipped presets, the modules (system saves), Home the user's saves; there is no part card) every card carries the same fields and icons (user 2026-10-24, both rulings).

## 0.77.0: 2026-10-23

- **The settings rail has one shape, on every app** (user 2026-10-24: *"is there no criteria of what information goes into settings rail?"*, *"standardise what goes in"*). The tab row is exactly Settings, Shortcuts, About, Repo, the Hub draws the three from `shortcuts`, `app.about` and `app.links`, on studio-hub as on every hub, and an app has no tab of its own (a fifth word does not fit the rail on one line, *"not 2 lines"*): its rows all go under Settings as sections. **The Hub draws kol-framework's `ThemeToggle` itself** (kol-framework is now a peer; the `themeToggle` prop is retired with a dev warning), and **reset is live on every rail**: it hands the theme back to the system, then runs the app's `drawer.onReset` when it has one. **Rows are typed data** (kol-component 0.296.0) and a row's `render` is refused on the rail with a dev warning, as `content` is. **Nothing an app writes as JSX reaches a Hub surface** (*"how many other must I catch???"*): `app.about` is a string or paragraphs (`About`, drawn on the rail and the page); a walkthrough step's Get started `actions` are `[{ label, onClick, icon? }]` and the panel draws the DS Button (Mirror and Monitor had drawn their own, one not the DS's) closing the walkthrough before each handler; a step's `cover` is a src the panel draws at 60 %; `StudioCreate caseLink` is `{ label, onClick }`. Each warns once in dev on an element (`warnJsx`). In the tree: FXR's rail is fxr.kolkrabbi.io's (Library, Editor, Labs, Randomiser, Morph, Labs entering, the Chrome section gone) with its six settings as typed rows over the editor's store and a reset; Mirror's dropdowns carry the label alone, the detail as the row's hint. Needs kol-component ≥0.296.0, kol-icons ≥0.45.0 for the glyph rule.

- **The hubs against the template** (user 2026-10-24, plan-2026-10-24-hubs-against-the-template). **The settings rail takes rows, never JSX** (*"how is that a thing we allow???"*, Mirror's `content` had worn a helper class on sentences, which the template cannot): `settings.sections` as data, and `tabs` as NAMES the Hub draws itself, `'shortcuts'` (this page's keymap as rows), `'about'` (`app.about` under the app's name, the colophon), `'repo'` (`app.links`), or `{ value, label, sections }`; `content`, and a tab's `content`, are ignored on the rail with a dev warning (the page tier keeps them). **The Hub draws the theme toggle**: `themeToggle` is kol-framework's `ThemeToggle` COMPONENT and the Hub renders it with its own props on every rail (*"wrong themetoggle"*, two apps had written `tone="sunken"`); an element's props are replaced. **The `app` preset's grid floor is 208** (`CatalogPage`), the track the card's one-line date, size needs, so a narrower page drops a column instead of breaking the row. **`StudioCreate page` / `onPageChange`**, the view, controlled: a consumer's Insert shows the case (monitor's rule), a slot on the case opens the parts (mirror's). In the tree: FXR, Mirror and Monitor draw one `fileCard` with every verb on Home and Library over their own state, Library lands on the files view, Mirror's and Monitor's Create run on `StudioCreate` (their own pages to `_tmp/2026-10-24-create-on-studiocreate/`), FXR's Labs carries its categories statically so Chrome enters, Labs enters, Effects expands at Home, and the parity pass diffs each hub against studio-hub directly (`_tmp/2026-10-24-hubs-pass/pass.mjs`, `docs/operations/07-apps-tier/05-studio-parity.md`). Needs kol-component ≥0.296.0.

- **The rail by name** (2026-10-24): `AppShell rail` (`app`, `site`, `workshop`, NavRail's presets) and `railSections` defaulting to the preset's; AppHub passes `rail="app"` and the preset's phone shape, so a Studio app passes nothing about the rail (AppStudio's own rail props left). **Settings is the rail** (user: *"In studio what kind of settings tier is there? ITS A RAIL"*): the rail tier draws `content` and `sections`, and `tabs` `[{ value, label, content }]` put a text tab row under its header, Settings first (Monitor's Shortcuts, About, Repo; Mirror's Performance) a rail with tabs, never a page. `HubHome` files carry `mark` (`{ icon, label, of? }`) to the card's cover corner and the rail. `PhoneNav` and the sheet speak collapse and expand.

- **His phone review, round 4 (2026-10-23).** `AppShell touch="pill"`: the bar in TabsRow's pill shape, `PhoneNav shape`; it floats over the page (no bottom pad), and `--kol-shell-bar-clear` is what CatalogPage's and StudioCreate's scroll regions and Create's bottom bar clear. **The More sheet hugs its words** (220 floor) and sits BESIDE the collapsed × with their bottom edges on one line (his reference, iOS Photos' menu next to its ×), in the pill's ground and hairline with a 24px rounding, 44px rows of mono-16 and 22px glyphs; on More the bar collapses (TabsRow `collapsed`), the ×, the scrim or a pick expands it. **Home's New and Walkthrough moved into the masthead** (user 2026-10-23: *"into a component like apps/catalog"*): the catalog's inverted full-radius Button in `PageHeader`'s `actions` slot, opening the same sheet, `MoreRows` in `.kol-more-sheet`, the one list both the phone bar's More and this button draw. The foot row is gone, and `CatalogPage`'s fixed region runs to the page's edge when no foot row sits under it (the pad read as a clipped last row), with **a 32px page-wide fade from the page's ground at its top edge**, once rows have scrolled under it, so a cut row reads as folded under the edge (his Firefox example; a fade, not a shadow). With the bar the button hides below `md`. It sits on the title's row and its sheet opens to its left, top edges on one line. **`AppStudio` presets the rail** (user 2026-10-23: *"the rail, do you make a preset for this?"*): `touch: 'pill'`, `railSections: 'enter'` and `barHiddenOn` for Use and every page with `bar: false`, so a Studio app passes nothing about the rail, `shell` still overrides. `HubHome` `note` on a file and `onNote(file, text)`. `StudioCreate`: the rename pencil bare as the filter and search beside it (`IconFrame nav`), and the bottom bar (zoom, the consumer's controls) sits above the phone bar. It was under it.

- **Home's New and Walkthrough ride the phone bar's More sheet** (user 2026-10-23). With the bar (`touch="bar"`), on Home they head the More sheet and the page's foot row goes below `md`; with the drawer they stay on the page. `PhoneNav actions`, `AppShell barActions`, `CatalogPage actionsOnPhone`, and HubHome's walkthrough state is controllable (`touring` / `onTouringChange`). `StudioCreate`'s parts are rows only below `md`, no LIST GRID line.

- **The app tier holds still by default** (user 2026-10-23). `CatalogPage`'s `app` and `catalog` presets default `mode="fixed"`: the masthead and filter row stay, the catalog scrolls in its region, the action row is the foot. A `capped` (site-tier) page and the `shelf` preset still scroll; `mode` overrides. `HubHome`'s `fixed` prop leaves (it is the default). `StudioCreate` holds still on both views, and its parts are the `app` card and row with INSERT as the plate action: one card for the set.

- **`HubHome`: files only, the rail, three columns** (his review of 2026-10-23). `template` and `summary` leave the contract (the blank start rode RECENT as a card nobody could delete: *"yeah drop it"*; the summary line was 0.292.0's `meta`, reversed in kol-component 0.296.0). A file may carry `tags` and `details` `[{ label, value }]`, and `onTags(file, tags)` writes the rail's chips; when files carry tags and no `filterGroups` entry claims the key, the Hub derives a Tags group from them. The list is the `app` preset's three rows across (his 2026-10-22 ruling): the Hub no longer stacks it one per line. Needs kol-component ≥0.296.0.

- **⌘K in the Hub** (user 2026-10-23: *"no search command k"*). `AppHub` mounts the one `CommandOverlay` in search mode on ⌘K / Ctrl+K, from any Hub page, over Files (Home's `files`, Enter opens through `home.onOpen`), Pages (the rail as drawn, mark first, Enter navigates) and Shortcuts (the keymap as folds, read-only); Esc closes. `S` keeps opening it in shortcuts mode, every section expanded. Needs kol-component ≥0.296.0.
- **New: `media` and `signIn` on `AppHub` and `AppStudio`** (user 2026-10-23: *"they all have media and sign in"*). `media={{ client, accept?, onSelect? }}` pins a Media row at the rail's foot that opens `MediaLibrary variant="modal"` over the client; `signIn={{ signedIn, onPress }}` pins the user row, a person while out and a cloud while in, whose press is the app's. Media, Sign in, Settings, as sentinels; `shell.bottomItems` still replaces the foot. fxr, mirror and monitor each hand-wired both.
- **New: `StudioCreate`** (plan-2026-10-23 § 3.4, user: *"the create tab, which is a combination of catalog and studio"*). monitor's Create page made once: a page that is fixed on the case view and scrolls on the parts view, an editable masthead (the pencil in the filter row), `ContentFilters` with the view strip CASE ⇄ PARTS, the parts as a catalog (the consumer's groups, LIST and GRID, INSERT on every part → `onPlace`), the case on `CanvasStudio` under the whole-page dot grid, a bottom bar with the zoom readout. The case model, Add row and Set HP (`caseControls`, shown by `caseActions`), the parts and the workbench stay the consumer's; a consumer with its own viewport renders it through `canvas({ gridRef, view, onViewChange })`. `StudioCreateAction` is the bar button. Reference monitor. Needs kol-component ≥0.296.0 (`CanvasStudio`).
- **`AppStudio` pages take `sub`**: a page with `sub` rows is a rail section (folding in place or entering under a Back row by `shell.railSections`); nested paths resolve to their page. `library.key` remounts the Catalog per view.
- **`CatalogPage mode="fixed"`** (plan-2026-10-23 § 4.12, his idea): the page holds the viewport's height, the catalog scrolls in its own region, the action row sits at the foot in the same place with one item or a hundred. `scroll` (default) is the page as it was.
- **`AppHub` mounts `ModalProvider`** (studio-hub review 2, § 0.1). The file rail's Delete confirm, Rename prompt and the Sign in prompt are the DS dialog on every Hub, never the browser's with a console warning; a consumer's own provider above it keeps working (`useModal` reads the nearest).
- **New: `CatalogGrid`; Create's parts are the Catalog's** (studio-hub review 2, § 3.1, user: *"a new set of card and row … there are 8 columns per row"*). The grid lifts out of `CatalogPage` into one piece (the measured track count (6 at most, 160 floor, `--kol-catalog-n`, reported through `onColumns`), `.kol-catalog-grid`, the list grid with `listColumns`) and `CatalogPage` renders through it with the same numbers. `StudioCreate` draws its parts on it with `ContentCard` / `ContentRow variant="catalog"`; Insert is the `actions` slot (`ActionButton chrome="inline" icon="plus"`) in the plate, the strip under the card is gone. A consumer passes `zoom: false` from `toCard` on Create and Library alike.
- **`AppStudio` passes `sub` every level deep** to the rail (it stopped at two), so Chrome → Labs → Effects → its groups reaches `NavRail`'s recursive enter (kol-component 0.296.0).
- **Media opens the picker; Sign in asks in the DS dialog** (studio-hub review 2, § 5.1 and 5.2: *"incorrect media, did you not look at mirror"*, *"you didnt include the sign in modal"*). The Media row opens `MediaLibrary variant="picker"` (the column browser with the preview pane, Cancel and Use: mirror's), not the modal. The Sign in row runs fxr's flow verbatim: signed out, `prompt('Password for the library sync:')` (empty cancels) then `signIn.onPress(password)`; signed in, the sign-out confirm then `onPress(null)`. **Changed:** `onPress` now receives the password or `null`.
- **⌘K opens with its Shortcuts sections expanded** (studio-hub review 2, § 6.1, *"should say collapse all and be already expanded"*): `AppHub` passes every Shortcuts fold `open: true`, as the `S` sheet does; the footer reads Collapse all on open.
- **Settings is tiered and opt-in** (studio-hub review 2, § 6.3: *"most of the time you will only need a siderail … if you are super heavy then you might want a page, then when the page is getting heavy you might want filters"*). **Breaking default:** with `settings` alone, the Settings row and `,` open `SettingsPanel` over `sections` (theme toggle and `drawer.onReset` in its footer), no route, no page. `settings.page: true` brings `HubSettings` back at `settingsPath`, now two columns from `lg` (sections left, `SettingsShortcuts`, About and Repo right) with no filter bar, the gear opening the drawer; `settings.filters: true` keeps the page as it was (filter bar, tabs, search). `HubSettings` and `SettingsScaffold` take `filters` (default true). `SettingsShortcuts` rows size to their content (`grid-rows-[auto_auto]`, they were two equal rows); `SettingsLinks` labels never wrap. The in-tree hubs (hub, editor-hub, mixer-hub, media-hub, brand-hub) opt into `page` + `filters`, unchanged.
- **Both phone navs ship; the bar steps aside for a tool** (studio-hub review 2, § 7.1: *"we should ship both versions … or we have to hide show the bottom when you're in labs or randomiser or morph?"*). New `AppShell barHiddenOn` (paths): on one, the bar unmounts and `--kol-shell-bar-h` is 0, so the tool takes the full height. `touch="bar"` and `touch="drawer"` both stay. Needs kol-component ≥0.296.0 for the bar's rail type.
- **A phone gets rows; quick links are opt-in** (studio-hub review 2, § 7.2: *"if we opt for just using row card on mobile, then we don't need to show it at all"*). `CatalogPage` below `md` draws the list with the preset's row and no LIST / GRID strip; `phoneLayout="grid"` opts back. New `CatalogPage lead` (a node between the masthead and the catalog). `HubHome touch` is now `{ doors }` only: on a coarse pointer or below `md`, a 2 × 2 of large `Button`s above the rows. **Breaking:** the separate touch page (doors, `recent` rows, All files) of 0.77.0's first cut is gone.
- **Create wears the page masthead** (studio-hub review 2, § 7.3: *"create page … is using a different header than all other pages?"*). `StudioCreate`'s editable title and subtitle take `SECTION_TEXT_LEVELS.app`'s title and lede classes, height `1lh`, inside `PageHeader level="app"`: measured equal to Library's masthead at 1440 and 390.

## 0.76.0: 2026-10-23

- **`HubHome` is a data contract** (HubHomeContract, kol-fxr, user: *"you 3 share THE SAME HUB it should not DIFFER, that's literally the reason I made the hub"*). The consumer hands `files` (`[{ id, name, summary?, updatedAt, bytes?, cover? }]`), a `template` (`{ name, summary?, cover?, onOpen }`), `onOpen`, `onDownload`, `onRename`, `onDuplicate`, `onRemove`, `filterGroups` (a group's `exclusive` replaces `filtersProps.mutuallyExclusiveFilters`) and `action` (`{ label, onClick }`); the Hub draws every card itself on `preset="app"`: RECENT = the template + the twelve newest, SAVED = every file, "All Files", grid by default, the `app` row stacked one per line. **Breaking:** `toCard`, `items`, `preset`, `cardVariant`, `rowVariant`, `listLayout`, `defaultLayout`, `filtersTitle`, `filtersProps`, `className`, `actions`, `minColumn`, `maxColumns` no longer reach `CatalogPage`: the Hub warns in dev when it sees one. `CatalogPage` is untouched; Library pages stay per app. Reference: `apps/hub`.

## 0.75.0: 2026-10-23

- **`CatalogPage preset="app"`** (CatalogAppVariant, kol-fxr). An app's saved files: `cardVariant` and `rowVariant` `app`, three list columns, and the page's one Rename, Duplicate, Delete menu mounted for you, `toCard` returns `verbs`, `download`, `menuItems`, `date` ms, `size` bytes, `media` src and the page passes no `useContextMenu`. Every CatalogPage now mounts `AppItemMenuProvider`, so a `variant: 'app'` card from `toCard` gets the menu on any preset. Needs kol-component ≥0.291.0.

## 0.74.0: 2026-10-22

- **`CatalogPage` `listColumns`**: the list grid's column ceiling, was a hard 4. Defaults to 3 for a file or slide row, 4 otherwise; tracks never go under 240.

## 0.73.0: 2026-10-22

- **`NavRail`, `Logomark`, `RailSlotProvider` / `useRailSlot` moved to kol-component** and are re-exported here: every import from `@kolkrabbi/kol-shell` keeps working. `AppShell` renders kol-component's `NavRail`. Needs kol-component ≥0.283.0, kol-theme ≥0.179.0.

## 0.72.0: 2026-10-18

- **App pages wear `PageHeader level="app"`** (PageHeaderAppLevel, kol-monitor). `CatalogPage` (and so `HubHome`), `SettingsScaffold` (`HubSettings`), `HubDev` and `AppStudio`'s create page default to the app level, the old mono masthead size, instead of 0.276.0's display-01 hero. A consumer's `header.level` still wins. Needs kol-component ≥0.277.0.

## 0.67.0: 2026-10-18

- **The Dev page's chrome** (HubDevChrome, kol-monitor, user: *"why did the dev tab move? it was fine where it was. below stage"*). The `code` row closes the app's own rows (under Stage in monitor) instead of sitting above Settings; the tabs are `TabsRow look="chip"`, the tabs ui.kolkrabbi.io's component pages use; no description line under them: a tab's `description` is no longer drawn.

## 0.66.0: 2026-10-17

- **`S` opens the ⌘K overlay's shortcuts mode**: the whole keymap at a glance, this page's first, typing filters, Enter runs a row (CommandOverlayModes). Needs kol-component ≥0.266.0.
- **`TabStrip` is an alias** of kol-component's `TabsRow look="text"` (TabsStackedLayout, ledger), same render. `HubDev` and `PhoneNav` use `TabsRow` directly.

## 0.65.0: 2026-10-17

- **New: `HubDev` and the `dev` slot on `AppHub` / `AppStudio`** (CompareGridDevTab, kol-monitor, user: *"add instructions for making the dev tab to the hub … localhost only using the </> icon"*). `dev={{ tabs: [{ value, label, description, content }] }}` renders a development page at `/dev` behind a `code` rail row above Settings, on a dev server only (`import.meta.env.DEV`; `always: true` overrides), never in a production build. The page: a mono masthead with one line, the tabs on their own row with one line each, the content full width; the open tab is remembered per app. A comparison is a `CompareGrid` tab. Built for reading: monitor supplied the content, not the layout.
- **The shortcuts sheet follows the page:** `AppHub` passes `currentPath` to `ShortcutsOverlay`, so sections with `routes` sort to the page that uses them and the rest sit under ELSEWHERE. `shortcutInScope` is re-exported. Needs kol-component ≥0.265.0.

## 0.64.0: 2026-10-15

- **New: `library.children` on `AppStudio`** (StudioLibraryChildren, kol-monitor): renders in place of the CatalogPage, so a router can hold pages under the slot (`/library/:id`) with the Library rung still active. No `children` → the CatalogPage as before. kol-mirror's `Studio.jsx` fork existed for this line alone.
- **New: `create.shell: false`**: the Create slot renders its `children` bare, for a Create that owns its PageShell (monitor's fixed case canvas beside its scrolling modules list).
- **New: `RailSlotProvider` / `useRailSlot`** (NavRailConsumerSlot, kol-monitor): under the provider, `NavRail`'s opened width carries a consumer slot below the rows and publishes its node; the page portals in with its own state (`createPortal(<Panel/>, useRailSlot().slot)`). Always mounted, content keeps its state across open/close, zero tall while closed, the rows shrink to content while open. `railOpen` mirrors the rail. No provider → no slot, the rail unchanged. Retires monitor's `RackRail` fork.

## 0.62.0: 2026-10-06

- **New: `NavRail sections="enter"` / `AppShell railSections`**: a section row replaces the list with its rows under a Back row instead of unfolding in place (2026-10-06, the user on labs: "an 'enter' mode in the left sidebar instead of collapse folder"). Default `fold`, unchanged for every other rail.
- **Fixed: pressing a section row in an open rail folds and unfolds it.** `NavRail` opened a section on a press only while the rail was closed; open, the press fell through to `onNavigate` with the section's path, which no consumer dispatches. At a desk that was a dead press on the row's icon and name. On a touch drawer `AppShell` closes the drawer on every navigate, so pressing a section's name shut the nav and loaded nothing (labs on a phone, 2026-10-05: the same on live fxr). The chevron is unchanged; a row without `sub` still navigates.

## 0.61.0: 2026-10-02

- **New: the rail's list fades out at its foot**: `NavRail fade` (default `true`), `AppShell railFade`. The rows sit in their own scroll region between the mark and the pinned bottom rows, so a list longer than the window scrolls and runs out under the fade instead of being cut by the edge. `fade={false}` draws it plain. Needs kol-theme ≥0.165.0.

## 0.60.0: 2026-10-02

- **`TouchDeviceOverlay` `force`**: show the note whatever the pointer and whatever was dismissed (a preview, or a "show it again"); dismissing a forced note stores nothing.

## 0.59.1: 2026-09-30

- The settings scaffold's display tooltip is one word (`Display`). Comments: one spelling, `color`.

## 0.59.0: 2026-09-29

- **`AppStudio`** (new, exported): the workstation: the Hub plus a fixed page set, Home, Library, Create, Use, opt-in pages, Settings, in that order, mono by default. `library` is a CatalogPage, `create` a PageHeader over the editor, `use` the tool full-bleed with no wash; each slot renames with `{ path, label, icon }`. What fxr, mirror, monitor each hand-build. Reference app: `apps/studio`.
- **`AppShell touch="bar"`: the phone bar** (new `PhoneNav`, exported): below `drawerBelow` the rail becomes kol-component's `MobileTabBar`, up to five destinations, else four + **More** (a sheet with the rest and Settings). `barItems` overrides the list. The content pads by `--kol-shell-bar-h`.
- **`AppShell masthead`** (`display`, `mono`, **no default**): the app's one header voice, read by every page inside (kol-component `MastheadContext`). Unset, every page renders as its own props say, so this bump moves no consumer's headers.
- **BREAKING: `AppHub`: `home` and `settings` are opt-in.** No `home` → no Home page (the mark goes to the tool); no `settings` → no Settings row, route or `,` key (it was pinned whether the app had settings or not). Default `touch` is now **`bar`** (the drawer's hamburger sat over the masthead's controls). Home is the bar's first tab.
- `CatalogPage`: `header.masthead` for a Catalog with no Shell.
- `NavRail`: a section row's fold chevron is `md`, the row's rung (it was 26 beside the 32 glyph button).
- Peer floors: kol-component >=0.229.0, kol-theme >=0.156.0.

## 0.58.0: 2026-09-28

- **`ShortcutsOverlay` moved to `@kolkrabbi/kol-component`** (0.228.0) so the workshop shell opens
  the same sheet on `S` as every app. Re-exported here: every `@kolkrabbi/kol-shell` import keeps
  resolving; the peer floor on kol-component is 0.228.0.

## 0.57.1: 2026-09-27

- `ShortcutsOverlay`: the sheet is capped to the window and scrolls inside; a long keymap ran
  past both edges of the viewport.


## 0.57.0: 2026-09-27

- **`AppHub`: NEW**, with `HubHome` and `HubSettings`: Shell + Hub in one call, Home, Settings (sections as data, a drawer, a picker, split shortcuts, tabs, `tone`), the tool as children; keys `,`, `S`, `\`, ⌥1–9. `HubHome` takes `title` / `subtitle`. Anatomy: `docs/documentation/04-compositions/16-app-anatomy.md`.
- `AppShell`: `navKeys` walks the bottom rows too.
- `WalkthroughPanel`, `CatalogPage`: `onClose` draws the X inside the card.
- `SettingsScaffold`: the masthead cluster carries the page's tone class.

## 0.51.0: 2026-09-03

- **`ShortcutsOverlay` and `TouchDeviceOverlay` wear `.kol-overlay-scrim`**
  (overlay-scrim-outliers, kol-client-olina; user, opening the shortcuts
  sheet: *"wow where does this scrim come from? local?"*). Both drew their own,
  an 8 % inverse wash plus a 2px blur, after the 2026-09-01 no-blur ruling
  and the one-tint-48 class. `TouchDeviceOverlay`'s literal `zIndex: 100` is
  `var(--kol-z-modal)`.

## 0.50.0: 2026-09-03

- **`CatalogPage preset="shelf"`** (slide-variant-and-shelf-preset,
  kol-client-olina; user, after building /slide-deck by hand: *"this is a
  look I DO NOT want to do this again… this is a layout SET"*, *"freeze this
  so I can use AS IS again"*). The whole page as one word: `capped`, 3 tracks
  on a 280 floor, `slide` card and row (component 0.178.0), stacked list,
  `kol-tone-secondary` on the root, the All / Recent view strip. `toCard`
  returns the deck's fields and handlers, `title date bytes count cover href
  onNavigate onDownload onFavourite onDelete favourited`, and the page
  renders the slots (the media admin's idiom: download on the image, star and
  trash on the plate, `SizeOrDownload` on the size); the consumer writes no
  JSX for actions. `catalog` is today's defaults, byte-identical. Explicit
  props win over the preset. Peer: component ≥0.178.0.

## 0.49.0: 2026-09-03

- **`CatalogPage maxColumns`** (default 6, the ruling): the grid's ceiling as
  a prop, read by the observer in place of the literal (kol-client-olina
  2026-09-03; user, on a three-deck shelf at five tracks: *"why are the cards
  so small? they could use 2 columns each"*). Olina had raised `minColumn` to
  force three, which is backwards: the floor is a minimum, never a count.

## 0.48.0: 2026-09-03

- **`CatalogPage` measures its track count and publishes it as
  `--kol-catalog-n`** (with theme 0.138.0). 0.46.0 + theme 0.137.0 had the
  theme compute it with `round()` over a length ÷ length, which Firefox
  rejects: every catalog rendered ONE full-width column (user: *"is this
  supposed to be a joke? huge card"*). A ResizeObserver on the grid now
  computes `min(6, floor((W + 24) / (minColumn + 24)))`, the same number the
  old `auto-fill` resolved to, and the theme's grid and filter-row rules
  read it with a fallback of 6. Peer: theme ≥0.138.0; pair the two.

## 0.47.0: 2026-09-03

- **`CatalogPage` forwards the whole contract of what it composes** (user
  2026-09-03: *"why wouldn't we as standard practice ALLOW VARIANT CHANGE EVERY
  TIME WE USE THOSE CONTENT CARDS?"*). Five tickets on this file in one day
  were one defect: a key missing from `toCard` because no earlier consumer
  had needed it (`ratio`, `trailingActions`, `rowVariant`, `date` / `size`,
  the list container). `toCard`'s return is now SPREAD onto `ContentCard` /
  `ContentRow`: every prop either takes is reachable per card, including the
  ones not written yet; `variant` per card beats the page's **`cardVariant`**
  (new, default `catalog`) / `rowVariant`; `fit` keeps `cover`. The `file`
  row's `date`, `size`, `meta`, `selected` arrive this way (user, on a deck
  row beside the media admin's: *"this is NOT file row"*, two of its slots
  never reached it). **`listLayout`**: `grid` (default, monitor's four-across)
  | `stack` (one row per line, the media library's shape). Default-preserving
  throughout.

## 0.46.0: 2026-09-03

- **`CatalogPage` draws its grid with `.kol-catalog-grid`** (theme 0.137.0)
  instead of an inline `auto-fill`, and sets `--kol-catalog-min` from
  `minColumn` on the page, so `ContentFilters`' first group reads the same
  track count the grid renders (CatalogFilterFirstGroupTrackCount,
  kol-client-olina): on a capped page the group sits over the first card
  again. Same tracks at every width as before. Peer: theme ≥0.137.0.

## 0.45.0: 2026-09-03

- **`CatalogPage rowVariant`** (kol-client-olina 2026-09-03). The list branch
  rendered `ContentRow variant="catalog"` (the 36px GridCard row, `thumb: 0`)
  so the `media` and `ratio` 0.44.0 forwarded reached a row that cannot draw
  them (user, on the bare row: *"ugly ugly ugly"*). `rowVariant` picks the row:
  `catalog` (default, every app-tier list stays exactly where
  CatalogPageMonitorParity ruled it) | `file` (the 48px thumb row), so a
  catalog whose grid shows a cover shows the same cover small in its list.
  A prop, not the literal: three apps' lists were ruled on the bare row and
  did not ask to move.

## 0.44.0: 2026-09-03

- **`CatalogPage trailingActions`, `minColumn`, list rows with media**
  (kol-client-olina 2026-09-03, on /slide-deck: reviewed from a kol-link edit,
  shipped through the gates here). `trailingActions` fills the header's right
  slot, the one `MediaLibrary` uses for SELECT / FLAT; the page had no way to
  reach it, so every catalog rendered an empty slot beside the divider (user:
  *"that field SHOULD NEVER BE EMPTY"*). `minColumn` (default 160, today's
  number) is the grid track's floor: a shelf of three decks at 160 was three
  slivers and a void; olina passes 280; the six-track ceiling still applies.
  The list branch passes `media` and `ratio` to `ContentRow`, which already
  took both: a deck row rendered as title and detail with no thumbnail.
  Peer: theme ≥0.136.0 (the capped tier's vertical rung).

## 0.43.0: 2026-09-03

- **`PageShell width`** (two-page-scaffolds-one-job, kol-client-olina): `bleed`
  (default, the app tier: fills the window) | `capped` (the site tier:
  `--kol-container-max`, centred). The one real difference between a shell
  page and a `.kol-page`, and a prop now so a site adopting `CatalogPage` does
  not silently get app geometry; `CatalogPage` forwards it. The geometry is
  `.kol-shell-page` (theme 0.135.0) instead of an inline style object,
  inline is the `style` prop only, and `PageBleed` is `.kol-shell-page-bleed`.
  Gutter: `--kol-shell-page-pad` now aliases the estate's one page ladder.
  Peer: theme ≥0.135.0.

## 0.42.0: 2026-09-03

- **`CatalogPage` forwards `ratio`** (catalogpage-card-ratio, kol-client-olina).
  `toCard` carried `fit` but not `ratio`, so every catalog in the estate was
  locked to `catalog`'s A4 with no seam at any level: a consumer with a 16:9
  deck had to leave the page and hand-roll the grid it was shipped to end.
  `ratio={c.ratio}` beside the `fit` that was already there; unset falls
  through to the variant's default, so nothing existing moves. Per card, not
  per page, `fit`'s own argument: one catalog mixes shapes.

## 0.41.0: 2026-09-03

- **`PageHeader` is no longer exported: import it from `@kolkrabbi/kol-component`**
  (page-header-one-masthead). Same component, same props, plus the new
  `register`. Not re-exported and not aliased: `kol-shell` declares
  `@kolkrabbi/kol-component` as a peer at `>=0.127.0`, so every consumer already
  has it and the migration is one import path. `SettingsScaffold` and
  `CatalogPage` compose it across the seam and are unchanged for callers.
  Recorded in `docs/operations/01-release/04-retirements.md`.
  **Requires `@kolkrabbi/kol-component@>=0.174.0`.**

## 0.40.0: 2026-09-02

- **A rung's tap decides the drawer, not only the route change**
  (ShellDrawerCloseOnSamePath, kol-monitor 2026-09-02). A rung whose path is
  the one already shown (Create tapped on `/create`, "new case") changes no
  pathname, so the route effect never fired and the drawer stayed open over
  the page. The rail's `onNavigate` wrapper now sets the drawer to the tapped
  path's rule before delegating: `drawerOpenOn` rungs keep it open, every
  other rung closes it, same path or not. The route effect stays for deep
  links and the fold.

## 0.39.0: 2026-09-02

- **The touch opener is the grab strip itself, no disc, no chevron**
  (RailGrabTapIsALine, kol-monitor 2026-09-02; user: *"it was a thicker line"*,
  *"who decided it should be a chevron?"*). 0.38.0's `.kol-rail-grab-tap`
  disc was the DS agent's shape, not the ruling; it is gone. The strip stays a
  `<button>` (`aria-expanded`, Enter/Space) and under a coarse pointer the
  theme (kol-theme 0.128.0) widens it and shows its pill thick at rest: the
  same line a fine pointer drags. A press with no travel toggles, as it always
  did. Fine pointers see nothing new.

## 0.38.0: 2026-09-01

- **`touch="shell"` can be opened by a thumb** (ShellRailCollapsedWithTapOpen,
  kol-mirror 2026-09-01; the user's ruling read right this time: *"i means
  collapsed variant not expanded"*). `shell` is the only mode that keeps the
  48px rail visible, and its only opener was the grab strip: 8px on the line,
  visible on pointer proximity. A thumb never hovers, so on a phone the rail
  could not be opened at all. The strip is a `<button>` now (`aria-label`,
  `aria-expanded`, Enter/Space toggle) carrying `.kol-rail-grab-tap`, a 24px
  disc the theme shows ONLY under `(pointer: coarse)` (kol-theme 0.123.0); a
  press with no travel already toggled, it just had no target. Fine pointers
  see nothing new: the ruled grab stays. The snap seam takes a target now
  (`snapOpenRef.current(false)` closes). Per-route policy is the consumer's:
  `touch={isHome ? 'shell' : 'drawer'}`, as the showcase set now does.

## 0.37.1: 2026-09-01

- **Fixes 0.37.0: the drawer trigger did nothing.** `drawerOpenOn = []` was a
  fresh array every render sitting in the route effect's deps, so the effect
  re-ran on every render and closed the drawer straight after every tap:
  every consumer taking the default lost its mobile navigation
  (ShellDrawerOpenOnUnstableDep, kol-mirror 2026-09-01; found by the user on
  his phone). The default is a module-level constant now, and the effect is
  keyed on the resolved boolean rather than the array, so a consumer's inline
  `['/']` is safe too. 0.37.0 deprecated. Swept the file: no other
  array/object default sits in a dep array (`navKeys` already keys on a joined
  string).

## 0.37.0: 2026-09-01

- **`AppShell drawerOpenOn`: the drawer opens on entering a listed route**
  (ShellDrawerOpenOnRoute, kol-mirror 2026-09-01; user: *"the rail should load
  open on home, not everywhere"*). `drawerOpen` was internal state with no way
  in, so a consumer could not say that a home which IS navigation should arrive
  with the rail out. `drawerOpenOn={['/']}` (paths matched like the rail's
  active row (`'/'` exact, else prefix)) and the existing route effect opens
  on entry to one of them instead of closing; every other path keeps
  close-on-navigate. One effect, mount + fold + navigation alike. Above
  `drawerBelow` the list is inert. Default `[]`: nothing moves for a consumer
  that does not pass it.

## 0.36.0: 2026-09-01

- **`SettingsShortcuts`' six columns are a ceiling, not a command.** The fourth
  home of the cols-as-command defect (SettingsShortcutsGridColumns, kol-mirror
  2026-09-01): `grid-cols-6` computed six 18px tracks in a 350px row at 390,
  every group a column of single characters. The 0.33.0 idiom, applied once
  more: `repeat(auto-fill, minmax(min(100%, max(150px, sixth-share)), 1fr))`,
  no track under 150 (the widest label and combo in the estate), none wider
  than the container, so the count falls out of the width: two at 390, six on
  the desk, where nothing moves. Below `md` the grid flows by row: the
  column-first two-row shape stays a desk ruling, because with a fixed row
  count the extra groups would spill into implicit columns off the right
  edge. Gap `gap-x-6 md:gap-x-12` (the ContentFiltersMobileGaps rung; 48px was
  17% of the row). No consumer change.

## 0.35.0: 2026-09-01

- **`touch="drawer"` opens from the LEFT again: 0.34.0 mirrored the panel to
  reposition a button.** The ruling behind `ShellDrawerOnRight` said *"hamburger
  menu location"*; its subject was the trigger, and the whole of drawer mode was
  mirrored to move it. NavRail pins `left-0 border-r` in both modes now (one
  className, no conditional), and the theme's off-canvas transform is `-100%`
  again. The trigger keeps 0.34.0's `top-right, both states`. That is the part
  that fixes the reported defect: it used to translate by the drawer width and
  ride the panel's trailing edge, landing the open X at x 252–284 on a 390
  screen. Pinned to the far corner it never meets a left-hand panel, so the
  2026-08-31 travel rule stays retired. Also kept from 0.34.0: the scrim is a
  button. No consumer change: `touch="drawer"` is the only prop involved.
  (ShellDrawerSideCorrection, kol-chess; pairs with kol-theme 0.121.0)

## 0.34.0: 2026-09-01

- **`touch="drawer"` opens from the RIGHT** (user ruling: the close must not
  land mid-screen). NavRail pins right-0 with a left border in drawer mode,
  the trigger is fixed top-right in both states, and the trigger-travel rule
  is retired: it was the left side's cure. Desktop rail untouched. Needs
  kol-theme 0.120.0. (ShellDrawerOnRight, kol-chess)
- **The drawer scrim is a `<button>`, not a div**: the OverlayScrimTapDismiss
  line, third instance: iOS Safari does not bubble tap-clicks from
  non-interactive elements, and this scrim exists only on touch devices.

## 0.33.0: 2026-09-01

- **CatalogPage's cols is a ceiling, not a command**: the third home of the
  defect ContentCollectionMinColumnWidth and ContentGridMinColumnWidth closed,
  unreachable by either because the grid was drawn inline: `repeat(6, 1fr)`
  computed six 29px slivers at 390. Same idiom as ContentCollection now: up
  to 6 (grid) / 4 (list) columns, no track under the floor (160 grid / 240
  list) and none wider than the container. Desktop's sixth-share clears the
  floor, so nothing moves there; the 2×2 expanded-card neighbour math stays a
  six-column ruling. (CatalogPageMobileColumns, kol-monitor)
- **SettingsShortcuts' label yields for real**: `labelWidth="auto"` (needs
  kol-component 0.151.0): the row's fixed 160px label in the grid's ~176px
  columns left the combo cell 4px, so EVERY combo painted into the 48px column
  gap and the first one longer than the gap (`⌥ then 1–5`) reached the
  neighbour's labels. The label truncates, the combo hugs, an over-long combo
  clips at its own column edge. (SettingsShortcutsComboOverflow, kol-monitor)

## 0.32.0: 2026-09-01

- **Logomark sanitizes fetched SVG before inlining**: `<style>` and `<script>`
  stripped, `on*` attributes dropped (DOMParser, regex fallback for
  unparseable markup), at cache time. An SVG document may legitimately carry
  its own `<style>`, a theme-aware favicon does, but inlined, that `<style>`
  is DOCUMENT-GLOBAL: a consumer pointing `svgUrl` at its favicon put OS-keyed
  ink on every `<svg>` in the app and the symptom surfaced two packages away
  as "the theme toggle is broken". A mark that needs its own styling inlines
  it as attributes. Logomark is the estate's only fetched-SVG inliner (swept);
  the fetch → innerHTML boundary also earns the script/handler strip.
  (LogomarkInlineStyleLeak, kol-chess)

## 0.31.0: 2026-08-31

- **`AppShell touch="drawer"`**: below `drawerBelow` (default 768) the rail goes
  off-canvas, hands its width back to the content, and a trigger brings it in
  over a scrim. Tapping a destination closes it. At 390 the 48px rail is 12.3% of
  the viewport, and `railToggleKey` could not help because it is a KEY: a phone
  has no keyboard, so on the device where the rail costs most it could not be
  dismissed at all. `bare` was the only other way to reclaim the width and it
  throws navigation away entirely.
- The breakpoint is a WIDTH, not a pointer test: an iPad is coarse and has room,
  a narrow desktop window is fine-pointered and does not.
- **The route-change effect is now mode-aware.** `setNavHidden(false)` on every
  navigation is right for `railToggleKey` and backwards for a drawer; it also made
  `navHidden` unusable as a consumer seam, since child effects run before parent
  effects and a consumer's hide was overwritten in the same commit.
- **`NavRail drawer`**: no grab strip, no drag, no `--kol-shell-rail-width`
  writes on `:root`, rows always labelled, and the rail sizes from
  `--kol-shell-drawer-width` (default 240px). That inline token was the reason a
  consumer needed two `!important`s to fold the rail themselves.
  (ShellRailNoDrawerOnMobile, kol-chess)

## 0.6.1: 2026-08-15

- `PageHeader`'s eyebrow is **uppercase on `kol-helper-12`**: an eyebrow is
  single-line chrome, which is the whole definition of the helper ramp, and it
  carries its own tracking. Ink off `fg-48` (under half the ink, read as
  disabled) onto `oq-64`; the subtitle moves with it.

## 0.6.0: 2026-08-15

**`PageHeader` is a real masthead.**

- **A `size` scale**, because two different things were being called a page
  header: `sm` = `kol-sans-heading-03` (app chrome, a titled panel), `md` =
  `kol-sans-display-03` (the default page masthead), `lg` =
  `kol-sans-display-02` (a landing or section opener). heading-03 alone was too
  quiet to open a page.
- **An `eyebrow` slot**: the small label above the title (kol-website's
  "USE CASES"). Self-hides when unset, so an app page passes nothing.
- `subtitle` self-hides too, and the block owns its own rhythm in one `<header>`
  instead of two loose siblings with margins.

**Breaking-ish:** the default `size` is `md`, so existing pages get a larger
title than 0.5.0 gave them. Pass `size="sm"` to keep the compact app heading.

## 0.5.0: 2026-08-15

- **`PageHeader`'s title had no type at all.** It wore `kol-heading-sm`, a
  retired t-shirt stop with NO rule anywhere in kol-theme, so every page title
  in every shell app fell through to the browser's default `h1`. Mapped to
  `kol-sans-heading-03` (32px), the same way the dead `kol-mono-sm` and
  `kol-helper-lg` stops were mapped. **This visibly changes every page heading.**

## 0.4.1: 2026-08-15

- `GridCard` reads `var(--kol-ease-house)` instead of hardcoding
  `cubic-bezier(0.16, 1, 0.3, 1)`. The token changed in kol-theme 0.44.0
  (expo → balanced).

## 0.4.0: 2026-08-15

### Minor Changes

- **`ShortcutsOverlay` takes a sectioned array.** Two forms now, detected on
  shape:

  ```
  flat       [{ label, keys }] (unchanged, as shipped
  sectioned  [{ section, items: [{label, keys}] }]) headings between groups
  ```

  The flat form renders **exactly** as before, so no existing caller moves.

  Filed as `ShortcutsOverlaySections` from kol-fxr, whose keymap is grouped
  (Edit, Selection, Layer, Tools, View) and whose `shortcutsBySection()`
  already emits this shape. Flattening it to adopt this component would have
  dropped the grouping, so that consumer kept a 99-line local overlay: the
  exact duplication this component exists to end.

  **One grid, not nested ones.** Headings span both columns
  (`gridColumn: 1 / -1`) so every `keys` cell stays on one axis; a grid per
  section would let each group compute its own column width and the keys
  would stagger down the panel.

  `keys` remains a display string and is still never bound: this component
  shows a keymap, it does not own one.

## 0.3.0: 2026-08-15

⚠️ **BREAKING: `ContentFilters` is removed from this package.** Import it from
`@kolkrabbi/kol-component`, where it has shipped as an organism since 2026-08-01.

This package's copy was a **recreation of a component that already existed**. The
0.1.0 lift rebuilt it from the kol-monitor/kol-mirror twins without checking the
DS for the original, and 0.1.1 → 0.2.0, four publishes in one day, tuned the
duplicate. Every layout ruling from those rounds now lives on the real organism
(kol-component 0.44.0); nothing was lost by retiring this.

What did **not** carry over: rendering filter values through `TabStrip`. A
multi-select, handler-carrying, active/rest chip is a `Tag`: the atom whose own
header states the law ("a Tag with no handler is a Pill wearing the wrong name").
Building a second one under another name in another package is precisely the
duplication kol-shell was created to end. `renderFilterValue` goes with it: a
per-consumer value renderer is divergence as an API.

- `ContentFilters`: removed. Quarantined in `_tmp/`, not deleted.
- `renderFilterValue` / `labelClassName`: removed with it. They shipped in 0.2.0
  and lived less than an hour.
- `TabStrip`: **stays**, single-select only. `SettingsScaffold` uses it for real
  tabs; the `Set` multi-select form added in 0.1.2 is gone with the fork.

**Migration:** change the import. `ContentFilters` keeps `filterGroups`,
`renderItem`, `viewModeOptions`, `layoutOptions`, `defaultLayout`, `headerActions`,
`showCountOnlyWhenFiltering`, `searchKeys` and `iconComponent`. Consumers that
uppercased filter values by hand should stop: `.kol-tag` does the casing.

## 0.2.0: 2026-08-15

**Two rendering seams on `ContentFilters`: additive, nothing moves on bump.**

Three publishes in one day (0.1.1 → 0.1.3) went into re-deciding how a filter value
and a group label should look: chips, then bare strip items, then outlined pills.
None of those is a design-system question. It is what a given app's filter bar
should look like, and the user's ruling ended it: _"this component should not have
problems SHIPPING props… make the fucking content filters FLEXIBLE."_

- `renderFilterValue?: (value, isActive, toggle) => node`: renders one filter
  value. Default is the 0.1.3 strip item. A consumer wanting small outlined pills
  authors them and passes them through; no publish here.
- `labelClassName?: string`: the group label's class. **REPLACES, never stacks**,
  per the 2026-07-30 law: two equal-specificity type classes on one element are
  decided by sheet order, so a stacking seam renders differently in two consumers
  with no version difference. Same contract as `ListingCard`'s `titleClassName`.

Defaults reproduce 0.1.3 exactly, so kol-mirror does not move. Minor, not patch:
this is new public API.

## 0.1.3: 2026-08-15

Second QA round on the same ticket: two rulings from kol-monitor's live check of
0.1.2. The below-divider position and always-visible strip from 0.1.2 stand.

- `ContentFilters`: a filter group is a **column**: label on top, values beneath.
  0.1.2 put label and values inline on one row, which is not the ruled layout.
- `ContentFilters`: **the filter line carries exactly TWO ink states**, the strip's
  own: active `text-fg-96`, rest `text-fg-32` (hover `text-fg-48`). Nothing on that
  line gets a third. The group label was `text-fg-48` and untracked: it now wears
  the full strip idiom (`kol-helper-12`, 1px tracking) at the **rest** ink, and the
  `Clear all` button drops from `text-fg-48` to the same rest recipe. A selected tag
  value lights up exactly like a selected GRID.
- `ContentFilters`: the below-divider block is now `items-start`, which pins the
  layout strip to the **label row** so values hang beneath it. Values wrap.

Consumers author group labels in the case they want rendered (`TAGS`, `CATEGORY`);
no `text-transform` here, same as the strip items.

## 0.1.2: 2026-08-15

`ShellHeaderFilterRefinements` reopened by kol-monitor on the user's verdict: 0.1.1
read the ticket's "at the divider level" as the header row _above_ the divider. It is
the row below it. The h1 gap fix from 0.1.1 stands.

- `ContentFilters`: the LIST/GRID layout strip now renders in **one row below the
  divider, right-aligned, always visible**, never in the header row. Filter groups
  share that same row on the left and appear only while the filter toggle is open,
  so an expanded group no longer moves the strip.
- `ContentFilters`: filter values wear the **LIST/GRID strip idiom** (`kol-helper-12`,
  1px tracking, `text-fg-96` active / `text-fg-32` rest) instead of `Tag` chips, with
  the group label inline on the same line. This supersedes 0.1.1's `size="sm"` chip
  fix: there are no chips here now, and the `Tag` import is gone.
- `TabStrip`: `value` accepts a **`Set`** for a multi-select strip, alongside the
  scalar single-select form. Filter values needed per-value active state; copying the
  active/rest classes into a second component is the drift that produced the two
  divergent shells this package was built to end.

**No auto-casing was added.** The ruling asked for values styled like `LIST`/`GRID`;
those render uppercase because the consumer _authors_ them uppercase. `text-transform`
stays off per the DS law: a consumer wanting uppercase tag values authors them so.

## 0.1.1: 2026-08-15

First adoption-QA round from kol-monitor (`ShellHeaderFilterRefinements`), three
corrections, all in shell files with no consumer seam to fix them:

- `PageHeader`: the h1's 8px gap to the subtitle, dropped when the component was
  recreated from monitor's local copy, restored **inline on the h1** rather than in
  `kol-heading-sm`: margin in a shared type class leaks estate-wide.
- `ContentFilters`: filter tag chips were hardcoded `size="md"`; they are dense
  chrome and now render `sm`.
- `ContentFilters`: the LIST/GRID layout toggle moved up to the divider row,
  right-aligned beside the count. It previously rendered after the collapsible
  filter block, so expanding a group pushed it down the page. Filter groups stay
  below the divider in left-aligned columns: that layout is now the contract.

## 0.1.0: 2026-08-14

- Initial release: the application shell set lifted from the hand-copied twins in
  kol-monitor and kol-mirror (AppShellSet lobby brief): `AppShell` + `NavRail` +
  `useNavHidden`, `PageShell`/`PageBleed`, `PageHeader`, `ContentFilters`, `TabStrip`,
  `GridCard`, `SettingsScaffold`/`SettingsSection`/`LabelRow`, `WalkthroughPanel`,
  `ShortcutsOverlay`, `Logomark`. Router-agnostic (`currentPath` + `onNavigate`);
  icons via the `iconComponent` seam; chrome in kol-theme ≥0.41.0
  (`kol-components-shell.css`).
- Shipped drift from the source repos fixed on recreation: the shared dead `ViewToggle`
  import, the `GridCard` hardcoded white `borderTop` (light-theme bug in both apps) →
  `border-fg-04`, monitor's list-detail `text-transform: capitalize` and the strips'
  `uppercase` (no auto-casing law), the rail's raw `z-70` → `--kol-z-sticky`, and the
  2026-08-12 active-wash ruling carried natively via `aria-current="page"` so both
  consumers delete their overrides.
