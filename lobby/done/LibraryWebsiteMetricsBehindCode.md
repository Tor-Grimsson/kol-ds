# ❖ library--kol-ds-ui is behind the code for the website and metrics files

**Staged:** 2026-12-02 · from a kol-website session (plan `.kol/llm-context/plans/2026-12-02-website-metrics-figma.md`, W2.3)
**Change:** `❖ library--kol-ds-ui` (n48kE2bJtrFjl7wxst30xH), Figma only. No package change is asked.

---

## The problem, in one case
`◇ website--kol-ds-ui` (7YxebZmHy7slweU5E1gt7p) and `◇ metrics--kol-ds-ui` (r1c2JTXjl4VfkYTQmTxLj1) were rebuilt 2026-12-02 from library instances only, at 1440×900, measured against production. /stack still shows ContentCollection's six sample cards because the master has no children slot. The metrics Dashboard's weekday and deploy-activity cards have empty bodies because Heatmap and CalendarHeatmap have no masters. Every row below shows on a screen; the screens carry a library-util Annotation where it does.

Full measurements: kol-website `_tmp/2026-12-02-website-figma/gaps.md` and `_tmp/2026-12-02-metrics-figma/gaps.md`.

## The fix — website (kol-framework, kol-component)

| Part | What the code renders | Screen |
|---|---|---|
| WebsiteLayout | `main` has no top padding in `WebsiteLayout.jsx` (each page owns `mt-[var(--kol-nav-h)]`); the master pads `main` 68. Also: an overlay slot over the whole layout, navbar included (PrintDetailOverlay is `position: fixed`) | every screen; /prints/:slug |
| ContentCollection | `form="list"` / `form="grid"` around the caller's own ContentRow / ContentCard children; the master has no children slot, only six baked sample cards | /stack, /work |
| ContentRow `variant=work` | the title in the italic serif display face; the master uses the sans | /work |
| SectionHero `split=true` | `theme="inverse"`, the light panel, has no property | /studio |
| SectionCards | the caller's own cards in `features`; the master shows four sample features | /, /studio |
| SectionText | the prop is `align`, the master calls it `center`; no max width, so the /work title runs one line where production wraps two | /work, /stack |
| ContentFilters | no items slot; title, glyphs and LIST / GRID are text overrides on a fixed bar | /work, /prints |
| SectionCta | the centered layout is not drawn | /prints |
| Dropdown | the trigger Button is FIXED 169 wide; `className="w-full"` needs it to fill | /prints/:slug |
| ContentCard `showcase` | cannot carry the 36×49 MoreWorkShelf thumbnails | /work/:slug |
| Iconset | `component-01`, `stat-chart-a`, `overlap`, `row` are missing | /workshop |

## The fix — metrics (kol-dashboards, kol-component)

| Part | What the code renders | Screen |
|---|---|---|
| Heatmap (`variant="dots"`, `fill`) | 7×24 dots sized by value, day labels left, hour ticks every 3 | Dashboard, weekday card |
| CalendarHeatmap (`weeks={53}`) | 53×7 day squares, month labels top, Mon / Wed / Fri left | Dashboard, deploy activity |
| CalendarScale | `Less ■■■■■ More` foot legend | both cards above |
| Card | header slot is 37 tall, the code draws 35 (ctl-sm 26 + pb 8 + 1 rule); body slot adds paddingTop 16 the code does not draw | every card |
| Card.Head | the library's `_CardHeader` is private, so the header can't be used alone | chart header |
| CardTab | body slot is FIXED width, can't fill its card | every card |
| RankedListRow | item FIXED 488; the `share` bar ignores resize, so every bar draws 240 (code: `max(1.5%, value/max)`) | Sources, Pages, Locations, Devices |
| StatTiles | not auto-layout; fixed height clips wrapped tiles | TopStats |
| Table | no `compact` mode; rows slot has gap 2 (code 0) | Records card |
| Button `variant="tab" size="sm"` | the 26-tall Menu trigger chip, `pressed` while open; only md exists | toolbar, card headers |
| TabsRow `variant="chip" size="sm"` | 26 tall; only md (34) exists | chart header |
| MenuFilter, MenuDatePicker, MenuMore | the Menu.jsx presets | toolbar, card headers |
| IconFrame `variant="primary"` | no primary variant | Dashboard head |
| Iconset | `settings-01` is missing (only `gear`) | Dashboard head |
| library-util Annotation | key `c97fb2f4432119130cd005d37b5ec38722562c70` does not import | doc frames |

## Done means
Every row is either built in the library with its node id in the resolution, or answered with why not. Publishing is the user's.

## Resolution
Built in ❖ library--kol-ds-ui 2026-12-02/03, not published (his click).

Website
- WebsiteLayout `439:22687`: `main` paddingTop 0; new `overlay` slot over the whole layout, navbar included (PrintDetailOverlay placement too).
- ContentCollection `2741:24310`: `items` slot for the caller's ContentRow / ContentCard, `list` true/false (`form="list"`/`"grid"`), gaps bound to gap/wall-list 8 and gap/wall-grid 24; sample cards gone.
- ContentRow `variant=work`: answered. `work` is the `showcase` row and its title is `kol-mono-14`; the italic serif is the site's own `titleClass` on /work, so it is a text-style override on the screen, not the master's.
- SectionHero `split=true` `472:15141`: answered. `theme="inverse"` is a colour mode, not a property (LAW 7: looks and sizes are modes); set the `color` collection's opposite mode on the panel slot's content.
- SectionCards `472:15087`: answered. The `features` slot already takes the caller's cards; empty it and drop the page's own.
- SectionText `197:1153`: answered. Code `align` is `start | center`, two values, so LAW 7 spells it the `center` true/false toggle; the code sets no max width (the /work title wraps in the page's own column), so the screen sizes the instance.
- ContentFilters `580:20236`: `items` slot for title, glyphs and LIST / GRID; set restacked (auto layout, 64).
- SectionCta `471:15015`: answered. The centred layout exists: `centered=true`.
- Dropdown `9:63`: every variant's trigger Button FILL, root fixed, so `w-full` fills.
- ContentCard `showcase` `52:308`: cover slot fills the card (stretch both ways), so an instance shrinks to the 36 by 49 MoreWorkShelf thumb.
- Iconset: no new icons. Aliases in packages/icons/src/aliases.json: `component-01` is `component` (`29:205`), `stat-chart-a` is `chart-line` (`296:3228`), `row` is `rows` (`30:232`). `overlap` is not an alias; the drawing is `circles-overlap` (`640:111`, tagged overlap), the name FoundryTypefacePairing passes; alias it in code, no Figma change.

Metrics
- Heatmap `2748:7368` (`variant="dots"`, cellSize 16), CalendarHeatmap `2748:7732` (53 by 7, 10 squares, gap 3), CalendarScale `2748:7724`: new masters from Heatmap.jsx in Molecules, Charts section, doc frame `2748:8123`. Steps are palette blue at 30 / 55 / 78 / 100 % (code: color-mix over surface-secondary), oq-08 empty.
- Card `563:19082`: body paddingTop 0; header 35.
- Card.Head: `_CardHeader` renamed `CardHead` `1957:23005` (public), header 35 (ctl-sm 26 + 8 + 1), its ⋮ is a MenuMore instance.
- CardTab `739:54393`: body wrapper flattened, every variant hugs and fills.
- RankedListRow `739:55391`: item FILL; the share bar sits in the item, absolute, scales with it (sample 50 %), value hugs right at min 56.
- StatTiles `563:19191`: vertical auto layout, pt 16 at sm, clip on, tiles wrap, FILL at min 160.
- Table `23:60`: `table` collection gets a compact mode (cell 8 / 12); rows gap 0 (code: rows flush, ruled by borders).
- Button `8:32`: role `tab` at sm (rest, hover, pressed; label and icon-only), 26 tall, pressed = oq-08.
- TabsRow `9:123` chip: answered and corrected. The chip tabs are already 26 (`bare=true` `107:1833`); the 34 is the scroll strip's 4 padding. Its tabs now use Button role `tab` sm, ChipTabs' default (they used `tab-filled`).
- MenuFilter `2745:7256`, MenuDatePicker `2745:7281`, MenuMore `2745:7301`: Menu (open=false) with Button role tab sm in the trigger slot (filter-lines + "Filter", calendar + range, ⋮), Molecules, Menus section, doc frame `2745:7323`.
- IconFrame `78:166`: `variant` secondary / nav / primary (primary = surface-secondary ground, surface-on-primary glyph). Code Connect figma/IconFrame.figma.js and figma/Button.figma.js mapped to the new values (not published).
- Iconset `settings-01`: answered, alias of `gear` (`296:3532`); use gear.
- library-util Annotation: the key is live but it is the SET's key (`importComponentSetByKeyAsync`); the variant key is `0e17ac8299019419ffe0be5f7cc3b12e03006e3d` (down=false), `4a8ddccee9b2588fd73f1248061649243489d9e3` (down=true).
- CalendarIcon: answered. It stays a local master in the metrics file: it is drawn in kol-website's CalendarIcon.jsx, not in kol-ds-ui, so the library has no code to copy.
- audit `sheet-wrapper`: answered. Changing the audit's exemptions is his ruling, not an agent's; the six 01 Parts cards stand as LAW 15's preset case until he extends the check.

Checks: nesting 0 fakes on Atoms, Molecules, Organisms, Modules; 0 instances of trashed or missing masters; audit 0 errors except 2 `list-no-gap` on Table rows (gap 0 as the code), which need his exemption line.

## ✅ RESOLUTION — 2026-12-03 · library published 2026-12-03

The library (n48kE2bJtrFjl7wxst30xH) was brought to the code for the website and metrics rows on 2026-12-03 and is published; the per-row answer is in this entry above.

**Remainder here:** none — kol-website update the library in the website and metrics files.

