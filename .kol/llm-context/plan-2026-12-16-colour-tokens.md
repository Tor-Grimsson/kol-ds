# Plan — Colour tokens: a few base colours, every role pointing at one

**Raised:** 2026-12-16, the user, in the Figma library's variables. Points verbatim: *"the tokens/variables look like a mess.. a bunch of stash and _retired -- and 585 in kol-color.. thats insane"*, *"most of its just one color groups, and nothing is connected to a BASE color like blue"*, *"wtf is yellow ink orange ink? why does that need definition?"*, *"these kind of variable DUMPs dont help me like at all"*, *"ok so the problem is the code? lets just focus on that then first, figma comes after"*, *"this is a real problem, when i see yellow and blue accents at the same time bleeding through, there should only be one accent"*.
**Status:** built and published 2026-12-16 (kol-theme 0.292.0, kol-component 0.453.0, kol-framework 0.87.0). Brand files retired 2026-12-16 (kol-theme 0.294.0, kol-framework 0.88.0). Open: Figma (PARKED).
**Order:** W1, W2, W3, W4, W5. No stop between them; the publish waits on his yes. Figma (the variables, the Sets page) is a later plan.
**Follow-up:** plan-2026-12-16-colour-cut, which lowers the count this plan left at 675.
**Shape:** W › phase › list.
**Laws carried:** the code is the truth; Figma copies the code; nothing deleted (retired names keep an alias where they shipped, R5); gates once, on his yes; never touch user-facing text; a theme is values only (ARCHITECTURE, themes); parts name roles, never steps (`scripts/validate-colour-roles.mjs`); one accent per theme (his ruling 2026-12-16, which ends the second accent of 2026-11-28, ticket KolboxAccentBlueAndSecondary).
**How a phase closes:** on its measurable acceptance line.

## The cause

The themes have no base colours: each types its own hexes, and the only ramps in KOL are the brand's. Counted 2026-12-16 from the CSS, comments left out:
- 627 colour tokens across kol-theme and the brand layer. 184 of them are three ladders of one ink at set strengths (`kol-opacity.css`, `kol-opaque.css`, `kol-inverse-aliases.css`).
- `kol-color-ramps.css` holds the brand ramps: seven hues and a cream at five steps, and a grey at ten. `kol-base-tokens.css` holds a second grey, `--kol-neutral-*`.
- `kol-color.css`, where every theme is written, has no base to point at. It types 213 hexes, 89 different ones. `--kol-palette-teal` is typed `#49a0a2`, which is `teal-300`.
- So there are three unrelated blues: the ramp's, the palette's (`#3740D3`) and the accent's (`#0d99ff`, `#0c8ce9`). The accent's blue is in no ramp.
- Yellow and blue show together because five places set an accent beside the theme's own: the second accent (`--kol-accent-secondary`), the brand layer, the editor's teal, the markdown page and the inline control. W1 lists them.
- Kolbox dark and folio dark are each written twice, once for the attribute and once for the system's dark setting.
- The tile inks (`--kol-palette-yellow-ink` and its kind) are one rule, black or white by the tile's lightness, written out per colour.

## W1 — One accent per theme

The accent is blue in light, dark and kolbox, and green in folio. A brand that wants another sets that one accent and nothing beside it. Status colours and the tile palette are not accents and stay.

### 1.1 — The second accent goes ✅ built 2026-12-16
- Measured: 0 `accent="secondary"` in `packages/*/src`; 24 parts lose the prop; kolbox `--kol-accent-secondary` computes to the accent (`#0d99ff` light, `#0c8ce9` dark), was rust and yellow.
- The `--kol-accent-secondary` family points at the primary in every theme, as an alias for the names that shipped. The kolbox yellow and rust values and the `[data-accent="secondary"]` rule go.
- The `accent` prop leaves the parts that take it (Button, Menu, Slider, TabsRow and the rest). The only callers are KOL's own stars.
- Stars draw the theme's accent: `ContentCard`, `FolderCard`, `FileTable`, `MobileFileRow`. `RailRecipe`'s numbers take the ink.

### 1.2 — Nothing sets an accent beside the theme's ✅ built 2026-12-16
- Measured (`_local/retired/407-theme-css-versions/276-colour-w1/check.mjs`): 43 tokens and 4 scoped values in 12 scenes (six themes, brand layer on and off), 0 outside the accent, a mix of it or a neutral; kolbox selected and its ink read `229,244,255` `0,123,229` light and `57,67,96` `124,196,248` dark, same as before, brand layer on or off.
- `kol-brand-color.css` (kol-framework) sets the accent to yellow and its second to red over the theme. Both lines leave; yellow stays a brand colour in the ramp.
- `.kol-design-editor` sets kolbox's accent to teal `#458488` (`kol-components-organisms.css:1101`). It takes the theme's.
- The markdown page (`.kol-sheet`) and the lit inline control are typed yellow and orange. Both take the theme's accent.
- The selected row (`--kol-ui-selected` and its ink) is a typed blue in every theme. It is mixed from the accent, so a green or a brand accent never sits beside a blue row.

Acceptance: in light, dark, kolbox and folio, every token named accent, selected, focus or link computes to the theme's one accent, a mix of it, or a neutral, with the brand layer loaded and without; `accent="secondary"` is found nowhere in `packages/*/src`; the blue row in kolbox computes to the same value as today.

## W2 — What each colour is for — read only

### 2.1 — The working list ✅ built 2026-12-16
- Measured (`_local/retired/407-theme-css-versions/277-colour-tokens/tokens.md`): 620 colour tokens (107 theme roles, 50 brand ramp, 203 ladder, 22 reader, 238 component); 22 unread, 338 read only inside kol-theme CSS; 38 groups of duplicates (82 tokens); 175 tokens type a raw value (351 declarations); bases per hue across the six themes: grey 34, green 8, red 8, blue 6, yellow 6, orange 3, cream 3, purple 3, teal 2.
- Every colour token with its value in each theme: light, dark, kolbox light and dark, folio light and dark, and the brand layer. The reader's own palettes are listed apart.
- Who reads each one, across the estate's source. Names built in code (`palette-${tone}-ink` in `IconFrame`, `Tag`) are traced by hand, since a search for the full name misses them.
- Starts from what exists: `docs/documentation/01-foundations/11-color-lookup.md` (generated) and `scripts/extract-tokens.mjs`.
- It is the agent's working file, in `_local/tmp/NNN-colour-tokens/`. He is not asked to read it.

### 2.2 — The one picture ✅ built 2026-12-16
- Measured: 79 roles in each panel; kolbox dark 54 joined and 25 apart, kolbox light 61 and 18, default light 52 and 27, default dark 51 and 28 (`_local/trash/_media/screenshots/001-before-888/397-colour-roles.png`, `398-colour-roles-default.png`).
- One image in `_local/screenshots/`: the base colours on the left, each role on the right joined to its base, kolbox dark and light. A role with no base is drawn apart. No ladders, no component variables.

Acceptance: every colour token has one row with a reader count; the picture holds every role of `kol-color.css` in kolbox, each joined to a base or marked as having none.

## W3 — Base colours, and every role pointing at one

Kolbox is a theme at the same level as default: both fill the same names, `--kol-palette-*` among them, with their own values. No theme has brand colours.

### 3.1 — One set of bases ✅ built 2026-12-16
- Measured: 92 bases in `packages/theme/kol-color-bases.css` (default 40, kolbox 40, folio 12), `--kol-base-<theme>-<hue>-<step>`, step the OKLCH lightness × 1000; `--kol-neutral-*` are 12 deprecated aliases; `--grey-*` stays in the brand ramps for W4 (no theme reads it, and `kol-color-ramps.css` was not to be touched).
- Decided from W2's count (no rounding allowed, 34 distinct greys): each theme (default, kolbox, folio) has its own base set, named by the hue the role names (`palette-purple` is that theme's purple whatever its measured hue). A theme is its bases plus the roles pointing at them.
- KOL's bases are a ramp per hue and one grey, made of the values the themes draw today, the accent's blue among them. No value is invented and none is rounded to another.
- Each theme's greys are one ramp in that theme's set; `--grey-*` and `--kol-neutral-*` keep their names as aliases.

### 3.2 — Roles point at bases ✅ built 2026-12-16
- Measured (`_local/retired/407-theme-css-versions/278-colour-w3/snapshot.mjs`): 1,857 tokens in 36 scenes (six themes three ways, brand layer on and off), 66,720 of 66,852 readings identical, 108 the same black written `oklch(0 0 0)`, 24 the kolbox yellow and orange ink names resolving where they were unset; `kol-color.css` types 0 hexes outside the reader's palettes. The dark themes stay written twice: plain CSS cannot join an attribute and a media query in one rule, and `light-dark()` holds colours only.
- Accent, surface, line, status and palette name a base in each theme. A theme types no hex.
- Each theme is written once, not a second time for the system's dark setting, if CSS allows it with the same result; otherwise one source generates both.
- The ladders stay as they are.

### 3.3 — The tile inks go ✅ built 2026-12-16
- Measured: 396 of 396 tile inks the same (11 colours, 36 scenes). One rule on `.kol-icon-frame--color` (fill lightness over `--kol-palette-ink-cut`, 0.67, takes the dark ink); kolbox dark sets the cut 0 and the floor `#212121` and keeps three hand picks no lightness rule gives (blue white at 0.627 beside brown dark at 0.610; magenta and light-gray `#000`).
- A tile's ink is worked out from its colour by one rule. The per-colour ink names keep an alias.

Acceptance: `kol-color.css` types 0 hexes outside the bases and the reader's palettes; every role computes to the same value in every theme before and after W3, read by script; a tile's ink is the same black or white as before on every palette colour.

### 3.4 — Close the two gaps 3.1 to 3.3 left ✅ built 2026-12-16
- Measured (`_local/retired/407-theme-css-versions/280-colour-3-4/`): 0 per-colour ink overrides in any theme; kolbox dark's 11 tiles all draw the higher-contrast ink (blue, magenta and light-gray now `#212121`, were white, black, black); 18 tile readings changed, all those three in the six kolbox dark scenes; 70,188 of 70,236 token readings identical, the 48 others `--kol-palette-blue-ink` (new deprecated alias) and kolbox dark's three ink names. 23 tiles in default, folio and kolbox light draw white where WCAG 2 picks black (`picks-after.txt`), left as they are: flipping them is outside his ok.
- Dark written once: not every app sets `data-theme` (showcase, folio, metric, tools, kol-chess and brand stamp it only from a saved choice; `useTheme().clear()` removes it), so the copies stay and `scripts/generate-scheme-copies.mjs` writes them (14 blocks, 9 files), run by `pnpm lookups`, checked by the `scheme-copies` gate.
- Tile ink: one formula on the tile's lightness in every theme, with kolbox dark set to always dark; no hand picks. Three kolbox dark tiles change, blue, magenta and light grey (his "ok", 2026-12-16).
- Dark themes written once: if every KOL app sets `data-theme` itself, the `prefers-color-scheme` copies retire; if any app leaves it to the system, the theme is written once and a script generates the copy.

Acceptance: 0 per-colour ink overrides in any theme; every tile's ink comes from the one formula, and no tile outside kolbox dark changes (corrected 2026-12-16: the 23 that WCAG 2 would turn black stay white); no theme block is hand-written twice; every other colour unchanged by the W3 snapshot script.

## W4 — Brand colours leave KOL

*"are brand colors defined in ds? because we dont need that, that can be ported to kol-branding? right?"* (2026-12-16)

### 4.1 — KOL reads no brand colour ✅ built 2026-12-16
- Measured: 0 reads of `--kol-color-<hue>-<n>`, `--grey-<n>` or `*-kol-<hue>-<n>` in `packages/` outside the two leaving files; kol-theme roles 66,852 of 66,852 readings the same as after W3 (`_local/trash/_media/279-colour-w4/`). Chess's marks and sideline read `--kol-palette-yellow`, the docs callout's rule `--kol-accent-primary`, WindowSwatches' AC palette `--kol-palette-*` and their lights, the showcase's colour and tokens pages, palette block and ramp previews the bases and the palette, media-fixture's deck its own grey hexes. The dated open-questions page (2026-09-30) is left as written; the showcase's tune-red section and `RampTuner` went to `_local/retired/233-brand-readers/`.
- KOL's own files that use a brand step take a theme colour. `kol-typography.css`, `kol-components-atoms.css`, the workshop and chess sheets and the showcase's colour page are the readers.

### 4.2 — Their new home ✅ built 2026-12-16, retired with all three tickets closed ✅ built 2026-12-16
- Measured: `kol-brand-color.css` and the ramps' two blocks carry `@deprecated 2026-12-16`, with two rows in `04-retirements.md`; tickets `BrandColoursHome-branding`, `ColourOwnSwatches-fxr`, `ColourOwnValues-website` filed (entry, Queue and History rows there, outbox stub and row here). Chess, metric and folio dropped their imports of the brand sheet and the handback (3.4 run, 2026-12-16); nothing they load reads `--kol-font-family-heading`, so no line moved into their CSS.
- `kol-brand-color.css` and the brand ramps go to kol-branding's `kol-brand`, which lists the same values, by ticket. No app imports them for its interface.
- kol-fxr drops its import and ships no brand swatches: *"fxr shouldnt even have anything saved I just realised, I should save my own, as a user."* (2026-12-16). The built-in ones in Pattern and Palette (`modes/pattern/state.jsx`, `modes/palette/pools.js`, `properties/Pattern.jsx`) go, and the user's saved ones take their place.
- The palette generator works on hex values the user sets, and reads no CSS: *"it should just work with hex, user sets it, not css in the background"* (2026-12-16). `pools.js` and its `resolveCssVar` reads go.
- A new pattern starts in a neutral ink and ground. A file saved earlier with a brand token name is read as its hex, so it opens looking the same.
- kol-website's live site uses none. The `web-cli` experiments and the brand page in `record` hold theirs as content, the same way.
- KOL's copies stay, marked as leaving, until those tickets close; then they retire to `_local/retired/`.

Acceptance: 0 reads of a brand step in `packages/*` outside the two leaving files; tickets filed to kol-branding, kol-fxr and kol-website.

## W5 — Ship

- Docs: `02-color.md`, the generated lookup, changelogs, the retirements table. The full validate once, then the publish on his yes.

Acceptance: all gates clean; the published versions are in `02-shipped-packages.md`.

## PARKED

- Figma after the code settles, as its own plan: the variables (585 in kol-color, `_stash` and `_retired` among them), the Sets page (`2026-11-08`, 18 parts "not drawn"), and the mono text styles still on JetBrains Mono.
- Figma's `accent/secondary` family, `editor/accent-primary` and `sheet/accent` go with the code's, in that plan.
- kol-fxr's folder star (`src/editor/pages/Home.jsx:557`) names the second accent itself. The alias turns it blue; a ticket takes the name out.
