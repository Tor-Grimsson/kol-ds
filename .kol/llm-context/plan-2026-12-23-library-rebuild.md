# Plan — The library, rebuilt in a new file

**Raised:** 2026-12-23, him, on two pictures of the old library's Variables panel (39 collections). Points verbatim: P1 "how did we end up with this clusterfuck of variable collections and groups?" P2 "I want as simple file as possible, I cant stand thse happhazard illogical generated collections and groups based on nothing." P3 "what is the bare minimum we need of variable collections and group? and keep in mind kolbox is the only style we are building with" P4 "first youd create the variables? then we'd bring in the assets from the other file?" On the first build, same day: P5 "in primitives whats with the names 168-961? and why 2 blue 2 green and 2 yellow?" P6 "why connect FFFFFF and 000000 bare instead of primitives? why oq connect only some primitives?" P7 "why is that ramp, which is the base of all the type styles, being ommited?" P8 "spacing whats with the names" and "whats with the 49 in layout?" P9 "cream color EBDBB2?? its out of line."
**Status:** W1 (but 1.7) and W2 built 2026-12-23, as `docs/operations/10-figma/08-variables.md` states it; where a phase below differs from that doc (see-through steps are not primitives, a `shadow` group exists, icon names), the doc wins. Open: 1.7 (423 unmapped), W3, W4. Split by step on his word 2026-12-23 ("I want each step to be a plan"): the next step is `plan-2026-12-23-style-pages.md`, the atoms follow as their own plan, and W3 and W4 here are not built from this file.
**Shape:** W › phase › list.
**End state, for his review:** `docs/operations/10-figma/08-variables.md`.
**Files:** new `pkH8n7uJB7rIZltD92GtFk` (❖ kol-ds-ui--library-rebuild). Old `n48kE2bJtrFjl7wxst30xH`. Standards: `docs/documentation/06-research/13-figma-variable-collections.md`.
**Laws carried:** the code is the truth (kol-theme, kolbox skin, dark and light); the KOL Figma law; kolbox only, no classic mode, value or master; five collections and no sixth, no new group, without his yes; nothing is deleted from the old file; he publishes, never an agent; one Figma agent at a time, in the background.
**How a phase closes:** on its measurable acceptance line. One look and one audit when the plan closes.

## The cause

Collections were made one at a time, each to solve the part in front of the agent, with no list they had to fit. So W1 is the list, agreed first, and every later phase is checked against it.

## W1 — The variables (P3, P4)

### 1.1 — The list — ✅ built 2026-12-23 (155 variables; 580 old variables read, 150 mapped, 12 to properties, 418 unmapped with 13,638 readers, listed in `_local/retired/412-figma-work/479-library-rebuild/map.json`) — TALK: the 418
- Every variable the new file will hold, read from the code's kolbox values: collection, group, name, the value per mode, its code name and its scope. Written to `_local/retired/412-figma-work/479-library-rebuild/variables.md`, one line a variable.
- The five collections: `primitives` (one mode, hidden), `color` (dark, light: surface, fg, oq, accent, status, ui, focus), `size` (xs, sm, md, lg: ctl), `type` (one mode: font, ramp, weight), `spacing` (one mode: space, radius, layout).
- Beside it `map.json`: each old variable a master reads today, and the new one it becomes. An old variable with no new one is listed with its readers, not guessed.
- Tone and icon size become component properties; the list names each part this touches.
- **Acceptance:** his yes on the list. Every line has a code name; 0 old variables read by a kept master are missing from the map.

### 1.2 — Built — ✅ built 2026-12-23 (5 collections, 155 variables, 0 on ALL_SCOPES, read back from the file)
- The five collections made in the new file from the list, exactly. Scopes set on every variable, code syntax set, primitives hidden from publishing with empty scopes.
- **Acceptance:** a script count of collections, groups and variables equals the list; 0 variables on `ALL_SCOPES`; every value equals the code's computed value in dark and light.

### 1.3 — Plain names; the code's name stays in code syntax (P5, P8)
- The cause of 1.3 to 1.6: 1.2 copied the code's token names into Figma. A Figma name says what the thing is; the code name lives only in the WEB code syntax field.
- `primitives` holds `white`, `black`, the hues numbered light to dark in hundreds (`blue/100` to `blue/400`, `red/100`, `red/200`, and so on) and their see-through steps. No greys (his ruling 2026-12-23: "greys yes drop the primitives").
- `spacing`: the name is the pixel value (`space/4`, `space/8`, `radius/4`; `radius/full` stays). `layout/rail-docked-collapsed` becomes `rail-folded`, value 49 as the code.
- **Acceptance:** 0 grey primitives; 0 names holding a lightness number, a `0-25` style fraction or a `kolbox-` prefix; every variable still has its WEB code syntax.

### 1.4 — Everything in `color` is an alias (P6)
- A grey holds its own value in `color`: the surfaces, `ui/field`, `ui/field-strong` and all 16 `oq` steps (the hex the same `fg` step makes on `surface/primary`). None points at a primitive.
- Everything else points at a primitive: `fg` at `white/NN` and `black/NN`, `accent` and `status` at the hues and their tints. Figma cannot set opacity on an alias, so each see-through step is its own primitive.
- **Acceptance:** in `color`, every raw value is an opaque grey and every other value is an alias, both modes, read by script; every resolved value equals the code's computed value.

### 1.5 — The ramp is the ramp (P7)
- `type` is `font` (sans Inter, mono TG Rot Mono, the two kolbox uses) and `ramp`: the code's 48 steps, D1 to D6, H1 to H6, T1 to T12, U1 to U12, L1 to L12, one size variable each (`ramp/T5`). Line height, weight and tracking are set in the text styles (his ruling 2026-12-23). The `weight` group and every invented name leave.
- In the code first: `ui/document` 13 becomes 14 and `ui/brand` 15 becomes 16, so both sit on the ramp (his yes 2026-12-23); kol-theme CHANGELOG line.
- The old library's `typography/ramp/size/*` variables map onto these in `map.json`.
- **Acceptance:** 50 variables in `type`; 48 ramp sizes equal to the code's; 0 `--kol-ui-*-text` size in the code off the ramp.

### 1.6 — The cream leaves the code (P9)
- `--kol-base-kolbox-grey-894` is `#ebdbb2`, the kolbox dark inverse surface (`kol-color-bases.css` 51, read by `kol-color.css` 156 and 212). It becomes `#e6e6e6`, the grey beside it; kol-theme CHANGELOG line; published on his word.
- **Acceptance:** 0 `ebdbb2` in `packages/theme`; `surface/inverse` dark reads `#e6e6e6` in the file.

### 1.7 — The rest of the 418 — TALK
- After 1.5 the unmapped list is counted again. What is left: one with a code token is added under an existing group, one with no code token becomes a plain value on its master. His yes per group of the list, before W3.
- **Acceptance:** `map.json` has 0 `unmapped`.

## W2 — The styles

### 2.1 — Text and effect styles — ✅ built 2026-12-23 (16 text styles, four properties bound each; 10 effect styles, dark and light apart)
- Text styles made from the code's kolbox type classes, each bound to `type` variables. Effect styles from the code's shadows.
- A name map from the old styles to the new, in the same folder.
- **Acceptance:** style count equals the list from code; every text style has font, size, line height and weight bound, 0 raw.

### 2.2 — Styles point at ramp steps (P7)
- Each text style binds its size to one ramp step and its font to `font`. Line height, weight and tracking are the style's own values, copied from the code.
- **Acceptance:** 16 of 16 text styles with size bound to `ramp/*` and font bound; each renders at the code's computed size, line height and weight.

## W3 — The assets come over (P4)

### 3.1 — The test: one page
- He duplicates the old file first, as the archive. Then he cuts the Iconset page's contents and pastes them into the new file (an agent cannot move nodes between files); both files are published.
- **Acceptance:** an instance of a moved icon in fxr's file (`uaSKxmR49yOgWg9c3fTwpi`) still links, now to the new file; 0 unlinked instances there. If it fails, the plan stops here and the move is re-planned.

### 3.2 — The masters, tier by tier
- Same move, his hand, in nesting order: Atoms, Molecules, Organisms, Modules, Utilities, Charts, Files, Workbox. `_trash` and `_stash` stay in the old file.
- After each page an agent rebinds it: every variable binding by `map.json`, every style by the style map, explicit modes re-set on the `size` and `color` collections.
- **Acceptance, per page:** 0 bindings to a variable or style of the old file; 0 unlinked instances; each master's width and height within 1px of the old file's.

### 3.3 — Tone and icon size as properties
- The parts 1.1 names get the property, with the values the old modes had; instances that set a mode get the property set to match.
- **Acceptance:** 0 instances changed colour or size against the old file, read by script on every master page.

### 3.4 — The screens
- `Screens — kolbox` (54 frames) and Folio moved and rebound the same way.
- **Acceptance:** 54 of 54 frames present at 1440×900; 0 old bindings; audit 0 errors.

## W4 — The other files follow

### 4.1 — The old file's leftovers
- A count of what in the old file is still published. What a consumer still reads is listed for him; nothing is removed.
- **Acceptance:** the list exists; 0 masters left in the old file that a consumer file links to.

### 4.2 — Consumers
- fxr's file, kol-branding's and util: bindings to the old file's variables rebound by `map.json`, one ticket per repo that owns a file.
- **Acceptance:** 0 bindings to the old library in each file.

### 4.3 — The docs and the skill
- The kol-figma skill, the agent definition and `docs/operations/10-figma/` name the new file key and the five collections as the whole list.
- **Acceptance:** 0 mentions of the old key as the live library.
