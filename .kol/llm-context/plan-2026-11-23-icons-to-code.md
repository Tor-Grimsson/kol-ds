# Plan — The iconset's icons into the code

**Raised:** 2026-11-23, the user. Points verbatim: "I need the icons to the code. how are we doing that?", "ok whats the plan then".
**Status:** 🏁 CLOSED 2026-11-28. W1 to W18 built and published (`@kolkrabbi/kol-icons@0.74.1`); leftovers parked at `backlog/2026-11-28-icons-parked.md`; milestone `session-log/2026-11-28-MILESTONE-icons-to-code.md`. Earlier status, for the record: Editor (2026-11-23), Signal (W4–W7, 2026-11-27) and the Interface first pass (W8, 2026-11-28) built in Figma and code, unpublished. Open: W9, his Interface review round (54 points, waiting on his go), then publish.
**Shape:** W › phase › list.
**Laws carried:** the recipe is `docs/operations/10-figma/04-icon-export.md`, followed step for step; Figma is read only, nothing in the iconset file changes; names stay as they are; a removed file goes to `_tmp/`, never deleted; nothing publishes without his word; one check at the end.
**How a phase closes:** measurable acceptance line first, then the icon gates green, then the changed icons seen at 24, old beside new, in an artifact.

## W1 — Export, write, check

### 1.1 — Export the Icons page (step 1 and 2 of the doc)

- One plugin read of the `Icons` page in `Lud0oSRKPTyHvT9MDVIczN`: every icon component whose children are all base instances, `exportAsync({ format: 'SVG_STRING' })`, one `name=<svg body>` line each, in the doc's short format.
- Saved to `_tmp/2026-11-23-icons-flat-export/figma-export.txt`. Icons whose children are not all base instances are listed by name, not exported.
- Keyline: before exporting, the same read lists every icon whose `Base/keyline` is visible anywhere in its tree (barrel had it on once). Any hit stops the run and goes to him; Figma is not edited from here. Each exported SVG keeps the 24×24 viewBox the keyline sets.

**Acceptance:** 0 icons with a visible `Base/keyline`, or the run stops; every exported line has `viewBox="0 0 24 24"`; 0 exported lines contain the keyline's drawing; the file has one line per exported icon; the exported count plus the listed count equals the number of icon components on the page (about 955: Interface 659, Signal 117, Editor 179).

### 1.2 — Dry run, then write (step 3)

- `node scripts/import-figma-icons.mjs <file> --dry` first: it reports which names have a file, which have none, and which would change.
- Then the real run. Old files are copied to `_tmp/2026-11-23-icons-flat-export/before/` by the script. Names with no file are skipped and listed for him; none is placed with `--new` without his word.

**Acceptance:** written count + skipped count = exported count; every written file has a copy in `before/`; 0 files deleted.

### 1.3 — Gates and the look (step 4)

- `pnpm validate:icon-tags`, `pnpm validate:icon-fills`, `pnpm validate:icon-duplicates`, `pnpm validate:icon-ink`.
- Whatever the gates flag is settled as the doc's "What to settle after a run" says (baseline `allowed` with the reason, `pairs` for two names that came out as one drawing). Nothing renamed.
- One artifact: every changed icon at 24, old (from `before/`) beside new, light and dark.

**Acceptance:** the four gates exit 0; the artifact shows every changed icon, and I have looked at all of it before he sees it.

### 1.4 — Publish — TALK

- `kol-icons` bump and npm publish, on his word only.

## Time

About an hour of work, one run, no agents: export, dry run, write, gates, the artifact.

## W2 — Editor review fixes — ✅ built 2026-11-23 (his points 2026-11-23, on the review page)

Points verbatim: a-framed "too tight", broom "line issue", fold-indicator "dont understand frame", quill-signature "bug", square-pen "too small and wrong thickness". Each fix is made in Figma at the part or output the icon comes from (never in the SVG file), then only these five are re-exported and written. The old drawing (`before/`) is the reference for size and position.

### 2.1 — a-framed: A too tight in its frame

- The A almost touches the frame. Give it the old file's room: A smaller inside the 16 frame, same gap on all sides as the old drawing.

**Acceptance:** the gap between the A and the frame's inner edge is equal on left, right, top and bottom and matches the old file to 0.5.

### 2.2 — broom: line issue

- The bristle and binding lines run into the body outline where the old ones stopped at it. Lines end on the outline, as in the old file.

**Acceptance:** no bristle or binding stroke crosses the body outline (0 intersections past an end).

### 2.3 — fold-indicator leaves the icon set (his ruling 2026-11-23: "it seems like an icon that isnt part of an icon set")

- It is the 4px corner marker of `SplitToolButton`, its only user. The button draws it itself (inline SVG, currentColor); the set file goes to `_tmp/`, its tags, cut and inventory rows go; in Figma the Icons page copy moves to `_trash` with a `_` name.

**Acceptance:** 0 files named fold-indicator in `packages/icons/src`; `SplitToolButton` renders the same corner marker without IconLoader; the icon checks clean.

### 2.4 — quill-signature: bug

- The quill's shaft stroke runs past the feather outline (the stray mark at the tip). The shaft ends inside the feather, as in the old file.

**Acceptance:** the shaft path ends inside the feather outline; nothing draws outside it.

### 2.5 — square-pen: pen too small, wrong thickness (his ruling: fix the shared mark)

- The pen came in as the 12 mark at 1.25 stroke, about 8 long. It goes back to the old pen: 1.5 stroke, old length and position across the square's corner.

**Acceptance:** every stroke in the icon is 1.5; the pen's length and position match the old file to 0.5.

### 2.6 — Re-export and write

- Export the five, write them with the script (`--set editor`, `--skip` nothing else), run the icon checks, republish the review page with these five on top.

**Acceptance:** five files written, 0 others changed; the icon checks clean.

## Time (W2)

About 45 minutes, me, no agents. Go given 2026-11-23.

**W2 run (2026-11-23):** broom handle, ferrule and body and the quill feather redrawn to the old geometry in their parts (used by nothing else); the a-framed A parts scaled to 80 percent about the centre; the shared Pencil-12 pen mark grown to 9.25 at 1.5 (line at 1.5); fold-indicator out of the set (file in `_tmp/2026-11-23-fold-indicator-out/`, drawn in `SplitToolButton`, Figma copy on `_trash`). Five Editor files written (a-framed, broom, quill-signature, square-pen, edit-selection); icon checks clean. Open: the pen mark also changed edit-square, edit-square-02, file-pen, notebook-pen and clipboard-pen-line in Figma; their code files update with the Interface run.

**W2 follow-up (his points 2026-11-23: spray-can "missing 'sprey'", wand-sparkles "name is magic-* so it sits with other wands"):** new part `Design/spray` (six instances of `Circle-small/point` at the old spray positions) in the Design form on its own `spray` switch, on only in spray-can; spray-can written. wand-sparkles renamed magic-wand-sparkles in Figma (icon, cell label, `Sparkle/output` variant) and code (file renamed, old name aliased in `aliases.json`, tags, cuts, inventory). Icon checks clean.

## W3 — Solid twins and an Editor page (his points 2026-11-23: "some are solid like boolean and bold, other should have solid counterpart like align", "I want a new page in figma only with the editor imports both solid and outline")

Rule (proposed, agreed "sure"): line is the default; icons that are fills by nature (booleans, bold) stay single; a `-solid` twin exists only where the interface needs an on state. First twins: the six align icons, which AlignmentGrid and SlideInspector use for the selected cell (the aliases to the outline icons, set earlier today, lost that state).

### 3.1 — Six align solid twins — ✅ built 2026-11-23

- In Figma, in the align row on Bases: filled parts for the align bars (one part per drawing, reused, never numbered copies), on their own switches; six new output variants `align-*-solid`; six icon components in the Editor section beside their outline twins.
- Export the six, write them to `kol-icon-set-editor/design/`, remove their six aliases from `aliases.json`, tags and cuts rows (cut `solid`), inventory.

**Acceptance:** 6 output variants, each 1 base instance, 0 loose vectors; each exports at 24×24 with 0 keyline paths and its bars filled; 6 files written; 0 `align-*-solid` entries in `aliases.json`; AlignmentGrid's selected cell draws the solid icon (a check reads the resolved name); icon checks clean.

### 3.2 — Page `Editor` in the iconset file — ✅ built 2026-11-23 (page 609:348; his simplification: icons as in code, solid beside its outline where a twin exists, no gap labels)

- New page `　　↳　Editor` after Icons, canvas #1E1E1E: one section, the Editor set exactly as it is in code (175 icons), grouped by its two folders (design, typography), in name order.
- Each icon is one cell: the outline icon and, beside it, its solid twin. An icon that is solid by nature sits in the solid column with the outline place left as a labelled gap; an icon with no twin leaves the solid place as a labelled gap. Every icon is an instance of its Icons-page component, never a copy; labels are ❖ library--util parts; no loose text.

**Acceptance:** the page holds 1 section; instance count = code's Editor file count (175 + 6 solid); every instance's main component is on the Icons page; every name label equals a file name in `kol-icon-set-editor`; 0 detached or loose vectors; every other page's node count unchanged.

### 3.3 — Renames — TALK

- The 20 renames and the flip family on the name list wait for his word; when applied, the Editor page labels follow (they read the component names).

## Time (W3)

3.1 about 45 minutes, 3.2 about 30 minutes, me, one look-check at the end of each.

**W3 run (2026-11-23):** Editor page built, 175 icons as instances of the Icons-page components plus the six solids beside their outlines. Solid twins = six new `Align/output` variants (`align-*-solid`) that reuse the outline parts with their bars filled by an override (no new drawings); six icon components beside their outline cells on Icons; six files written to `kol-icon-set-editor/design/`, their aliases removed, tags and cuts (solid) and inventory rows added. frequency moved to Signal as wave-pulse. Icon checks clean.

**W4 run (2026-11-23, his word: "whatever you need to do sure"):** the whole sorting table applied, Figma and code together. 18 renames (icon, cell, label, output variant; files renamed, old names aliased, tags, cuts and duplicate baseline carried). 5 merges (flip-transform → flip-frame, magnet-02 → magnet, ruler-02 → ruler, text-box → text-frame, color-palette → palette): icons and Editor-page cells to `_trash`, files to `_tmp/2026-11-23-icons-flat-export-r5/merged/`, old names aliased. paint-noise moved to Signal `pattern` (Figma pattern grid and code). Six more solid twins (space-evenly-horizontal and -vertical, pointer, pointer-outline, pointer-selector, warp): output variants with filled closed shapes, icons beside their outlines, files written; the Warp/warp part's region fill was cleared so the override shows. Editor page: 169 cells, 181 icons. Editor set in code: 181. Icon checks clean; every alias resolves.

**W5 run (2026-11-23):** outline and solid twins only where he named them (his correction: "why did you make a solid version for all?? thats not what i wanted" — a pass that made 64 unasked solids and 7 unasked outlines was rolled back the same turn). Solid twins added: quote, pucker-bloat, pushpin. Outline twins added (the filled originals renamed `-solid`): bold, mask, keyframe and the four booleans; `type` is now the old `aa` line drawing (aa aliased to type), the filled one `type-solid`. select-cursor uses select-frame's dashed square (one part); rgb-circles redrawn as three whole circles. Five look-alike pairs recorded in the duplicate baseline (rgb-circles is now the same figure as interface's venn-circles). Figma Editor section, Editor page and code all hold the same 191 icons.

## Editor set — ✅ CLOSED 2026-11-23 (his word: "lets close this as the editor set")
- 198 icons, Figma = code. Outline/solid pairs are one component set each with `solid` true/false (32 sets); code keeps `x` / `x-solid`.
- Late fixes: B redrawn, brush-wide, valign trio on Text-lines (new part line-3-center), 9 new solids, transparency solid keeps the back circle open, shadow-inner corner radius 0.5, pointer-outline → pointer-node (alias kept).
- Editor app: every Node select entry uses `pointer-node` (ToolStrip, ModalSearchHost, FloatCompose ×2, ToolDockEditor).
- Next: Interface and Signal runs, export-doc runs table.

## Icon set notes (his points, 2026-11-23)
- folder: Figma's sidebar folder is a solid folder with a cut line across the lower half (his screenshot of "kol-ds-ui [library files]"); ours is a stroke folder. Make a `folder-solid` in that shape for the iconset (Interface set, files) and use it for folder rows.

## W4 — Signal review round, then keylines off, then the Interface and Signal import — ✅ 2026-11-27 (his points 2026-11-27, Figma iconset `↳ Signal` 652:230838)

**Raised:** 2026-11-27, his review of the Signal page in Figma, then: "yes sounds good send an agent to do that".
**Why the import stopped:** 339 output variants (Interface 290, Signal 49) still show `Base/keyline`; names in `_tmp/2026-11-27-icons-interface-signal/keyline-stop.txt`. Exported as is, the guide lands in the SVG.
**Laws carried:** his six-row system (part, form, base, output); never a whole icon as a part; marks at 12 from their sets; fixes made at the part or form the icon comes from, never on the output; one ink, no opacity inside an icon; icons judged at 24; `_trash (held, do not delete)` and `_delete …` pages untouched; nothing deleted, removed things go to `_trash` with a `_` prefix; no change beyond his points.

His points, verbatim, and the fix agreed:
1. ascii-dot / ascii-dot-02, "whats the logic here?": one drawing; the duplicate to `_trash`.
2. cable-trans, "why is this on degree?": level it (a carried rotation).
3. cap-butt / cap-round / cap-square, "these dont show caps correctly either? shouldnt they be like the join?": drawn as the joins are, a thick stroke whose end shape reads at 24.
4. clr-anl, clr-cmpd, clr-comp, clr-tri, "shouldnt also the dots be bigger then 3px? they feel like they are just big enough to be confusing?": dots clearly bigger, or gone where they say nothing.
5. grad-lin, "seems like its too big relative to other container versiosn?": on the shared container base, the same size as the other containers.
6. radial-rect, "shoudl the radial icons not fill its smaller shapes?": the small shapes filled.
7. ramp-down / ramp-tri / ramp-up, "why wouldnt ramp up and down be the same icon flipped? and why would ramp tri and up have a horizontal line while down doesnt?": one drawing, down its mirror; the baseline the same on all three.
8. the diamond, "inner shape could be closer for balance against outer?": inner shape closer.
9. shaper-*, "why do shaper icons get opacity? … shouldnt the lines just be added with the shape? instead of hardcoded into the shape?": the baseline a shared part added to each shaper at full ink; no opacity.
10. Transport, "where are the fill variants of transport? and why is only stop in a circle?": a `solid` true/false twin per transport icon as the Editor set has; plain `stop` beside the set, stop-circle not the odd one out.
11. noise / wave-rnd, "why is noise in a box? isnt wave rnd saying the same thing?": one icon; the other to `_trash`, its name kept as an alias in code.

Then: keyline off in the 339 output variants (as Editor, 2026-11-23); then W1's export, dry run, write and gates for Interface and Signal.
**Acceptance:** each point met as written, shown at 24 old beside new in one review artifact, row by row; 0 outputs with a visible keyline on Interface and Signal; the four icon gates exit 0.

**W4 run (2026-11-27):** points 1 to 9 and 11 met at part or form; point 10 met for the 11 closed-shape transport icons (solid true/false sets), the 6 line-only ones (repeat, shuffle, skip-back, skip-forward, skip-back-15, skip-forward-15) carry a red FLAG in their cells. Keyline off in 355 output variants (0 visible). 773 exported, 751 written, 21 unchanged, `tr-left-solid` new and not placed; ascii-dot-02 and noise to `_tmp/2026-11-27-icons-interface-signal/retired/`, aliased. Gates: tags, fills and duplicates exit 0 (baselines settled); icon-ink exits 1 on six app-code lines this run did not touch. Review https://claude.ai/artifact/JQ3eUvQB529Sf8uuEN8tok. Not closed: the FLAGs and icon-ink.

## W5 — Signal round two — ✅ 2026-11-27 (his list 2026-11-27, approved the same day; he reviews in Figma, no artifact)

1. **ascii-dot, undo** ("why did you remove the container version?"): ✅ `ascii-dot-02` back from `_trash` into `Container-square-line-12/output` and the Ascii row; its file back from `_tmp/2026-11-27-icons-interface-signal/retired/`; alias off `aliases.json`; tags, cuts and the fills baseline carry it again.
2. **Caps, undo** ("old was correct, but it didnt show like that in figma"): ✅ the three Cap parts redrawn as the old files draw (one 6-wide stroke from 3 to 21, butt, round or square cap); the endpoint part to `_trash` and off the form; files back from `before/`. Joins untouched.
3. **shape-octa**: ✅ dith-diamond's inner square back to 6; shape-octa's inner shape sits closer (new part `Polygon/angle-17-6`, depth 6, swapped into the octa's two turned parts; `angle-17` stays for the cube); the loose frame cell to `_trash`.
4. **Radials**: ✅ `radial-hex` and `radial-triangle` each draw from one regular part (hexagon 2.6 by 3, triangle 3 by 2.6), the outer ones instances of it; circle, rect and the dith-flower centre already used one part each.
5. **Solids not solid**: ✅ play, skip-end, skip-start and play-reverse now fill. Cause: the triangle part's vector region carried an empty fill list that beat the node fill; fixed at the part. Their solid outputs switch to new solid parts (instance of the outline part, fill on). Six empty `-solid` files of line-only transport icons to `_tmp/2026-11-27-icons-signal-r2/retired-empty-solids/`, aliased to their outlines.
6. **Missing solids**: ✅ 15 new `solid` true/false sets: dith-cross, dith-diamond, dith-flower, ascii-block, gen-color, gen-pattern, grad-rad, logic-and, logic-nand, logic-nor, logic-not, logic-or, logic-xor, radial-default, radial-random (plus `play-reverse-solid` placed in code). Containers fill their content, gates fill their body, bubbles stay line. Line drawings (cables, colour diagrams, letters, 3D wireframes) get none; the six line-only transport FLAGs answered and moved to `_trash`.
7. **Transport names**: ✅ `tr-left` → `play-reverse`, `skip-back`/`skip-forward` → `step-back`/`step-forward`, `skip-back-15`/`skip-forward-15` → `seek-back-15`/`seek-forward-15`, in Figma (icons, outputs, parts, switches, Categories grid) and code (files, tags, cuts, Code Connect, aliases; `RENAMED_ICONS` bold names re-pointed). `skip-start` and `rewind` already exist as the mirrored outputs of the same parts.
8. **Groups**: ✅ `ramp`, `curve`, `shaper`, `filter` into `wave`; `pattern` into `dither`; `gradient` into `generator`; on the Signal page, the Bases Categories grid and lane category cells (emptied frames to `_trash`), the code folders, `icon-categories.js` and the inventory.

**Written:** 23 files from Figma (16 new), export and old copies in `_tmp/2026-11-27-icons-signal-r2/`. Gates: tags, fills and duplicates exit 0 (baselines settled with reasons).
**Left as found:** `dith-gear`, `dith-grid`, `line-circle`, `line-line` are empty files in code with no cell on the Signal page; 13 empty `bases` frames in the Signal category frames.

## W6 — Signal names in full — ✅ 2026-11-27 (his ruling 2026-11-27, approved the same day; he reviews in Figma, no artifact)

**Rule:** every Signal icon name is the family word in full, then what the icon shows in full, no abbreviations (family first, his `family-prefix-naming` law). Names that already read as words stay. One family word per group where its members are one family (dither holds every `dith-*`, `ptrn-stripe`; `paint-noise` retires). A `-solid` twin follows its outline. `-02` becomes the word the drawing shows (`-square`: the mark in the square container, as `stop-circle` is stop in a circle).

**Renamed** (Figma: icon components, output variants, parts, cells, Names labels, the Bases Categories grid; code: files, `tags.json` with the old name kept as a tag, `cuts.json`, Code Connect, baselines, inventory; every old name an alias in `aliases.json`, `health-03` and `noise` re-pointed):
- ascii: `ascii-back` → `ascii-backslash`, `ascii-back-02` → `ascii-backslash-square`, `ascii-pipe-02` → `ascii-pipe-square`, `ascii-dot-02` → `ascii-dot-square`
- cable: `cable-trans` → `cable-transparent`
- color: `clr-anl` → `color-analogous`, `clr-cmpd` → `color-compound`, `clr-comp` → `color-complementary`, `clr-mono` → `color-monochromatic`, `clr-rnd` → `color-random`, `clr-shd` → `color-shades`, `clr-split` → `color-split-complementary`, `clr-tet` → `color-tetradic`, `clr-tri` → `color-triad`
- dither: `dith-cross` → `dither-cross`, `dith-crt` → `dither-scanlines`, `dith-diamond` → `dither-diamond`, `dith-flower` → `dither-flower`, `dith-gear` → `dither-gear`, `dith-glitch` → `dither-glitch`, `dith-grid` → `dither-grid`, `dith-hex` → `dither-hexagon`, `dith-htone` → `dither-halftone`, `dith-melt` → `dither-melt`, `dith-radial` → `dither-radial`, `dith-xhatch` → `dither-crosshatch`, `ptrn-stripe` → `dither-stripes`
- generator: `gen-color` → `generator-color`, `gen-gradient` → `generator-gradient`, `gen-pattern` → `generator-pattern`, `gen-wave` → `generator-wave`, `grad-con` → `gradient-conic`, `grad-lin` → `gradient-linear`, `grad-rad` → `gradient-radial`
- line: `line-lissa` → `line-lissajous`
- radial: `radial-hex` → `radial-hexagon`, `radial-rect` → `radial-rectangle`
- shape: `shape-cyl` → `shape-cylinder`, `shape-ico` → `shape-icosahedron`, `shape-octa` → `shape-octahedron`, `shape-tetra` → `shape-tetrahedron`
- wave: `curve-exp` → `curve-exponential`, `curve-log` → `curve-logarithmic`, `filter-bp` → `filter-bandpass`, `filter-hp` → `filter-highpass`, `filter-lp` → `filter-lowpass`, `ramp-tri` → `ramp-triangle`, `shaper-exp` → `shaper-exponential`, `shaper-log` → `shaper-logarithmic`, `shaper-scurve` → `shaper-s-curve`, `wave-rnd` → `wave-random`, `wave-saw` → `wave-sawtooth`, `wave-sin` → `wave-sine`, `wave-sqr` → `wave-square`, `wave-tri` → `wave-triangle`
- solid twins follow: `dith-cross-solid`, `dith-diamond-solid`, `dith-flower-solid`, `gen-color-solid`, `gen-pattern-solid`, `grad-rad-solid` → the same new name with `-solid`
- `paint-noise`: its Signal cell, output variant, Names label and Categories cell to `_trash` (`_` prefix); file to `_tmp/2026-11-27-icons-signal-names/svg/`; alias → `wave-random`. His raw import cell stays in the Editor raw lane.

**Kept (already words):** `ascii-block`, `-dash`, `-dot`, `-equal`, `-hash`, `-pipe`, `-plus`, `-slash`, `-x`; `cable-lock/off/on/unlock`; `cap-*`, `join-*`; `line-circle/grid/line/spiral`; `logic-and/nand/nor/not/or/xor` (gate names); `radial-circle/default/random/star/triangle`; `shape-cube/sphere/torus`; every transport name; `filter-notch`, `ramp-up/down`, `shaper-clip/fold/sine/step/wrap`, `wave-pulse`.
**Listed for him (meaning unclear, kept):** `seq-a`, `seq-b`, `seq-c`, `seq-d` (letters A to D; tags say sequence slot or bank).
**Not in scope, same prefix:** `dith-drift`, `dith-flow`, `ptrn-checker`, `ptrn-dot` live in the interface set.
**Gates:** icon-tags, icon-fills, icon-duplicates exit 0; all 62 old names resolve through `aliases.json` to a file. Old copies in `_tmp/2026-11-27-icons-signal-names/`.

## W7 — Signal finish — ✅ 2026-11-27 (approved the same day; no artifact)

1. **Whole-pixel radial parts** (his rule: whole-pixel sizes beat an off-pixel original): the `Dots/hexagon-3` part's vector 2.598 by 3 and the `Dots/triangle-3` part's vector 3 by 2.598 are now 3 by 3 each, centred where they were (12, 12), on `↳ Bases`; the triangle vector renamed `triangle-3x3`. Every Dots output follows; only `radial-hexagon` and `radial-triangle` show the parts, so only those two SVGs changed and were written (old copies in `_tmp/2026-11-27-icons-signal-finish/before/`).
2. **The four files W5 left as found**: `dither-gear`, `dither-grid`, `line-circle` and `line-line` are not empty (each holds a hand-written drawing) and exist as no component anywhere in the iconset file. All four are kept: app code uses them (`apps/rack` DitherModule through the `dith-gear` and `dith-grid` aliases, LineGenModule `line-line` and `line-circle`, `packages/design-editor` morph presets `line-circle`). Drawing them in Figma is open for his word.
3. **Checks**: icon-tags, icon-fills and icon-duplicates exit 0; all 200 aliases resolve to a file; Signal stays 148.


## W8 — Interface names, solids and the missing drawings — ✅ 2026-11-28 (his "ok go" 2026-11-28; he reviews in Figma, no artifact)

His rules for this round: names say what the icon means, in full words, family word first (grepped through packages, apps, showcase and aliases.json); a numbered name gets a word for what makes its drawing different, identical drawings merge into one output with the other name an alias, and a name nothing distinguishes is listed for him; every old name stays an alias (one hop, consumer call sites untouched); every Interface icon that is a closed shape gets a `solid` true/false twin built as an instance of its outline part with the fill on, line-only icons get none; groups of 1 to 3 or overlapping groups merge into their neighbour; every cell is icon first, name below; whole-pixel sizes in every part touched; Figma = code both ways, missing icons built from shared parts matching the code drawing, keyline off, clipped to 24, old files to `_tmp/2026-11-28-icons-interface/before/`.

1. **Renamed (107)**, old → new, by group:
   - actions: filter-x → filter-clear, mode-toggle-01 → mode-toggle-lines, mode-toggle-02 → mode-toggle-half, search-02 → search-handle-outline, send-02 → send-pointer, x → close
   - charts: candlestick-02 → candlestick-three, dot-plot-03 → dot-plot-dip, dot-plot-04 → dot-plot-rising, line-chart-02 → line-chart-jagged, stat-chart-a → line-chart-simple
   - code: hash-01 → hash, hash-02 → hash-slanted
   - commerce: package-open-02 → package-open-cube
   - communication: email-01 → email, email-02 → email-at
   - devices: cctv → camera-security, chrome-02 → chrome-outline, cpu → chip-processor, rack-h → rack-horizontal
   - direction: arrow-downleft → arrow-down-left, arrow-downright → arrow-down-right, arrow-upleft → arrow-up-left, arrow-upright → arrow-up-right, arrows-3way → arrows-three-way
   - files: book-open-02 → book-open-spine, database-02 → database-server, database-hex → database-hexagon, file-doc → file-document, file-md → file-markdown, folder-cog → folder-gear
   - flow: git-branch-02 → git-branch-up, git-branch-03 → git-branch-straight, git-branch-04 → git-branch-down, git-compare-02 → git-compare-curved, git-compare-03 → git-compare-diagonal, hierarchy-02 → hierarchy-bracket, hierarchy-03 → hierarchy-four, hierarchy-04 → hierarchy-org-chart, iteration-ccw → iteration-counterclockwise, iteration-cw → iteration-clockwise, network-02 → network-branch, nodes-hex → nodes-hexagon, orbit-02 → orbit-satellite
   - layout: atomic-atomic-02 → atomic-atoms, atomic-molecule-01 → atomic-molecule-circle, atomic-molecule-03 → atomic-molecule-triangle, atomic-molecule-04 → atomic-molecule-cluster, atomic-organism-01 → atomic-organism-ring, atomic-organism-02 → atomic-organism-square, atomic-organism-03 → atomic-organism-triangle, atomic-organism-04 → atomic-organism-blocks, bento-02 → bento-header, component-01 → component, component-01-solid → component-solid, component-02 → component-quartered, grid-2x2 → grid-two-by-two, grid-3x3 → grid-three-by-three, instance-01 → instance, instance-02 → instance-inset, layers-03 → layers-compact, layers-04 → layers-overlapping, resize-auto-w → resize-auto-width, rows-02 → rows-stacked, variant-01 → variant
   - media: equalizer-02 → equalizer-square-knobs, equalizer-03 → equalizer-line-knobs
   - navigation: home-01 → home, home-02 → home-door, nav-create → navigation-create, nav-home → navigation-home, nav-library → navigation-library, nav-settings → navigation-settings, nav-settings-vertical → navigation-settings-vertical
   - people: brain-02 → brain-hemispheres, brain-cog → brain-gear, idea-bulb-02 → idea-bulb-rays, medal-02 → medal-hanging, skull-02 → skull-jaw, syringe-02 → syringe, trophy-02 → trophy-handles
   - places: compass-02 → compass-drafting, compass-04 → compass
   - planning: 24-h-clock → clock-24-hour, 24-h-refresh → refresh-24-hour, alarm-clock-02 → alarm-clock-face, calendar-04 → calendar-grid, clock-02 → clock-quarter-marks, clock-04 → clock-face, dashed-clock → clock-ticks, fast-clock → clock-speed-lines, fast-stopwatch → stopwatch-speed-lines, hourglass-02 → hourglass-sand-bottom, hourglass-03 → hourglass-empty, s-route-roadmap → roadmap-winding, stopwatch-02 → stopwatch-face, watch-24 → watch-24-hour
   - shapes: bolt-02 → bolt-slanted, circles-grid-02 → circles-grid-small, dith-drift → dither-drift, dith-flow → dither-flow, dot-matrix-3x3 → dot-matrix-three-by-three, hex-nut → hexagon-nut, ptrn-checker → dither-checker, ptrn-dot → dither-dot, shapes-02 → shapes-triangle, squares-linked-02 → squares-linked-overlap
2. **Merged as aliases (21)**, the drawing was identical to the target: edit-square-02 → edit-square, link-02 → link, link-03 → link, search-zoom → search, toggle-oval-02 → toggle-oval, toggle-square-02 → toggle-square, scale-02 → scale, plug-2 → plug-round, rack-v → columns, atomic-atomic-01 → bubbles, atomic-molecule-02 → share, layers-02 → layers, panel-top → layout, resize-auto-h → download, rows → git-compare, settings-01 → gear, barrel → database, barrel-solid → database-solid (renamed, file kept), clock-03 → clock, triangle-alert → alert-triangle, bell-02 → bell. The merged files are in `_tmp/2026-11-28-icons-interface/merged/`; `barrel-solid` is kept as `files/database-solid`.
3. **Listed for him**: podium-02 and equalizer-04 keep their names; nothing in the drawing or its uses says what the number stands for.
4. **Kept line, no twin**: `contract-corners-solid` and `expand-corners-solid` are line icons with filled arrow heads (names stand). No twin for `eye-on` and `eye-almond` (their parts sit in one group with no switch), nor `app-squares` and `speaker-box` (the filled shape added nothing; files to `_tmp/2026-11-28-icons-interface/withdrawn/`, Figma sets to `_trash`).
5. **New solid twins (175)**, each a `solid` true/false set on `↳ Interface` built from its outline part with the fill on, by group:
   - actions: bookmark-solid, cut-solid, edit-solid, edit-square-solid, filter-solid, funnel-solid, pencil-solid, search-circle-solid, share-solid, toggle-oval-solid, toggle-square-solid
   - charts: bar-chart-solid, bars-line-solid, bars-search-solid, clipboard-pie-solid, donut-ring-solid, dot-plot-dip-solid, dot-plot-rising-solid, monitor-pie-solid, node-graph-solid, radar-solid, search-chart-solid
   - code: command-solid
   - commerce: cart-solid, scale-solid, tag-arrow-solid
   - communication: email-at-solid
   - devices: camera-solid, chip-solid, circuit-board-solid, desktop-solid, monitor-circle-solid, webcam-solid
   - files: archive-solid, blocks-solid, clipboard-pen-line-solid, cloud-apps-solid, database-cycle-solid, database-globe-solid, database-refresh-solid, database-server-solid, document-solid, file-pen-solid, file-search-solid, file-video-solid, file-zip-solid, folder-git-solid, folder-solid, folder-tree-solid, image-solid, server-bars-solid, server-solid
   - flow: branch-up-solid, flow-arrows-solid, flow-branch-solid, flow-tree-solid, gear-network-solid, git-branch-down-solid, git-branch-solid, git-branch-straight-solid, git-branch-up-solid, git-commit-solid, git-compare-curved-solid, git-compare-diagonal-solid, git-compare-solid, git-fork-solid, git-merge-solid, git-pull-request-closed-solid, git-pull-request-solid, hierarchy-boxes-solid, hierarchy-bracket-solid, hierarchy-four-solid, hierarchy-org-chart-solid, hierarchy-solid, hub-nodes-solid, network-branch-solid, network-solid, network-star-solid, nodes-graph-solid, nodes-hexagon-solid, nodes-solid, orbit-satellite-solid, orbit-solid, tree-solid, tree-three-solid
   - games: chess-bishop-solid, chess-king-solid, chess-knight-solid, chess-queen-solid
   - layout: atomic-atom-solid, atomic-atoms-solid, atomic-molecule-circle-solid, atomic-molecule-cluster-solid, atomic-molecule-triangle-solid, atomic-organism-blocks-solid, atomic-organism-ring-solid, atomic-organism-triangle-solid, bento-grid-solid, bento-header-solid, bento-solid, blinds-solid, block-diagram-solid, blocks-steps-solid, columns-two-solid, foundation-solid, grid-solid, instance-inset-solid, instance-solid, kanban-solid, layout-carousel-solid, layout-dashboard-solid, layout-freeform-solid, layout-template-solid, puzzle-solid, row-solid, rows-stacked-solid, section-solid, stack-hang-solid, toggle-left-solid, toggle-right-solid
   - media: cassette-tape-solid, disc-solid, equalizer-solid, music-note-solid, speaker-solid, video-solid
   - navigation: gear-solid, home-solid, navigation-home-solid, navigation-settings-solid, navigation-settings-vertical-solid
   - people: brain-gear-solid, circle-user-solid, podium-02-solid, support-solid, trophy-solid, user-circle-solid, user-group-solid, user-solid, user-target-solid, users-solid
   - places: anchor-solid, bank-solid, compass-solid, iceland-solid, location-solid, map-pin-solid, route-flag-pin-solid, traffic-light-solid
   - planning: gantt-solid, roadmap-solid
   - shapes: bin-lid-solid, bolt-slanted-solid, bolt-zigzag-solid, bucket-solid, circle-solid, circles-grid-small-solid, circles-pair-solid, circles-three-solid, cloud-rain-solid, cloud-solid, diamond-solid, drop-solid, flag-solid, heart-solid, hexagon-nut-solid, octagon-solid, pennant-solid, polygon-solid, rectangle-solid, square-solid, triangle-down-solid, triangle-solid
   - status: alarm-smoke-solid, fire-solid
6. **Built from code (68)**: icons with a code drawing and no Figma cell, built on `↳ Bases` in `Band / Built from code` (lanes buildings, tools, documents, figures, clock, timers, dials, solids-a and solids-b) from shared parts split from the code drawing, and placed in their category grids on `↳ Interface`:
   - actions: scissors, search-gear, search-handle-outline, send-pointer, target-refresh
   - charts: search-graph
   - commerce: cart-load, package-open-cube
   - communication: message-circle-more
   - devices: chip-processor
   - files: book-open-spine, book-pen, notepad-pen, notepad-text-dashed, scroll-pen, server-gear
   - layout: drag-handle, layers-overlapping
   - media: adjust-sliders, equalizer-04, equalizer-square-knobs
   - navigation: home-door
   - people: brain, crown, head-gear, idea-bulb, idea-bulb-rays, robot-head, skull, skull-jaw, sword
   - places: buildings, compass-drafting, courthouse, factory, globe-search, map, navigation
   - planning: alarm-clock, alarm-clock-face, calendar-clock, checklist, clock-24-hour, clock-cycle, clock-dashed, clock-face, clock-gear, clock-quarter-marks, clock-ring, clock-speed-lines, clock-ticks, gauge-timer, globe-clock, hourglass, hourglass-sand-bottom, person-clock, refresh-24-hour, stopwatch-face, stopwatch-gauge, stopwatch-speed-lines, time-zones, wall-clock-square
   - shapes: bolt, circles-grid, grid-horizontal, shapes, shapes-on-image, shapes-triangle
   The dashed half of `clock-dashed` is six round dots, drawn as filled circles (allowed in icon-fills).
7. **Groups**: no moves. The smallest group (communication, 10) and games were split out by him on purpose, and no two groups overlap.
8. **Fixed on the way**: `triangle-solid` and `triangle-down-solid` were unfilled (an empty fill list on the part regions, the W5 bug), reset at the parts `Triangle/triangle` and `Triangle/triangle-round-17`; the `bubbles` output variant came back from `_trash` into `Shape-circle/output`.
9. **Checks**: icon-tags, icon-fills and icon-duplicates exit 0 (27 solid pairs whose fills meet in one silhouette allowed, each the twin of a different outline); all 328 aliases resolve to a file; Interface now 955 icons.

## W9 — Interface review round (his points 2026-11-28, reviewed in Figma; no artifact) — ✅ built 2026-11-28 (9.0 to 9.5); 9.6 TALK

His words: "there should be ONE BASE per shape thats being represented"; "why dont we use the shape more as a group and tags for categories? that way we can at least compare bases"; "aspect ratio MATTERS"; "these are icons, not colors". The points as he gave them are numbered 0–54 under "Points as logged" below; each phase names the points it answers.

### 9.0 — Solids that weren't solid (point 0) — ✅ built 2026-11-28

- 76 solids redrawn as the outline's drawing with the body filled and the inside cut out; 20 line-only icons lost their twin (W8 item 10).

**Acceptance:** met: every remaining Interface solid is the outline's drawing filled, checked on one sheet at 24.

### 9.1 — Groups are shapes, categories are tags (points 2, 22, 29, 37, 39, 43, 54) — ✅ built 2026-11-28 (groups follow the drawn shape, the coordinator's reading of his words)

- Every Interface group is one base shape: the base first, then every icon built on it, alphabetical; icons with no family in one alphabetical group at the end.
- The old categories (People, Media, Commerce …) become tags on each icon.
- Move to Signal: audio-waveform and sound-bars (wave), the sliders/equalizer motif as one family (adjust-sliders, controls-box, equalizer, equalizer-04, -line-knobs, -square-knobs), the four dithers (dither group).
- rows (old rack-horizontal) sits beside columns; tags rack + rack-vertical / rack-horizontal.

**Acceptance:** every icon sharing a family word sits in one group; 0 groups named by category; every icon keeps its old category as a tag (validate:icon-tags exit 0); the moved icons exist only in Signal.

### 9.2 — One base per shape (points 3, 5, 9–12, 15, 19, 23, 25–27, 30, 31, 33, 34, 41, 46–48, 50, 52) — ✅ built 2026-11-28

- One base per shape for every family; each member is an instance of it plus its modifier. Named: file (rounded corners, modifier in the left-edge cut, like file-chart; `file` itself a closed page on it), folder, notepad, scroll, receipt, desktop, calendar (base: calendar), clock (base: clock), hourglass (base: hourglass-empty), house (base: home), battery (new base, battery-charge on it), chess (one style, outline + solid per piece, no black/white), chart bars (one bar base).
- Solid-only icons (scan, vr-headset, and any other) get an outline; the current drawing becomes the solid.
- True proportions: polygon is the regular hexagon (Polygon/hex); triangle-down is triangle rotated 180°; any stretched shape fixed.
- Single fixes: camera lens smaller, solid keeps the lens cut out; hash-slanted slanted more; dot-plots one stroke; pie solids fill one slice; candlestick and candlestick-three get solids; pencil is a part only, not an output.

**Acceptance:** in every family, each member contains an instance of the same base component (a script over Bases lists 0 families with 2+ different base outlines); 0 Interface icons that exist only as a solid; polygon's bounding box is a regular hexagon's (width:height = 0.866 or 1.155); Figma export = code for every changed icon.

### 9.3 — One name per drawing (points 4, 6, 8, 13, 14, 20, 35–38, 41, 42, 53) — ✅ built 2026-11-28

- Merge to one icon, the other names old names: undo/redo → the curved arrows (tagged undo/redo); sum → equal; git-branch-up → git-merge; hierarchy ← hierarchy-bracket's drawing; toggle-oval/left/right → toggle-off/toggle-on (toggle-square, toggle-overlay in the family); row → rows; chat → message, chat-double → message-double, message-circle-more → message-more; navigation-home → home, navigation-library → library, navigation-settings(-vertical) → settings family, navigation-create → create family; pennant → flag; gauge, gauge-circle, speedometer → one icon.
- Renames: send-pointer → location-arrow; the chart family takes the `chart-` prefix (bars-*, growth-*, pie-* fold in).

**Acceptance:** every old name resolves to a file (aliases check: 0 broken); validate:icon-duplicates exit 0; 0 names starting nav-, navigation-, bars-, growth- or pie- in Interface.

### 9.4 — Out (points 1, 6, 7, 16, 17, 21, 24, 27, 28, 32, 40, 44, 45, 49, 51, 52) — ✅ built 2026-11-28

- funnel, search-gear, search-handle-outline, target-refresh, search-circle, sync-dashed, undo-circle; bars-pie, bars-search, bars-trend-arrow, gauge, monitor-chart, monitor-pie, pie-chart, pie-search, search-chart, search-graph, report-chart; codepen, command-solid; abacus-solid, cart-load, dessert, package-open-cube, scale-pans; email-at-solid; chrome-outline; desktop-skull; switch-lane (old name → Signal shuffle) and switch-lane-solid; notepad-text-dashed, server-bars, server-gear, server-rack; gear-cycle; hexagon-nut; triangle-down's bar version.
- Time: alarm-clock, alarm-clock-face, calendar-clock, calendar-check (→ old name for calendar, the mixer uses it), clock-24-hour, clock-cycle, clock-dashed, clock-face, clock-gear, clock-quarter-marks, clock-ring, clock-speed-lines, clock-ticks, globe-clock, hourglass (→ old name for hourglass-empty), person-clock, refresh-24-hour, stopwatch-face, stopwatch-gauge, stopwatch-speed-lines, wall-clock-square, watch-24-hour. Kept: alarm-clock-plus, stopwatch, stopwatch-fast.
- Files to `_tmp/2026-11-28-icons-interface/out/`, Figma components to `_trash` with `_` names.

**Acceptance:** 0 of the listed names has a file in packages/icons/src or a published component on Interface; every name a consumer uses (calendar-check, hourglass, switch-lane) resolves through aliases.json.

### 9.5 — Hidden layers (point 18) — ✅ built 2026-11-28

- Every Interface cell holds only its icon and name; stacked hidden drawings (scale, scale-pans, yen, pound, concierge-bell, ticket, coins …) go to `_trash`.

**Acceptance:** a plugin read finds 0 hidden nodes inside Interface cells.

### 9.6 — Publish — TALK

- kol-icons bump and publish after he has looked at the page in Figma.

### W9 result (2026-11-28)

- **Out (9.4):** 58 names and their solids (66 files) to `_tmp/2026-11-28-icons-interface/w9/out/`; Figma cells and outputs to `_trash` frames `_W9 out, Interface cells` and `_W9 out, Bases outputs`. `command` and `email-at` lose their solid twins. Consumer names kept as aliases: `calendar-check` → `calendar`, `hourglass` → `hourglass-empty`, `switch-lane` (and `-solid`) → `shuffle`; 19 older aliases that pointed at removed names re-pointed (clock family → `clock`, `stopwatch-02` → `stopwatch`, `chrome-02` → external `chrome` …).
- **Merged and renamed (9.3):** undo/redo → `rotate-left`/`rotate-right` (editor set, tagged undo/redo); `sum` → `equal`; `git-branch-up` → `git-merge`; `hierarchy` takes `hierarchy-bracket`'s drawing; `toggle-left`/`toggle-right` → `toggle-off`/`toggle-on`, `toggle-oval` → `toggle-off`, `toggle-overlay` → `toggle-square-solid`; `rack-horizontal` → `rows` (layout, beside `columns`, tags rack + rack-horizontal / rack-vertical), `row` → `rows`; `chat` → `message`, `chat-double` → `message-double`, `message-circle-more` → `message-more`; `navigation-home` → `home`, `navigation-library` → `library`, `navigation-settings(-vertical)` → `settings-sliders(-vertical)`, `navigation-create` → `plus-square`; `pennant` → `flag`; `gauge-circle` (and `gauge`) → `speedometer`; `send-pointer` → `location-arrow`; 18 chart names take the `chart-` prefix (`chart-bars`, `chart-bars-growth`, `chart-pie-hatch`, `chart-line`, `chart-donut`, `chart-dot-plot-dip` …); chess `-black` → the piece's solid (pawn and rook: the outline), `-white` → the outline; `pencil` → `edit`; `robot-solid` → `robot-head-solid`. Files in `w9/merged/`, Figma cells in `_W9 merged`.
- **One base (9.2), his named families:** file (File/page takes the rounded file-chart outline; new closed `File/page-closed` for `file` and every content icon; every marked file-* has its mark in the left cut; five solids redrawn), calendar (grid, plus, date on `calendar`), clock (dotted, reverse, timer-reset, gauge-timer on the clock circle), hourglass (sand-bottom on `hourglass-empty`), home (`home-door` = home + door), battery (new `battery` base, `battery-charge` on it), desktop (play, code, camera on `desktop`, solids redrawn), chart bars (descending = mirrored, baseline, line, growth, growth-arrow all from the `chart-bars` instance), receipt, document, notepad, scroll, folder (gear and git marks in the centre like add/minus), message (more and double from the bubble), chess (the six plain pieces; black/white out).
- **Base picked where he named none:** chart bars → `chart-bars`; message → `message`; receipt → `receipt`; document → `document`; notepad → `notepad-text`'s pad and rings; scroll → `scroll`; folder → `folder`; toggle → `toggle-off`'s switch.
- **Single fixes:** polygon is the regular hexagon (the Polygon/hexagon-20 part itself, 20 by 20, width:height 0.866); triangle-down is the triangle turned 180 (outline and solid; the bar version in `_trash`); camera lens r3.5, solid keeps the lens cut; hash-slanted slant doubled; dot-plot dots at 1.5; chart-pie / chart-pie-split solids fill one slice; candlestick and candlestick-three get solids; scan and vr-headset get outlines, their old drawings become `scan-solid` / `vr-headset-solid`; pencil is a part only.
- **Groups (9.1):** Interface is 120 groups, one per family word, base first then alphabetical, `Other` (172) last; code folders follow the groups; every Interface icon carries its old category as a tag. To Signal: `audio-waveform`, `sound-bars` → wave; four dithers → dither; new `equalizer` group (`equalizer`, `controls-box`, `equalizer-line-knobs`, `equalizer-square-knobs`); `adjust-sliders`, `equalizer-04` → aliases of `equalizer`.
- **Hidden layers (9.5):** 0 hidden nodes in the 615 Interface cells; the old base blocks that carried them went to `_trash` with the emptied category frames.
- **Flags (round one, settled in round two below):** 9.2 groups, chess pawn and rook solids, hourglass-round, the equalizer pair and dithers, generator-gradient; timer-reset vs clock-reverse left for him.
- **Checks (round one):** icon-tags, icon-fills, icon-duplicates exit 0; 409 aliases, 0 broken; every changed icon exported from Figma and written (73 changed, 5 new); contact sheet `_tmp/2026-11-28-icons-interface/w9/look/final/sheet-0.png`.

- **Round two (coordinator, 2026-11-28; his words decide: a group is a drawn shape):**
  - **Groups:** Interface is 104 shape groups plus `Other` (229). Icons that share a word but draw another shape left their word group: alarm-clock-plus and alarm-smoke, antenna and antenna-wifi, arrows-three-way, block-diagram, bookmark-square, camera-scan and camera-security, check-circle, chart-cycle and chart-square, compass pair, contract and expand corners, corner-independent and corner-radius, edit-square, email-at, face pair, filter-lines, flow-arrows, gear pair, grid-horizontal, location pair, monitor pair, more-circle, plus pair, resize-auto-width, roadmap pair, route-pins, scale pair, stack pair, traffic pair, train pair. Chart splits into `Chart bars`, `Chart pie`, `Chart line` and `Chart dot plot`; Map into `Map` and `Map pin` (route-flag-pin joins it).
  - **One shape on two bases, rebuilt on the family base** (the family base plus the icon's own parts, drawing unchanged): atomic-atoms and atomic-molecule-circle (nodes), bolt, bolt-off and bolt-zigzag (bolt), the five books (notebook), brain, browser-code, bucket-rim, camera-off, chart-pie-hatch and -quarter, chip-processor, circles-grid, -grid-small and -pair (circle), gauge-timer (clock, the timer base gone), code, columns-two, component-quartered, crown, database-cycle and -refresh (cylinder), filter-clear, globe-network and -search, grid, heart-half, hierarchy-boxes, iceland-crop and -gavel, images, layers-overlapping, layout and layout-sidebar-dots, list-checks, map, network-star, the six panel open/close and two sidebar icons (panel base), radar-sweep, shapes, shapes-on-image, shapes-triangle, shield-notch and -round, speaker-box, square-slash, tag-arrow, user-circle and user-target, video-off, with their solids. Signal: equalizer-square-knobs and controls-box on the equalizer base, the four moved dithers on the dots base.
  - **File:** every file-* is the open base with its mark in the left cut; only `file` is the closed page. The content marks (audio, document, image, markdown, pdf, svg, type, video, zip, sliders, checklist, quill) moved into the cut, scaled to 7 px where larger, 1.25 stroke like the 12 marks. Solids for video, zip, checklist redrawn, `file-document-solid` new. `file-type-offset` came out the same drawing as `file-type` and is its alias.
  - **Document:** `document` → `file-document`, `document-solid` → `file-document-solid`, `document-check` → `file-check` (one page shape).
  - **Chess:** `chess-pawn-solid` and `chess-rook-solid` drawn from the outline (closed and filled, rook merlons kept), solid toggles on Interface; `chess-pawn-black` and `chess-rook-black` now point to them.
  - **hourglass-round** is the hourglass-empty base at 0.6 inside its round arrows. **generator-gradient** is an alias of `rows`, which carries the `generator` tag.
  - **Checks:** 9.2 acceptance reads 0 groups with two or more bases (plugin read over every Interface group but `Other`); 0 hidden nodes in Interface cells; icon-tags, icon-fills and icon-duplicates exit 0; 414 aliases, 0 broken; contact sheet at 24 `_tmp/2026-11-28-icons-interface/w9/look/round2/sheet-0.png`.
  - **Left for him:** timer-reset and clock-reverse stay as they are (the coordinator raises them).
- **Round three (coordinator, 2026-11-28; his "entire plan, I review when done"): a family icon draws the base itself plus only its own mark.**
  - **Rule as built:** the base appears as a part, never a scaled instance: a size version drawn at its own size with the 1.5 stroke (`Base version/database-8`, `globe-14`, `user-6` …) or, where the mark overlaps, the full base with a cut where the mark sits (`Base version/bolt-cut-bolt-off` …), like the file family. The parts are on `↳ Bases`, section `W9 base versions (2026-11-28)`. No hidden layers, no switched-off base.
  - **Rebuilt on the base (29):** bell-ringing, bolt-off, camera-off, chess-pawn and chess-rook (the bishop's foot), clipboard-copy, cloud-apps, cloud-gear, cloud-storm, copy-check, mail-plus, filter-clear, folder-tree, globe-network, image-minus, manual-warning, notebook-pen, map-pin-plane, presentation-bar, user-circle, user-target, video-off, and database-cycle, -globe, -hexagon, -network, -refresh, -server, -zap with the cycle, globe, refresh and server solids. database-zap and database-globe are the full cylinder cut where the bolt or the globe sits.
  - **Moved to `other` (106), drawings unchanged, the old group kept as a tag:** arrows-vertical, atomic-atoms, atomic-molecule-circle, atomic-molecule-cluster, atomic-molecule-triangle, atomic-organism-blocks, atomic-organism-ring, atomic-organism-square, atomic-organism-triangle, bento-grid, bento-header, blocks-steps, bolt-slanted, bolt-zigzag, book-dashed, book-open, book-open-spine, book-pen, brain-circuit, brain-gear, brain-hemispheres, bucket-rim, chart-candlestick, chart-candlestick-three, chart-line-jagged, chart-line-simple, chart-trend, chart-donut, chart-donut-ring, chart-pie-hatch, chart-pie-quarter, chart-pie-slice, chart-pie-split, chip-processor, clock-dotted, clock-reverse, timer-reset, code-simple, columns-two, component-quartered, corner-down-left, crown-royal, email-open, mails, eye-off, eye-on, files, flow-tree, folder-open, folders, grid-three-by-three, grid-two-by-two, hand-gear, hand-metal, hash-slanted, heart-half, heart-handshake, hierarchy-boxes, hierarchy-four, hierarchy-org-chart, iceland-crop, iceland-gavel, idea-bulb-rays, images, lab-conical, lab-flask, layers-compact, layers-overlapping, layout-carousel, layout-dashboard, layout-freeform, layout-sidebar-dots, layout-template, map-folded, map-route, route-flag-pin, mode-toggle-lines, mouse-capsule, network-branch, network-star, orbit-dot, orbit-satellite, podium-02, radar-sweep, radio-tower, resize-grip, shapes, shapes-on-image, shapes-stack, shapes-triangle, shield-badge, shield-notch, shield-round, shield-wave, skull-jaw, speaker-box, table-cells-merge, tag-arrow, toggle-square, tree-three, trophy-handles, user-group, users, video-film, waves-cross, cloud-monitor. timer-reset and clock-reverse move with them unredrawn.
  - **Signal:** the empty `Base/dots` and `Base/sliders` layers left under the four dithers, equalizer-square-knobs and controls-box went to `_trash`; drawings unchanged.
  - **Checks:** `_tmp/2026-11-28-icons-interface/w9/redo/basecheck2.py groups-final.json versions.json`: 175 members in 103 groups, 0 misses (every registered cut lies on its base within 0.08 px); strokes in the 33 written files all 1.5 or 1.25, 0 thinner; icon-tags, icon-fills and icon-duplicates clean (three base-plus-mark pairs allowed); 414 aliases, 0 broken. Sheet at 96, old beside new: `_tmp/2026-11-28-icons-interface/w9/redo/sheet96-final.png`. Old files in `_tmp/2026-11-28-icons-interface/w9/before/redo-r3/` and `before/redo-database/`.
  - **No scaled base left:** the last scaled base instances (Base/bars in chart-bars-growth, -growth-arrow and -line, Base/magnet-hourglass in hourglass-round, Base/speech in message-double) are size-version parts now; their drawings export unchanged. A layer read over every family output: 0 hidden layers.
  - **Left as they were:** the solids of cloud-apps, cloud-storm, folder-tree, manual-warning, user-circle, user-target and chess-pawn and -rook keep their round-two fused drawing; the check covers outlines.

### Points as logged

0. Solids fix (sent to agent 2026-11-28): fake solids (only dots filled) get a filled body with knocked-out details; broken solids (brain, map-route, factory, robot-head, buildings, courthouse, browser-check/-code) redrawn as the outline filled; line-only icons get no twin.

Actions:
1. Out: funnel, search-gear, search-handle-outline, target-refresh, search-circle, sync-dashed. (None used as an icon in code.)
2. Grid order is alphabetical in every group.
3. scan: only a heavy drawing exists; draw an outline, the current one becomes its solid.
4. undo / redo: not separate curled drawings; they are the curved arrows, tagged undo/redo (old names alias).
5. pencil (old pencil-02): it is the edit pencil's base part exported as an icon; stays a part only, not an output.
6. undo-circle: out (unused, no meaning). send-pointer (old send-02): rename location-arrow.

Charts — "rethink naming, order and bases":
7. Out: bars-pie, bars-search, bars-trend-arrow, gauge, monitor-chart, monitor-pie, pie-chart, pie-search, search-chart, search-graph, report-chart. (None used as an icon.)
8. One prefix `chart-` for the family (chart-bars, chart-bars-descending, chart-bars-growth, chart-pie, chart-candlestick …); growth-*, bars-*, pie-* fold in.
9. One shared bar base: bar-chart, bars-descending, baseline, growth and arrow variants built from it.
10. Pie solids (chart-pie, chart-pie-split): fill one slice, not the disc with a line through.
11. candlestick and candlestick-three get solids.
12. dot-plot-dip / dot-plot-rising: one stroke weight.
13. gauge, gauge-circle and speedometer are one motif: one icon.

Code:
14. sum is equal with shorter lines: sum becomes an alias of equal (rack and chess keep working).
15. hash-slanted: keep, slant it more (it barely differs from hash).
16. Out: codepen, command-solid.

Commerce:
17. Out: abacus-solid, cart-load, dessert, package-open-cube, scale-pans.
18. Hidden layers: cells carry stacked hidden drawings behind the visible icon (seen in outline view: scale, scale-pans, yen, pound, concierge-bell, ticket, coins …). Every cell on Interface holds only its icon; hidden leftovers go to `_trash`. Sweep the whole page, not just commerce.
19. receipt and receipt-refund: one shared receipt base, refund built on it.

Communication:
20. Four bubbles (chat, chat-double, message, message-circle-more) become one family on one bubble base: message (the one code uses), message-double (two bubbles) and message-more (dots inside). chat becomes an old name for message, chat-double for message-double, message-circle-more for message-more.
21. email-at: no solid twin (the fill breaks the @). Withdraw email-at-solid.

Layout:
22. rack-horizontal (old rack-h, sat in devices) is the columns drawing turned 90°; Signal has no rack. Rename it rows, move it to layout beside columns. The old rows icon was a misnamed git-compare drawing (now an old name for git-compare) — point `rows` at the new rows drawing, keep rack-h as an old name for rows. Tags: columns gets rack, rack-vertical; rows gets rack, rack-horizontal.
23. vr-headset is solid-only, same as scan (point 3). Sweep the whole page: every icon that exists only as a filled drawing gets an outline drawn, the current drawing becomes its solid.
24. chrome-outline (old chrome-02) is a brand logo: out of Interface (the brand chrome lives in the external set).
25. battery is missing: only battery-charge exists. Draw battery as the base, battery-charge built on it.
10. **Solids, round two (coordinator's check, 2026-11-28)**: many first-round twins filled only dots or a small detail. Rule now: a solid is the outline's own drawing with its body filled and the inner lines knocked out to the background, so the outer edge keeps its 1.5 line. Built on `↳ Bases` in the new section `Solid bodies`: one part `Solid/<icon>` per icon (every loop of the outline filled, then the inner strokes cut out, keeping a 1.5 band at the edge), added to the icon's Base behind a `solid/<icon>` boolean; the `variant=<icon>-solid` output switches every other part off and that one on, so the Interface `solid` toggle still works.
   - Redrawn (76): atomic-molecule-circle, bank, bars-line, bars-search, blocks, brain, brain-gear, browser-check, browser-code, buildings, cassette-tape, chip, circle-user, circuit-board, clipboard-pen-line, clipboard-pie, cloud-apps, compass, courthouse, database-cycle, database-refresh, database-server, desktop-play, disc, document, edit-square, email-at, exchange, factory, file-pen, file-search, file-video, file-zip, fire, folder-git, folder-tree, gear, gear-network, gem, hexagon-nut, hierarchy, hierarchy-bracket, hierarchy-four, hierarchy-org-chart, image, instance-inset, kanban, location, map-pin, map-route, medal, monitor-circle, monitor-pie, music-note, network, network-star, podium-02, printer, robot-head, rocket, route-flag-pin, scale, search-chart, search-circle, server, server-bars, spy, support, toggle-left, toggle-right, traffic-light, tree-three, user-circle, user-group, user-target, webcam.
   - Withdrawn, no closed body to fill (20; files to `_tmp/2026-11-28-icons-interface/withdrawn/`, the solid variants and parts to `_trash` as `_W8 withdrawn solid toggles`, each Interface icon back to a plain component; `contract-cross-solid`, `expand-cross-solid` and `broadcast-solid` existed before W8 and now alias to their outline): anchor, atomic-atom, atomic-molecule-triangle, blinds, branch-up, broadcast, contract-cross, equalizer, expand-cross, flow-arrows, flow-branch, git-compare, git-compare-diagonal, git-pull-request-closed, hub-nodes, node-graph, nodes, nodes-hexagon, orbit-satellite, radar.
   - Flagged: `database-globe` keeps its earlier solid; the globe's lines cross the cylinder and the cut-out reads as noise. `courthouse`, `buildings`, `factory`, `robot-head` and `network-star` carry less ink than their outlines because their many inner lines are cut out; at 24 they read as solid.
   - Checks: icon-tags, icon-fills and icon-duplicates exit 0; all 331 aliases resolve; Interface now 935 icons, 231 solids. Old files in `_tmp/2026-11-28-icons-interface/round2/before/`; contact sheet at 24 in `_tmp/2026-11-28-icons-interface/sheet-solids-round2.png`.
26. camera: lens too big, shrink it. Solid fills the lens, wrong: solid is the filled body with the lens knocked out (same rule as point 0).
27. desktop, desktop-camera, desktop-code, desktop-play: one shared desktop base, each built on it. desktop-skull: out (too detailed).
28. switch-lane: both drawings bad and not the same; it is a shuffle, and Signal already has a clean shuffle (transport). Out: switch-lane becomes an old name for Signal's shuffle; switch-lane-solid withdrawn (a line icon has no solid).
29. Families split across groups (cloud-download sits away from the other cloud icons): every icon sharing a family word (cloud-*, file-*, user-* …) lives in ONE group, together, alphabetical. Sweep the whole page; list which families moved.
30. file: the current drawing is the open file base for modifiers (corner cut away), not an icon. It stays a part only. `file` (used across many apps) gets a whole, closed file drawing on the same base.
31. ONE file base for every file-* icon (file-svg, file-terminal, file-text and all the rest): each is built on Icon/File, no own file outline. Same rule for every family: one base per family word.
    His examples: notepad-pen / notepad-text; scroll / scroll-pen / scroll-text; folder-git / folder-minus / folder-open. His words: "there should be ONE BASE per shape thats being represented". Audit every family on the page, not only the ones he named.
32. Out: notepad-text-dashed, server-bars, server-gear, server-rack.
33. The file family, from his three shots:
    - file-chart output has the correct LOOK (rounded corners, modifier sitting in the cut on the left edge) but is not on the File base.
    - The File base on Bases (open on the left for a modifier) is the correct BASE but has square corners: give it the rounded radius of the file-chart look.
    - file-check, file-plus, file-text: modifier in the wrong place (drawn inside the page). Every file modifier sits in the cut on the left edge, the way file-chart does.
    So: fix the base radius once, then rebuild every file-* on it with the modifier in the cut. The same pattern (one base, one modifier spot) for every family with modifiers.
34. Chess: no black/white sets, these are icons, not colours. Each piece is ONE icon with its solid twin (outline + solid). chess-*-black and chess-*-white go out (old names → solid / outline); pick the better drawing of the three per piece, one chess base style for all six; pawn and rook get the solids they lack. The chess package draws its own pieces, so no code breaks.
35. git-branch-up and git-merge are the same three dots in the same spots; only the joining line differs (soft curve vs squared bend). One icon: git-merge stays, git-branch-up becomes an old name for it.
36. hierarchy and hierarchy-bracket are one motif; hierarchy-bracket's drawing is the right style. One icon named hierarchy with hierarchy-bracket's drawing; hierarchy-bracket becomes an old name for it.
37. Toggles in two groups, two drawings of one switch (toggle-oval in actions, toggle-left/right in layout). One toggle family in one group on one switch base: toggle-off (knob left), toggle-on (knob right), toggle-square, toggle-overlay. toggle-oval → old name for toggle-off, toggle-left → toggle-off, toggle-right → toggle-on.
38. row (two stacked blocks) vs rows (box split in rows, point 22): one icon, rows; row becomes an old name for it.
39. Media is partly Signal. To Signal: audio-waveform and sound-bars (into the wave group), and the sliders motif (adjust-sliders, controls-box, equalizer, equalizer-04, equalizer-line-knobs, equalizer-square-knobs) as one equalizer family on one base — dupes merge, equalizer-04 resolved there. Media keeps playback and devices: album, broadcast, captions, cassette-tape, cast, disc, film, film-strip, headphones, keyboard-music, microphone, music-note, radio, speaker, speaker-box, video, video-film, video-off.
40. Out: gear-cycle.
41. home, home-door, navigation-home: three different house drawings. One house base; home is it, home-door built on it, navigation-home becomes an old name for home (same meaning).
42. No navigation- prefix (it was nav-*, a place of use, not a shape). navigation-home → home (point 41), navigation-library → library, navigation-settings(-vertical) → the settings/sliders family, navigation-create → create/plus family. Each is one icon on its family base; nav-* and navigation-* stay as old names.
43. (His idea, supersedes the category grouping and covers points 2, 29, 31) Groups are SHAPES, categories are TAGS. Each group on Interface is one base shape (Brain, File, Folder, Hand, House, Lab, Medal, Trophy, User, Skull …): its base first, then every icon built on it, alphabetical. The old categories (People, Media, Commerce …) become tags on each icon, so search still finds them. Icons with no family sit in one alphabetical group at the end. This is where bases get compared side by side.
44. Alarm clocks: alarm-clock-plus is correct. Out: alarm-clock, alarm-clock-face.
45. Stopwatches: stopwatch and stopwatch-fast are correct (one base). Out: stopwatch-face, stopwatch-gauge, stopwatch-speed-lines.
46. hourglass and hourglass-empty: hourglass-empty's base is correct; rebuild hourglass on it.
47. Clocks: clock is the correct base. Rebuild every clock icon on it: clock-24-hour, clock-cycle, clock-dashed, clock-dotted, clock-face, clock-gear, clock-quarter-marks, clock-reverse, clock-ring, clock-speed-lines, clock-ticks, gauge-timer, timer-reset (the last two join the clock family by shape). Same-drawing results merge as old names.
48. Calendars: one base for calendar, calendar-clock, calendar-grid, calendar-check, calendar-date, calendar-plus. calendar is the base (he did not name one; same as clock).
49. Time, out (supersedes the rebuild parts of 44–48 for these): alarm-clock, alarm-clock-face, calendar-clock, calendar-check, clock-24-hour, clock-cycle, clock-dashed, clock-face, clock-gear, clock-quarter-marks, clock-ring, clock-speed-lines, clock-ticks, globe-clock, hourglass, person-clock, refresh-24-hour, stopwatch-face, stopwatch-gauge, stopwatch-speed-lines, wall-clock-square, watch-24-hour. calendar-check is in the mixer's icon list: it becomes an old name for calendar. hourglass in the editor is a shape name, not the icon, so nothing breaks; hourglass becomes an old name for hourglass-empty.
50. polygon is stretched tall; it must be the regular hexagon (the Polygon/hex part on Bases), true aspect ratio. Sweep: every shape icon that is a squashed or stretched copy of a regular shape gets its true proportions.
51. Out: hexagon-nut (stretched hexagon base, no use).
52. triangle-down is a different drawing (smaller, with a bar on top) — it is not triangle turned down. Make triangle-down the triangle base rotated 180° (outline + solid); the bar version goes out (unused).
53. flag and pennant are both flags: one icon, flag (used in code); pennant becomes an old name for it.
54. All four Interface dithers (dither-checker, dither-dot, dither-drift, dither-flow) move to Signal's dither group, on that group's base; any that draw like an existing Signal dither merge as old names.

## W10 — Interface page, fixed — TALK: waiting on his go

Raised 2026-11-28 after W9 split Interface into 104 one-shape frames plus Other (groups of 2 and 3, against W8's rule that groups of 1 to 3 merge). His words: *"do you think I wanted groups with 2 icons"*, *"MIKLLLION SMALL GROUPS"*. What he asked for (W9 point 43) was the same shape side by side so bases can be compared, in about as many groups as before.

### 10.1 — State after the stop
- The W9 agent was killed mid round four (moving icons back out of Other). I read the Interface page in Figma and the code myself and list what round four left half-done.

**Acceptance:** a list of every icon round four touched, each marked finished or half-done; gates and the alias check run once.

### 10.2 — 12 to 15 groups — built 2026-11-28 by hand (12 groups, 319 icons), page not yet screenshotted
- Interface goes back to 12 to 15 groups, each one frame like Signal's. Inside a group, each shape family sits together: base first, then its members, families alphabetical. Other is folded into the groups.
- Draft groups, named by what they draw: Arrows, Pages (file, document, notepad, scroll, clipboard, receipt), Folders and boxes, People, Screens and devices, Charts, Data (database, server, cloud), Talk (message, mail, bell), Time (clock, calendar, hourglass, stopwatch), Places (map, pin, globe, home), Tools (edit, gear, search, filter), Shapes, Code, Media, Objects.
- The 104 frames' wrappers go to `_trash` with `_` names; icons and their names untouched.

**Acceptance:** 12 to 15 group frames on Interface; 0 groups under 8 icons; 0 frames called Other; every family's members sit next to their base. I check this on a screenshot of the Interface page in Figma, not on files.

### 10.3 — Bases for what round three moved to Other
- The icons that draw their family's shape go back on that base (size version or cut, as in round three); solids follow their outline.

**Acceptance:** basecheck2 reads 0 misses over every family; strokes 1.5 (1.25 on marks); gates and aliases clean; I look at the Interface page in Figma before he hears anything.

### Time
One agent run, about 2 hours, with me screenshotting the Figma page after 10.2 and after 10.3. If 10.2 looks wrong on the page, I stop it there.

## W11 — Interface review, noted 2026-11-28 (his points while reviewing `↳ Interface` in Figma; noted, not built, waiting on his go)

### 11.1 — Container-square-line: the chevron sits off centre — TALK
His words: "wrong placement of the arrow, its should be in the middle... that goes for all those using that base" (his screenshot: `Container-square-line/output`, a square with a divider on the left and a chevron in the right pane).
- Cause: the chevron is placed by hand in each output, not centred in the pane the divider leaves.
- Fix on the base, once: the chevron's centre sits on the centre of its pane, on both axes, in every output of `Container-square-line` (the sidebar and panel open, close, collapse and expand icons).
- Acceptance: in every output of the base, the chevron's centre is within 0.25 of the centre of its pane (divider to the far edge) on x and y. Then re-export those icons to code and run the three icon checks.

### 11.2 — Corner icons are off the corner set — TALK
His words: "why are the corners 4.5 radius?" The rule is the `icon-corner` set (sharp 0, soft 2, round 4, bubble 6, full 9), exported at soft.
- `corner-top-left`, `corner-top-right`, `corner-bottom-left`, `corner-bottom-right`, `corner-radius` and `corner-independent` are drawn at 4.5, on no step.
- Acceptance: each of the six reads its radius from `icon-corner`, and its exported path has a radius that is a step of the set.

### 11.3 — The square corners icon is missing — TALK
His words: "we are also missing a square corners icons arent we?" (his screenshot: four corner marks).
- `corner-independent` is the four corners rounded; there is no version with four sharp corners.
- Acceptance: one icon of four sharp corners exists on the corner base, in Figma and in `packages/icons`, tagged and in the inventory.

## W12 — Interface page: groups are bases, not topics — TALK: waiting on his go

**Raised:** 2026-11-28, his review of `↳ Interface` (section 11:4554) in Figma. Points verbatim:
- "make sub auto layout groups inside the groupings f.e. 'clipboard' group and 'file' group so its clear what uses the same base"
- "Im not askign for grouping of no shared base … the whole premis is to group SHARED BASE"
- "if f.e. clipboard is base then why isnt it listed at the bottom ? like before listed"
- "there are multiple 'shapes' in layout and 'time and place'"
- "why isnt there circle , square, etc. I SAID CATEGORY BY SHARED BASE... dont you think those things are grouped togeteher by base??"

**Status:** Pages is built this way (2026-11-28: rows by drawn shape, ten base tiles at the bottom, 51 icons). The other 11 groups are still my topic names from 10.2. Nothing else built.
**Cause:** 10.2 sorted 103 shape frames into 12 groups by subject (Layout, Time and places, People, Data, Talk…), so one group holds several bases and the big bases (circle, square) have no group at all.
**How a phase closes:** the acceptance line, then one look at every group in Figma against its base tile. No artifact; he reviews in Figma.

### 12.1 — Every group is a base — TALK
- A group is named for its base and holds only icons drawn on it: Square, Circle, Lines, Arrow, Triangle, File, Clipboard, Notebook and so on, read from each icon's own component in the iconset file, then checked by eye (the Figma filing put receipt under File and scroll under Notebook; the drawing decides, not the filing).
- A variation of a base is a row inside that base's group, never its own topic group: notepad, manual and scroll rows the way Pages has them.
- The topic groups go: Layout, Time and places, People, Data, Talk, Screens and devices, Charts, Tools and Folders and boxes are emptied into base groups. Emptied frames go to `_trash` with the `_` prefix.
- Open for him: the W8 rule said no group under 8 icons. By base, some groups will be smaller. My reading, for his review: a small base keeps its own row inside the closest larger base group (the way `files` sits in Pages), never a topic bucket.
- Acceptance: 0 icons sit in a group or row whose base is not the one they are drawn on; 0 groups carry a topic name; the icon count on the page is the same before and after (320).

### 12.2 — The base is shown at the bottom of each group — TALK
- One tile per base or variation row, in the old format (the library-util Annotation over a tile with the plain base icon and its name), as built on Pages.
- A row whose plain base icon does not exist gets it built on the base first, in Figma and in code (as `notepad` and `receipt-empty` were), named to him.
- Acceptance: in every group, the number of tiles equals the number of rows, and each tile's icon is the first icon of its row.

### 12.3 — Header counts and code — TALK
- Each group header says its own count. Code folders in `packages/icons/src/kol-icon-set-interface/` and the inventory groups follow the same bases.
- Acceptance: every header number equals the cells in its grid; `pnpm validate:icon-tags`, `validate:icon-fills` and `validate:icon-duplicates` are clean; every alias resolves.

### Time (W12)
About 30 minutes, done on the main thread, no agents: one read of every icon's base (one script, as on Pages), one move script, the base tiles, then one look at each group. (My first figure, 2 hours, was wrong: his words, "you are not doing a two hour read".)

## W13 — Interface page stands on its own: plain icons, few good bases on the page — TALK: waiting on his go

**Raised:** 2026-11-28, his idea while reviewing `↳ Interface` (652:230837). Points verbatim:
- "it seems everyting takes forever. when it shouldnt have to"
- "in interface page, we disconnect from the 'BASES' icons. and keep shared as COMPONENTS on the page, we use FEW but cood bases?" (his screenshot: the base tiles at the bottom of Arrows)
- "I just wanted you to use an arrow.. because IT WASNT WORKING"
- "why is this totally different now? why did you change the icon?"

**Status:** DRAFT, nothing built.
**Cause:** every Interface icon is an output of a base on the Bases page, built from nested parts and switches. A part is shared by icons nobody can see from the icon itself, so one edit ripples (2026-11-28: snapping two head strokes for `log-in` broke `expand-cross` and the folds), and every small fix needs a read of the whole chain first.
**Laws carried:** nothing deleted (Figma to `_trash` with `_`, files to `_tmp/`); code only follows a Figma change he has seen; he reviews in Figma, no artifact; a fix never changes how an icon looks unless he asked for that look.
**How a phase closes:** the acceptance line, then one look at the page in Figma.

### 13.1 — Icons become plain drawings, cut loose from Bases
- Each icon component on the page keeps its name and place; its nested base and output instances are detached and flattened to plain vector layers inside it, strokes still live at 1.5, hidden layers gone.
- The Bases page is left exactly as it is. It is no longer the source for Interface. Signal and Editor are not touched.
- Acceptance: 0 instances inside any Interface icon point at a component on the Bases page; the SVG export of every icon is the same before and after (path data compared by script, 0 differences); the icon count is unchanged.

### 13.2 — Few good bases, as components on the page
- A base is a component that lives on the Interface page, in its tile at the bottom of its group (the tiles built 2026-11-28 on Pages, Arrows and Charts). Icons in that row hold an instance of it at real size, on whole pixels, 1.5 stroke; what an icon adds is drawn on top as its own layers.
- Few: a base exists only where several icons really draw the same shape (arrow, chevron, caret, file, clipboard, notebook, notepad, bars, pie, table and the like). A row without a real shared shape gets no base and no tile.
- TALK, his: the list of bases per group. I propose it group by group from the rows; he strikes or adds before I build that group.
- Acceptance: every tile holds a component, not an instance of an icon; every icon in a row with a base holds exactly one instance of that base; the SVG export of every icon is still the same as before 13.1, 0 differences.

### 13.3 — `log-in`, `log-out` and `expand-cross` back to their look, on the arrow base
- The three I changed on 2026-11-28 go back to how they looked, built from the page's arrow base instead of loose strokes: the arrow at the icon's own size and 1.5 stroke, the bracket at radius 2 as he ruled.
- Acceptance: in `log-in` and `log-out` the arrow is 10 long with a 1.5 stroke; in all three the shaft ends exactly on the head's tip (overshoot 0); each holds instances of the arrow base and no loose arrow strokes. Then the three are written to code and the icon checks run.

### 13.4 — Docs follow
- `docs/operations/10-figma/04-icon-export.md` and `docs/documentation/02-icons/02-loader.md` say the bases live on the Bases page and the export reads outputs built on them. They are rewritten for Interface: the export reads the icon components on the Interface page.
- Acceptance: neither doc names Bases as the source for the Interface set.

### What this changes in W11 and W12
- W12 (groups are bases) stays, and gets simpler: a group's base is the component in its tile.
- W11.1 (chevron off centre in the panel icons) becomes one move per icon, with no base chain to read.

### Time (W13)
13.1 about 20 minutes (one script per group and the export compare). 13.3 about 10 minutes. 13.2 about 10 minutes a group, built one group at a time on his word, 12 groups. 13.4 about 10 minutes. Main thread, no agents.

## W14 — Square frame, his review points (2026-11-28, noted, not built)

**Raised:** 2026-11-28, his review of the Square frame on `↳ Interface` after the reorg. Points verbatim below, each under its phase.
**Status:** built in Figma 2026-11-28 on his go ("ok square go"), 14.0 to 14.9 except the `instance-inset` solid (14.6, waits on his word). Code not touched. Square is 51 icons. Decided while building, for his look: the four dashed panels sit on their own base `panel-dashed` (a dashed divider cannot be a mark on the solid one); the map base is the folded outline, `map-folded` keeps its part folds and `roadmap` wears the same outline with two full folds; calendar marks moved up to y 11.5, same size; `blocks` solid is the base with its three blocks filled; `square-slash` is 9 long from 8.82 to 15.18, the Signal `ascii-backslash-square` mark, so the two draw the same once this reaches code.
**Laws carried:** nothing deleted (Figma to `_trash` with `_`); Figma only until he has looked, code follows after; a fix never changes a look he did not ask to change.
**How a phase closes:** the acceptance line, then one look at the row in Figma at a size where it reads.

### 14.0 — What a base is (his ruling 2026-11-28, binds every frame, replaces how 13.2 was built)
His words: "look at column and square. tell me what you were thinking here?" (the tiles `square`, `panel` and `columns` all showed the same plain square). "we are not linking everythign THISI SHAPE IS THE SHARED SHAPE right?" (his screenshot: `columns` beside `rows`). Earlier, on `more`: "dots is just a group name not a prereq for being in the group to use dot base".
- A base is the complete shape a family's icons share, not the smallest piece they have in common. `columns` is the base (the square with its two dividers) and `rows` is that base turned. `more` is the base (three dots) and `more-vertical` is it turned.
- An icon is its base as it is, its base turned or mirrored, or its base with its own mark drawn on top. Nothing else.
- A frame's name (Square, Dots, Lines) is only where a family sits. It never means the icons in it are built from a square, a dot or a line.
- Cause of the fault: my pass lifted whatever layers were identical across a row, so three rows each got the same plain square as a "base", and `more` got a single dot.
- To redo under this rule: the Square frame's `square`, `panel`, `layout` and `columns` tiles; then every base made by that pass in Circle, Lines, Dots and Triangle is checked against it. The `line` base under the Math row is the same fault and is checked too.
- Acceptance: no two tiles on the page hold the same drawing; every base tile shows a shape that is, by itself, one of the icons in its row (or that icon without its mark); `rows` holds one instance of the `columns` base, turned.

### 14.1 — Bars use his base, and four bars icons go
His words: "youre still using the wrong base for bars" (his cell `Cell / bars-descending`, node 793:450887, beside the section). "delete icons: chart-bars-baseline, chart-bars-growth, chart-bars-growth-arrow, chart-bars-line".
- The bars base is the drawing in his cell 793:450887. `chart-bars` and `chart-bars-descending` are instances of it (one mirrored), solids included.
- The four named icons move to `_trash`.
- Acceptance: the `bars` tile holds a component whose drawing equals his cell's; both remaining bars icons hold exactly one instance of it; the four names are not on the page.

### 14.2 — `map-folded` and `roadmap` on one base
His words: "use the same base?" (his screenshot: `map-folded` beside `roadmap`).
- One folded-map base; both icons are instances of it, each with only its own extra layers.
- Acceptance: both icons hold one instance of the same base component.

### 14.3 — Calendar: no thick line under the rings when there is a modifier
His words: "modifiers like calendar-date calendar-grid calendar-plus dont need that thick line in the middle … you understand? and these you call 'dots' in the layers, is not dots. nor outline nor anything. if you removed thick line you had more space for modifiers."
- The calendar base is the box and the two rings. The header line belongs to plain `calendar` only; `calendar-date`, `calendar-grid` and `calendar-plus` drop it and their mark takes the freed space.
- Layers are named for what they are (the grid squares are not `dots`, no layer is called `outline`).
- Acceptance: the three modifier icons contain no header line; every layer in the four calendar icons has a name that says what it draws; no layer is named `dots` or `outline`.

### 14.4 — `image-plus` is missing
His words: "why image minus but not plus?"
- Add `image-plus`, built like `image-minus` on the image base.
- Acceptance: `image-plus` exists in the Image row and holds one instance of the image base.

### 14.5 — Solids to remove
His words: "remove 'solid' variants of roadmap, image, broswer code, browser-check".
- The four solid variants move to `_trash`; each icon stays as a single outline component.
- Acceptance: none of the four icons is a component set.

### 14.6 — `instance-inset` solid and the blocks pair
His words: "instance-inset solid is not correct", "blocks variants dont share base?"
- `instance-inset`'s solid is redrawn from its outline. TALK: he shows or says what is wrong with it before I redraw.
- `blocks` outline and solid are built on one base.
- Acceptance: `blocks` solid=false and solid=true hold an instance of the same base; `instance-inset` solid passes his look.

### 14.7 — Panel and Layout rows are one family
His words: "why are these seperate?" (his screenshot: the Panel row above the Layout row).
- `layout` and `layout-sidebar-dots` join the Panel row. Which shape is the family's base follows 14.0: the complete shared shape (the square with its one divider), turned for left, right, top and bottom, not a plain square.
- Acceptance: one row holds both; the Layout row and its tile are gone; the row's base tile shows a panel with its divider, and each panel icon is that base as it is, turned, or with its mark on top.

### 14.8 — Centre the arrow in the panel and sidebar icons
His words: "panel-right-close, panel-right-open, panel-top-close, panel-top-open, sidebar-collapse, sidebar-expand >>> I already explained this CENTER THE FUCKING ARROW like i did here" (his frame `Container-square-line/output`, node 793:371638). Same point as 11.1, which this replaces.
- In each of the six, the chevron sits in the middle of its pane, the way his frame 793:371638 has it. `panel-bottom-close` and `panel-bottom-open` are checked the same way.
- Acceptance: in every one of the eight, the chevron's centre is within 0.25 of the centre of its pane on both axes.

### 14.9 — `square-slash` diagonal is too long
His words: "square-slash has diag too big, relative to OThER CONTAINER ICONS f.e. in signal?!"
- The slash is drawn to the same inset the Signal set's container icons use for a mark inside a square (measured from those icons, not guessed).
- Acceptance: the slash's end points sit at the same distance from the square's edge as the mark in the Signal container icons, within 0.25.

### Time (W14)
About 45 minutes in Figma, main thread, no agents. 14.6's redraw waits on his word.

## W15 — The fix: a folded icon is right before he looks (2026-11-28) — DRAFT

**Raised:** 2026-11-28, his review of the not-placed icons being folded into `↳ Interface`. Points verbatim:
- "DONT FUCKIGN USE NAMES … thats the worst metric … USE YOUR FUCKING EYESE"
- "we are NOT connceting everything, we are only connecting shared shapes... remember???"
- "ur 100% happy with how you folded them in, correct place, correct size, correct location, no fractions. evrything 100% … just BEFORE I REVIEW????"
- "are you giving me exception?!?! does that mean you are done?" and "if somethign is not checked?!?! is it done?!?!"
- "THOSE ARE HARDCODED CORNERS.. is that allowed?!"
- "you put 4 COMPLETELY different icons in a group that ALL SHARE THE SAME BASE"
- "are you UNABLE to fuckign CHEKC if you BROKE or DIDNOT BREAK icons"
- "file 14.7 x 18, normal?", "why is the corner baked?", "a better size is 16x20"
- "why are we deleting work we already did?!" (dollar solid, search, link and unlink)
**Status:** DRAFT. Done already today, outside this plan: 79 icons folded into seven frames (Arrows 44, Pages 55, Square 78, Circle 34, Lines 37, Dots 6, Triangle 10), `file` base redrawn 16 by 20 with corners from the corner setting. Open: everything below.
**Shape:** W › phase › list.
**Laws carried:** Figma only, code follows after he has looked; nothing deleted (`_trash` with `_`); a base is the whole shared shape; a row with a base holds only icons on that base; never change a look he did not ask to change.
**How a phase closes:** the acceptance line read by a script, then every touched icon set under its original drawing and looked at, pair by pair. Only then is he told.

### 15.1 — One gate every folded or touched icon passes (cause: I handed over unchecked work)
- A read-only script, kept at `_tmp/figma/icon-gate.js`, run on every icon I fold or touch before I say anything. It reads the icon and fails on: a part off the half-pixel grid, a curve drawn into a corner where a corner radius should do it, any part bound to a variable, a stroke that is not 1.5 or the 1.25 mark weight, a layer still named after a Bases part, an icon in a row with a base that does not hold that base, a box that is not one of the page's sizes for its kind.
- Its second half is the look: a sheet with each icon under its original drawing, which I read pair by pair.
- Acceptance: the gate prints 0 failures for every icon in the batch, and the pair sheet shows 0 icons whose drawing differs from its original other than a change he asked for. An icon with an open failure is reported as not done, never as an exception.
- Time: 20 minutes to write, then 2 minutes a batch.

### 15.2 — A corner is a plain radius on straight points, on every base (cause: outlines traced with the curves in)
- The `file` base was this. Every other base tile on the page is read the same way: straight points with a plain corner radius. A traced outline is redrawn as straight points. No variables: his ruling 2026-11-28, "DELETE variables and UNBIND them"; the Interface page is unbound (stroke and corner are plain numbers), and the `file` corner is 2 ("its 2 px corner").
- Each base's size is a whole-pixel size. `file` is 16 by 20; `browser` 18 by 14; `square` 18 by 18; `calendar` 18 by 16.
- Acceptance: 0 base components with a curved segment at a corner; 0 base components with a width, height, x or y off the whole pixel; every icon on a changed base passes 15.1.
- Time: 40 minutes for all nine frames' tiles.

### 15.3 — The file marks sit in the bigger page (cause: the base grew, the marks did not move)
- The 23 file icons' marks were placed for a 14.7 by 18 page. On 16 by 20 each mark is re-centred in the left opening, on whole pixels.
- Acceptance: in each of the 23, the mark's centre is within 0.5 of the centre of the opening (y 6 to 18), and no mark part touches the page outline.
- Time: 20 minutes.

### 15.4 — Circle gets its base (cause: nine icons share a whole shape with no base on the page)
- `Interface/circle`, an 18 circle at 3, 3, with a tile on the Circle frame. `circle`, `ball`, `compass`, `help-circle`, `info`, `circle-user`, `ring`, `lifebuoy`, `coins` hold one instance of it.
- Acceptance: all nine hold exactly one instance of the base and pass 15.1; the Circle row holds no icon without it.
- Time: 15 minutes.

### 15.5 — Nodes and Objects folded in, by eye (cause: groups were sorted by a proxy, not the drawing)
- The two suggestion frames still beside the section: Nodes 15, Objects about 100. I go through every icon by what it draws, row by row, before folding. An icon joins a row with a base only if it is that base; otherwise it gets a row of its own kind.
- Each folded icon is cut loose from Bases as a plain component and passes 15.1.
- Acceptance: 0 icons left in the two suggestion frames; 0 icons in a based row without the base; gate 0 failures.
- TALK, his: he looks at the two suggestion frames first, the way he did the other seven, or says fold.
- Time: 1 hour, Objects being most of it.

### 15.6 — The solids come back with their icons (cause: the not-placed frame was built from outlines only)
- Every folded icon that has a solid on the Bases page (`Solids-a/output` and its sister rows, `_originals`) becomes a set with the solid toggle, like the placed icons. `dollar`, `euro`, `pound` and `yen` are the known ones; the script lists the rest.
- Acceptance: for every folded icon with a solid drawing on Bases, the page icon is a set with `solid` true and false; count of folded icons with a Bases solid and no set is 0.
- Time: 30 minutes.

### 15.7 — What left the page today is accounted for (cause: icons moved through three frames and some dropped out)
- One list of every Interface icon name that existed this morning (the 319 placed plus the 266 not placed) against where each is now: a frame, a suggestion frame, `_trash`, or gone. `scissors`, `cut` and the three `shapes` icons are known to be off the page.
- Anything gone is brought back from the Bases page into a frame named `Interface, missing (to place)`.
- Acceptance: the list has 0 names with no location.
- Time: 20 minutes.

### 15.8 — Code catches up — PARKED: until he has looked at each frame
- Folders, `aliases.json`, `tags.json`, `cuts.json` and `docs/documentation/02-icons/01-inventory.md` follow the page, frame by frame, after his look.

### Time (W15)
About 3 hours 30 minutes in Figma, main thread, in the order 15.1, 15.7, 15.2, 15.3, 15.4, 15.6, then 15.5 on his word.

## W16 — Code catches up with the Interface page (2026-11-28) — ✅ built 2026-11-28, publish parked

**Raised:** 2026-11-28, after the agent pass over all nine frames. Points verbatim:
- "lets focus on the icons, are we done?" then "ok lets run through it /p plan it"
- "taking mutli nested components and simplifying them… THATS THE RULE"
- "make undo redo as tags on corner-down-left corner-down-right"
- "cant we just tag that one as square slash?" (an icon that exists elsewhere is an alias, not a second file)
**Status:** 16.1 to 16.8 built 2026-11-28: 457 same, 7 renamed, 9 new, 127 gone, 190 solids gone; set is nine frame folders (471 outlines, 12 solids) plus `held/` (21 icons off the page that this repo's code still names); three icon gates clean, `icon-ink` fails only on six call sites that predate this; variables deleted in Figma. Open: 16.9 publish, and his word on the 21 held icons. Before the build, Figma stood at: Arrows 45, Pages 53, Square 80, Circle 34, Lines 34, Dots 6, Triangle 9, Nodes 41, Objects 170, 472 icons, 16 of them with a solid. Code still holds the old set: 591 outlines and 202 solids in `packages/icons/src/kol-icon-set-interface/`. Open: everything below.
**Shape:** W › phase › list.
**Laws carried:** code follows Figma, never the other way; nothing deleted (files leave to `_tmp/2026-11-28-icons-interface/`); a name that changes keeps working through `aliases.json`; a name with no successor is a retirement on the 30-day ledger; consumer scans run on the iMac, so nothing is dropped or published from the MBP on a "nobody imports" guess; no git.
**How a phase closes:** the acceptance line read by a script, the four icon gates green (`validate:icon-ink`, `icon-tags`, `icon-duplicates`, `icon-fills`), then Playwright on the showcase icons page against the Figma page.

### 16.0 — He runs through the page — TALK
- He looks through the nine frames. Anything he changes or deletes while looking is picked up by 16.1, because 16.1 reads the page as it then is.
- Acceptance: his go.

### 16.1 — One list of what changed (cause: nobody has the diff between the page and the set)
- A script reads every icon name and solid on the page (one read-only Figma call) and every file in the Interface set, and writes one table to `_tmp/2026-11-28-icons-interface/diff.md`: same name, renamed (old to new), new on the page, gone from the page, solid gone.
- Renames come from today's record, not from guessing: `dot-matrix-three-by-three` to `dots-grid`, `eye-almond` to `eye-on`, `heart-half` to `heart-dashed`, `iteration-clockwise` to `iteration-left`, `iteration-counterclockwise` to `iteration-right`, `git-branch-straight` to `git-branch`, `more` to `more-horizontal`.
- Acceptance: every page icon and every code file sits in exactly one column; the five column counts add up to the page total and the code total.
- Time: 20 minutes.

### 16.2 — The drawings (cause: code holds the old nested exports)
- Every page icon is exported from Figma as SVG and written through `scripts/import-figma-icons.mjs`, which keeps a copy of each file it replaces. New icons are placed with `--new`.
- Acceptance: the Interface set holds exactly 472 outline files and 16 solid files; in every file the viewBox is 24, every stroke width is 1.5, color is `currentColor`, and there is 0 `<mask>`, `<defs>` or `<clipPath>`; `validate:icon-ink` and `validate:icon-fills` pass.
- Time: 40 minutes, one export read and one import.

### 16.3 — Names, aliases, tags, cuts (cause: the page renamed, merged and re-tagged icons)
- Each rename gets an alias from the old name. Each solid that left the page has its `-solid` file moved out and its entry removed from `cuts.json`. Tags move with their icon; a renamed icon keeps its tags.
- `undo` and `redo` become tags on `corner-down-left` and `corner-down-right`. The existing aliases `undo` to `rotate-left` and `redo` to `rotate-right` stay unless he says otherwise.
- Acceptance: every old name in the renamed column resolves through `aliases.json` to a file that exists; `validate:icon-tags` and `validate:icon-duplicates` pass with 0 new baseline entries.
- Time: 30 minutes.

### 16.4 — Folders follow the nine frames (cause: code folders are the old topic groups)
- `kol-icon-set-interface/` gets nine folders named for the frames (arrows, pages, square, circle, lines, dots, triangle, nodes, objects), each icon in the folder of its frame. Names are flat, so no import path changes for a consumer.
- Acceptance: 9 folders, 0 files outside them, the per-folder file counts equal the frame counts; `iconNames.js` exports the same names as before the move plus the new ones.
- Time: 20 minutes.

### 16.5 — Icons that left the page — TALK
- These are in code and no longer on the page with no successor: the 15 he deleted from Objects, `images`, `scroll-pen`-style removals of the morning, and whatever 16.1 lists as gone. My proposal: their files move to `_tmp/2026-11-28-icons-interface/retired/`, each name goes on the 30-day ledger, and the drop is published only after the consumer scan on the iMac shows who still uses them.
- His ruling: retire all of them this way, or keep some in code although they are off the page.
- Acceptance after the ruling: 0 names in the gone column without a ledger row; 0 files removed that the iMac scan shows in use.

### 16.6 — Docs follow
- `docs/documentation/02-icons/01-inventory.md` lists the icons under the nine frames with the new counts. `docs/documentation/02-icons/04-authoring.md` gets the drawing rules he set today: a base is the whole shared shape, one component and its shapes, 2 px plain corners, 1.5 stroke with round caps, whole pixels, outline only.
- Acceptance: the inventory's count per group equals the folder count; every icon name in the inventory exists as a file or an alias.
- Time: 20 minutes.

### 16.7 — The showcase shows the page
- Playwright opens the showcase Interface icons page on a task-scoped server and reads every tile.
- Acceptance: 472 tiles, 0 empty or broken glyphs, 0 console errors; a contact sheet of the rendered set looked at against the Figma frames, frame by frame.
- Time: 20 minutes.

### 16.8 — The two variable collections go — TALK
- `icon-corner` and `icon-stroke` still exist in the iconset file because Bases, Signal and Editor use them. He said "DELETE variables and UNBIND them". My proposal: the Figma agent unbinds those three pages keeping every value, then deletes both collections.
- Acceptance after the ruling: 0 variable collections named `icon-*` in the file; 0 bound variables on any page; no icon on those pages renders differently.
- Time: 30 minutes, one Figma agent run.

### 16.9 — Publish — PARKED: after 16.5 is ruled and the iMac scan has run

### Time (W16)
About 2 hours 30 minutes after his go: one kol-build-agent run for 16.1 to 16.4, 16.6 and 16.7, one short Figma agent read for the export in 16.2, and one Figma agent run for 16.8 if he rules it.

## W17 — Wrap-up of the Interface icons (2026-11-28) — 17.1 and 17.2 ✅ built 2026-11-28; 17.3 and 17.4 parked

**Raised:** 2026-11-28, end of the day's run. Points verbatim: "can we wrap this up, what do you need to finish??"; on the warning icon, his own drawing at `954:396475`: "maybe this? althoguh I just dont really like it, but maybe solid ?".
**Status:** DRAFT. Page and code agree at 483 icons after W16 and its round 2 (held folder emptied, Signal twins aliased, tagging pass, `user-circle` aliased to `circle-user`). Open: the three phases below.
**Shape:** W › phase › list.
**Laws carried:** Figma work by the kol-figma-agent, code by the kol-build-agent; nothing deleted; every other meaning is a tag; no publish from the MBP on a "nobody imports" guess; no git.
**How a phase closes:** the acceptance line read by a script, the icon gates, one look by the main thread.

### 17.1 — The warning icon — ✅ built 2026-11-28 (cause: `alert-triangle` resolves to an empty triangle)
- His drawing in the sketch cell (`954:396475`: the triangle filling the box with the exclamation mark inside) becomes `alert-triangle` on the page as a set: outline as he drew it, solid as the same triangle filled with the mark cut out. It goes in the Triangle frame; the sketch frame `958:1029` goes to `_trash`.
- Code: `alert-triangle` and `alert-triangle-solid` become real files again in `triangle/`, the alias to `triangle` is removed, tags warning, alert, caution, error, attention.
- Acceptance: page and set both at 484 icons; `alert-triangle` resolves to a file, not an alias; the three icon gates pass; the six warning call sites render the new icon.
- Time: 20 minutes, one Figma agent step and one build agent step.

### 17.2 — The record — ✅ built 2026-11-28 (cause: the day's rulings live only in this session)
- W16's status line carries round 2. One session log for the afternoon, AGENT-CONTEXT updated.
- Acceptance: the log exists and names the counts (483 or 484), the retired folder and the ledger section.
- Time: 5 minutes, on his `/log-work`.

### 17.3 — Publish — ✅ built 2026-11-28: `@kolkrabbi/kol-icons@0.73.0`, on his word ("no one is doing anything in imac.. move along"); the repos on the MBP were scanned and seven retired names in use got aliases
- 107 icon names and 187 solids left the set with no successor. Aliases cover every renamed or merged name, but a consumer that uses a retired name would lose its glyph on the bump. The scan of the consuming repos runs on the iMac; after it, the icons package is published and the retirement section gets its dates.
- Acceptance: the iMac scan lists 0 uses of a retired name, or each use is moved to a live icon first; then the registry shows the new version.

### 17.4 — The Figma library gets the icons — running 2026-11-28, after the publish (cause: the library's Iconset page still holds the old set)
- His words: "and you have to update figma with the icons". The published library `❖ library--kol-ds-ui` (`n48kE2bJtrFjl7wxst30xH`), page `↳ Iconset` (`29:2`), is where every other Figma file takes its icons from. It is brought in line with the code set, which now equals the iconset file's Interface page.
- A master whose name stays is updated in place, so instances in other files keep their link. A renamed icon keeps its master and takes the new name. A master whose icon left the set moves to the library's `_trash` page with a `_` prefix. New icons get new masters. Solids follow the set: 14 icons keep one.
- Drawings come from the code files (`packages/icons/src/kol-icon-set-interface/<frame>/`), not redrawn. The page's layout follows the nine frames.
- Publishing the library is his click.
- Acceptance: the Iconset page's Interface masters equal the code set name for name (0 missing, 0 extra outside `_trash`); a sample of 40 masters exported as SVG matches its code file at 0.1 px; the library's two audit scripts (`invalid-assets.js`, `nesting-check.js`) report 0.
- Time: about 1 hour 15 minutes, one Figma agent run, after 17.3 is published.

### Not in this plan
- The six `icon-ink` call sites that fail the ink gate predate this work.
- Lobby tickets parked by him: KolboxAccentBlueAndSecondary, KolboxTooltipDelayAndSize, KolboxInputPlainTextField; unread: FigmaDocFrameRule, LogoShapes, LogoShapesReorganized.

### Time (W17)
About 25 minutes for 17.1 and 17.2. 17.3 waits for the iMac.

## W18 — Library leftovers and the text-format icons (2026-11-28) — ✅ built 2026-11-28 except 18.4 (parked)

**Raised:** 2026-11-28, his look at the library's `↳ Iconset` page after the sync. Points verbatim:
- On the Kolbox Icons section (`2323:14369`, set `2323:14775`): "why are these oq-64? where are the solid versions of f.e. [the align icons]", "was this like this in iconset?? [corners with a dashed inner line]", "not eyedropper", "what the hell is no-paint?", "where is the outline version of Bold? whats going on here?"
- "where is my outline B? and we also are missing strikethrough 'S'? in Writer in FXR we use super bad [B I U S A typed as letters] we need to account for this. do we have italic capital I?"
- On the Figma file list in the docs: "who cares, its anohter session to untangle that figma knot".
**Status:** built 2026-11-28 on his `/g get it done all of it`: `@kolkrabbi/kol-icons@0.74.0` published; iconset file's Editor page has the frames `Stroke` (`968:50764`), `Text format` (`968:50990`) and `Kolbox tools` (`969:50782`); the library has a master for every Editor and Signal code file, the Kolbox section's 134 tiles are instances of real masters and the old `Icon` set is in the library `_trash`; ticket `WriterFormatIcons` filed to kol-fxr. Decided for review: `italic` keeps round ends, `text-color` joined the row, 47 Kolbox-only glyphs lifted as drawn (32 files after 15 turned out to be existing drawings and became aliases), for the 16 same-name different-drawing cases the code set won (`_tmp/2026-11-28-icons-interface/kolbox-only.md`). Open: his library publish click; 18.4.
**Shape:** W › phase › list.
**Laws carried:** the iconset file is the build file (iconset file, then code, then library); every other meaning is a tag; nothing deleted (`_trash` with `_`); do exactly the asked change and nothing on top; Figma work by the kol-figma-agent, code by the kol-build-agent; no ticket to another repo without his word.
**How a phase closes:** the acceptance line read by a script, the icon gates, one look by the main thread, then he is told.

### 18.1 — The Kolbox `Icon` set is trashed (cause: it is a stale copy of 148 kolbox glyphs from 2026-11-18, never tied to the masters)
- **Direction, his word 2026-11-28: "we are moving towards trashing this icon set"** (`2323:14775`). Nothing new is built on it. What is good in it is lifted into the real sets first (18.5), then the set goes.
- What it is: one component set `Icon` with 148 `name=` variants, "every glyph kolbox draws". About a third are bound to `oq/64`, the rest have no ink binding; no variant has a solid; some drawings are older than the set (`corner-*` with a dashed inner line) and some names are old (`eyedropper` is `eyedrop`, `paint-solid` is `paint-bucket`, `paint-drop` is `drop`).
- Each tile becomes an instance of the real master from the Interface or Editor section, which carry `oq/96` and their solids. The old `Icon` set goes to the library's `_trash` with a `_` prefix.
- Names with no master in code (`no-paint` is one) are not invented: they are listed in the section as a short "no icon in the set" row for him to rule.
- Acceptance: 0 components left in the section, every tile an instance whose main component sits in the Interface or Editor section; 0 raw or `oq/64` ink in the section; the list of names with no master is written under the phase.
- Time: 40 minutes, one Figma agent run.

### 18.2 — The text-format icons are one family (cause: the editor's format row has no complete, matching set)
- State in code today (`kol-icon-set-editor/typography/`): `bold` (outline B) and `bold-solid`, `italic` (a slanted capital I with serifs, three strokes), `underline`. Missing: strikethrough. The library's Kolbox section shows only the filled B, which is why the outline looked gone.
- Built in the iconset file first, on its Editor page, as one row drawn to one size and weight: `bold` (outline, with its solid), `italic` (the capital I, slanted, flat serifs top and bottom, stroke 1.5 with round caps like the set), `underline` (U over a line), `strikethrough` (S with a line through it, new), and the text-color mark (a capital A over a bar) if he wants it in the row.
- Then code (Editor set, tags: `strikethrough` tagged strike, s, delete text; `italic` tagged i, slanted), then the library.
- TALK, his: whether `italic` keeps the set's round caps (his first reference) or goes to the thin square-cut I (his second), and whether the text-color A joins the row.
- Acceptance: the five (or four) icons share cap height, baseline and stroke in the iconset file; `strikethrough.svg` exists in the Editor set; the three icon gates pass; the library's Editor section holds the same masters.
- Time: 1 hour: 30 minutes Figma agent, 15 minutes build agent, 15 minutes library.

### 18.3 — FXR's Writer uses the icons (cause: its format row is typed letters, B I U S A)
- The Writer toolbar in kol-fxr draws its format buttons as font letters. Once 18.2 is published it should use `bold`, `italic`, `underline`, `strikethrough` and the color mark through `<IconLoader>`.
- That is kol-fxr's code. TALK, his: a ticket to kol-fxr is filed only on his word.
- Acceptance: a ticket exists in kol-fxr's inbox naming the five icons and the kol-icons version that carries them.
- Time: 5 minutes after 18.2.

### 18.5 — What the Kolbox set has that the real sets lack is lifted out first (cause: some of its drawings exist nowhere else)
- The three stroke joins (thin corner with a dashed inner line: miter, bevel, round) live only in the Kolbox set. Code has `join-miter`, `join-bevel`, `join-round` in Signal's `cap` folder as a different drawing (one 5 px bent bar), and the library has no master for them. His word: "its a nice component we shou upgrade it to design".
- The Kolbox drawings become the real `join-*` icons in the Editor set's `design` group: drawn in the iconset file first, then code (the three files move from `kol-icon-set-signal/cap/` to `kol-icon-set-editor/design/`, old drawings to `_tmp/`), then library masters. The three `cap-*` icons are redrawn in the same look and move with them, so the six are one family.
- Every other Kolbox variant is compared by eye with its real master before the set is trashed: a Kolbox drawing that is better than, or missing from, the real sets is listed here for his ruling; none is dropped silently. `no-paint` is the first on that list.
- Order: 18.5 before 18.1.
- Acceptance: `join-*` and `cap-*` are six files in `kol-icon-set-editor/design/` equal to their iconset export; the three icon gates pass; the list of Kolbox-only drawings is written under this phase with a ruling beside each; only then does 18.1 run.
- Time: 1 hour: 30 minutes Figma agent, 15 minutes build agent, 15 minutes library.

### 18.4 — The Figma file list in the docs — PARKED: "its anohter session to untangle that figma knot"
- `docs/operations/10-figma/01-file-setup.md` is behind the folder: five files are missing (`style-kolbox`, `style-minimal`, `ref-des-tols`, `typelab`, `type`) and `float` is now `style-float`.

### Time (W18)
About 2 hours 45 minutes for 18.5, 18.1, 18.2 and 18.3, in that order, after his go and his two rulings in 18.2.
