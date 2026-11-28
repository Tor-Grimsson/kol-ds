# Playbook — Interface icon categories

> **Live work journal.** Append-only, newest at the bottom, real timestamps. One idea per line, no prose.
> Milestone logs: `session-log/`. Plan: `plan-2026-10-31-icon-categories.md`.

**Goal:** kol-icon-set-interface regrouped into the user's 18 categories (2.1); an outline · solid · all filter in the icon browser (2.2).

**Standing rules (non-negotiable):**
- Interface only: signal, identity and external are separate sets.
- Icon names never change; every `<Icon name>` resolves before and after.
- Solid is a variant, not a category.
- The batch (2.3) stays parked: TALK.

---

[22:39 · 2026-10-31] · W1 · plan-2026-10-31-icon-categories.md
  what → W1 ruled as placed (user: "go on both dont stop until done go!"); building 2.1 + 2.2
  note → 2.3 stays TALK (his pick on duplicate drawings)
[22:43 · 2026-10-31] · 2.1 · packages/icons/src/kol-icon-set-interface/
  what → 255 SVGs moved from 25 group folders into 16 category folders (flow, commerce wait for the batch)
  what → showcase gallery ORDER = plan order; interface's category layer dropped (folders are the categories)
  what → inventory + home + loader docs regenerated; external inventory gains social (0.57.0 leftover)
  verify → names before/after 255 = 255, 0 lost ✓ · reachable gate ✓ · cuts 433 ✓ · page renders 16 groups ✓
[22:43 · 2026-10-31] · 2.2 · showcase IconsGallery Type chips
  what → filter already shipped (Stroke · Solid · Color, none = all); no code
  verify → Solid 49 of 255, all solid cut ✓ · Stroke 0 `-solid` ✓
  note → IconBrowser renders an empty first grid cell on every set (signal too) — existing, not this change
[22:44 · 2026-10-31] · W2 · published kol-icons 0.58.0
[22:58 · 2026-10-31] · 2.3 · packages/icons/src/kol-icon-set-interface/
  what → all 559 batch icons (treated copies) in their categories; 50 renamed to the next free -02/-03; flow + commerce folders open
  verify → 814 names, 18 folders ✓ · cuts 992 ✓ · reachable ✓ · Commerce page 39 icons, 0 blank ✓
  note → icon-ink's 4 failures are in component/framework/metric code, not the icons
  what → published kol-icons 0.59.0; ClaudeListIconSet closed, kol-hq receipt returned

[03:22, 2026-11-21] W21.3, iconset--kol-ds-ui page Bases 10:5236
  what → 88 icon bases built (48 shared, 40 category), 186 live properties, 169 examples; tally in _tmp/2026-11-21-iconset-fill/bases-tally.md
  verify → radius, bend radius and icon/stroke changed on three bases, examples followed, values restored
  note → category bases left on Bases (category frames still in progress); 240 kolicon-- import frames from the other run sit loose on Bases at y -400, not mine, untouched

[20:58, 2026-11-22] W3/W4 hosts, iconset--kol-ds-ui Bases 10:5236: File, Folder, Cloud, Calendar, Clipboard rows converted
  what → parts/form/base/output per row (File 46 parts 34 outputs, Folder 13/9, Cloud 15/9, Calendar 10/5, Clipboard 3/6); Icons page pointed; Form/file, folder, cloud, calendar-clipboard lanes and 4 page-host icons retired to 188:10975
  12 marks → heart (Badge-12), plus-small (Badge-12), chart (Pulse-12), left-wide (Arrow-12); new rows Base/code-12, gear-12 (gear, cog, sprocket), branch-12, sun-12, pie-12
  gotcha → setting vectorPaths on a clone drops per-vertex caps (ROUND→NONE); copy cap/join from the source; hidden boolean children vanish from instance.children, so swap nested marks before hiding

[02:16, 2026-11-23] W4 step 4, iconset--kol-ds-ui Bases 10:5236: rows cylinder, bars, align, text-rows, sliders, dots
  what → six new Primitives rows after Base/star (59 outputs for 60 icons); Icons page pointed; six Form/ lanes retired to 188:10975
  gotcha → instance sublayers of originals on the held page load lazily when the current page is Bases: await getMainComponentAsync() on every instance before findAll, or icons come back empty
  gotcha → sub-path matching by point sets must drop the closing duplicate point and sort command letters, else the same closed shape with another start point never matches
  gotcha → round near-square shapes with one size for both axes, or a 3.5 circle becomes a 4x3 oval

[02:42, 2026-11-23] W4 step 4, iconset--kol-ds-ui Bases 10:5236: file-sliders into File; mark-12 retired; nodes into his Nodes row; new rows tree, curve, logic-gates, blocks
  what → 103 icons pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match
  gotcha → building into his row: his form switches can default to true; set every one of them false in each new output or his parts draw on top
  gotcha → cloning a Raw group after removing it fails (node gone); clone the template first, then remove the old groups

[03:13, 2026-11-23] W4 steps 4 and 5, iconset--kol-ds-ui Bases 10:5236: rows letters, magnifier, crossed-out (Primitives), pencil, pointer, person (new Band / Objects)
  what → 67 outputs; Icons page pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match
  gotcha → rounding an open stroke about its centre breaks the joins it meets (pie-search, trend-search); keep exact geometry for any open path whose end lies within 0.6 of another piece
  gotcha → load the held page with `await page.loadAsync()` before reading originals from Bases, and clone a template cell before removing it from the tree

[03:35, 2026-11-23] W4 step 5, iconset--kol-ds-ui Bases 10:5236: rows sparkle, map-pin, award-badge, balance-bolt, brain, broadcast (Band / Objects)
  what → 29 outputs; Icons page pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match
  gotcha → a zero-length stroke (a round-cap dot, cast) rounds to a 1px line and then merges with real 1px ticks; keep zero-length paths unrounded
  gotcha → two copies of one shape that differ by under 0.1 in the original (map-route pins) miss the 0.06 post-rounding merge; 0.12 catches them

[03:51, 2026-11-23] W4 step 5, iconset--kol-ds-ui Bases 10:5236: rows drop-flask, filter-gear, flag, hand, ruler, eraser-scissors (Band / Objects)
  what → 24 outputs; Icons page pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match; script `_tmp/figma/obj-row-2.js` (obj-row.js with the 0.12 post-rounding merge in the file)
  gotcha → a 24 icon that is a gear (gear) is drawn; only a gear sitting on another piece (hand-gear) takes the Gear-12 mark, picked by matching its hole size (gear 2.4, not cog)

[04:07, 2026-11-23] W4 step 5, iconset--kol-ds-ui Bases 10:5236: rows magnet-hourglass, paint-roller, map, tag-loop, audio, food (Band / Objects)
  what → 23 outputs; Icons page pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match
  gotcha → a round-cap dot drawn as a 0.01-long path passes the old `w<0.01` zero-length test and rounds to a 1px line (cake candles); `_tmp/figma/obj-row-2.js` now keeps anything under 0.05 unrounded

[04:45, 2026-11-23] W4 step 5 done, iconset--kol-ds-ui Bases 10:5236: rows games, security, code, chess, design, places (Band / Objects)
  what → 58 outputs; Icons page pointed; six Form/ lanes retired to 188:10975; all checks 0, all looks match after fixes
  gotcha → an EVENODD filled vector (white chess pieces) split into sub-paths draws as a solid silhouette; keep such a vector whole as one part (clone it), never split it
  gotcha → originals with a mask group (eyedrop, pushpin) hand the script a 24x24 filled square; skip `isMask` nodes or retire the part

[05:02, 2026-11-23] W4 step 6 + One-offs sweep, iconset--kol-ds-ui Bases 10:5236: 11 new One-offs rows, 51 outputs moved to One-offs, holding section empty
  what → concierge-bell, attach and nine singles built from originals (`_tmp/figma/oneoff-row.js`); 51 one-part unshared outputs moved to their own rows (`_tmp/figma/oneoff-move.js`, scan `_tmp/figma/oneoff-scan.js`); 62 Icons cells pointed; all looks match
  gotcha → moving a variant out of its set renames it to `Set/output/<value>`, dropping a `_` set before the move; rename after appendChild
  gotcha → the keyline instance in a base is a variant (`small=false`) of set `Base/keyline`; match the set name, not the main component name, or every icon counts the keyline as a part

- 2026-11-23 05:13 — iconset W5 map and W6.1 close: `Map` section on Bases top (util Header, Section label, Type rows, Footer); held page emptied to `_delete Held 2026-11-23`
  gotcha → Raw cells are instances of `_originals` on the held page, and some originals hold instances of old `_Base/*`; walk the chain (moved node → its instances → their main's top on the held page) until it closes before emptying a page

- 2026-11-23 20:24 — Line form rebuilt on new page `Line, rebuilt` (593:10) after Bases: 6 parts, `Line` form (6 switches), `Base/line` (keyline off + exposed Line), `Line/output` (7 variants), 7 category icons; caps are `Line/horizontal` with stroke 6 and cap overridden on the instance, no new part
  gotcha → a variant export can read `5.64001` where its raw reads `5.64` (float32 drift from absolute position); compare exported paths at 0.01

- 2026-11-27 22:40 — W4 Signal round: 10 of 11 points fixed at part or form (cable dashes leveled, Cap row with endpoint mark, dot part 3→5, grad-lin on content container, radial small shapes filled, ramp-down = ramp-up mirrored, diamond inner 6→8, shaper baseline full ink, 11 transport solid sets, ascii-dot-02 and noise to _trash); 6 line-only transport icons FLAGged; keyline off in 355 outputs; 773 exported, 751 written; review https://claude.ai/artifact/JQ3eUvQB529Sf8uuEN8tok
  gotcha → clip on adds nested full-size clip-path groups to every export; strip only the 24×24 clips, keep the 12 mark clips. Export via the REST images endpoint (svg) to disk keeps 480KB of SVG out of context and matches exportAsync byte for byte
- 2026-11-27 23:16 — W5 Signal round two, all 8 points: ascii-dot-02 and the old caps back; octa inner closer (new angle-17-6 part), dith-diamond inner back to 6; radial hex and triangle from one regular part; play/skip-end/skip-start/play-reverse solids filled; 15 new solid sets; 5 transport renames aliased; 6 groups merged into wave, dither, generator. 23 files written, three gates exit 0.
  gotcha → a vector whose region carries `fills: []` ignores the node fill on export; strip region fills with setVectorNetworkAsync at the part before building a solid twin on it.
- 2026-11-27 23:34 — W6 Signal names in full: 61 files renamed family-first, no abbreviations, in Figma (Signal + Bases: icons, outputs, parts, labels, Categories grid) and code; old names aliased; paint-noise to _trash/_tmp, alias wave-random; seq-a..d kept and listed. Gates tags, fills, duplicates exit 0.
  gotcha → raw import instances (`_name`) and `_originals` keep his import names; rename by token only outside `_` layers, case-insensitive so part families like `Wave-rnd/…` follow.
- 2026-11-27 23:43 — W7 Signal finish: Dots/hexagon-3 and Dots/triangle-3 vectors 3 by 3 about 12,12 on Bases; radial-hexagon and radial-triangle re-exported and written (the other 17 Dots outputs hide those layers, unchanged). dither-gear, dither-grid, line-circle, line-line: no Figma component, used by rack and design-editor, kept. Gates tags, fills, duplicates exit 0; 200 aliases resolve. W4 to W7 closed.
  gotcha → "empty file" in a plan note meant "no Figma cell", not 0 bytes; read the file and grep its users before retiring.
- 2026-11-28 01:50 — W8 Interface: 107 names in full words, 21 identical drawings merged as aliases, podium-02 and equalizer-04 listed for him; 175 solid twins built from the outline parts; 68 code-only icons built on Bases (Built from code band) and placed in their grids; gates clean.
  gotcha → set relativeTransform BEFORE setVectorNetworkAsync on a split part, or the vector lands wrong and identical splits merge; and a REST svg export adds clip groups and float noise, so diff numerically before writing.
- 2026-11-28 02:23 — W8 solids round two: 76 Interface solids redrawn as filled bodies with inner lines knocked out (Solid bodies section on Bases, one part per icon behind a base boolean); 20 line-only twins withdrawn; database-globe flagged; gates clean.
  gotcha → in a plugin run, set relativeTransform before vectorPaths on a new vector, compare nodes by id not by object, and never read an instance's children without switching to its page first.
- 2026-11-28 04:10 — W9 Interface round: 58 names out, 36 merged, chart-/toggle-/message-/settings- renames, his named families on one base (file, calendar, clock, hourglass, home, battery, desktop, chart bars, receipt, notepad, scroll, folder, message, chess), Interface regrouped into 120 shape groups with old categories as tags, wave/equalizer/dither to Signal; gates clean, 409 aliases resolve; 9.2 not closed (64 groups still mix bases).
  gotcha → a use_figma script that throws rolls back every change it made; never put a read of a removed node after the writes. Fresh nodes report stale absoluteBoundingBox: build boolean solids in a work frame at the page origin, lift vectors by their stored absoluteTransform, and fill a clone only after rewriting its vectorPaths (region fills `[]` ignore the node fill).
- 2026-11-28 04:50 — W9 round two: 9.2 closed (0 Interface groups with two bases); groups follow the drawn shape (104 + Other), 60 same-shape icons moved onto their family base, every file-* mark in the left cut, document family into file, chess pawn and rook solids, Signal equalizer pair and dithers on their bases, generator-gradient → rows; gates clean, 414 aliases resolve.
  gotcha → moving an icon to another base: never rebuild it from its leaf parts (instance fill and stroke overrides and loose vectors are lost); make one part from a detached copy of the old drawing (hidden layers and leftover instances removed), then the new variant is the empty family base plus that part. And a part name reused by findOne can hit an older component with the same name: edit the component the variant's instance actually uses.
- 2026-11-28 05:00 — W9 round three: Database row rebuilt on a visible scaled database base plus its mark (outlines and solids), outline-path check 0 misses on the row; 154 members in 70 groups still copy their shape.
  gotcha → a scaled base is an instance of the base icon's output variant: rescale(s), set every nested stroke back to 1.5, then place by the base's geometry box (x = cx - 12.05s for the cylinder); the REST export bakes the transform, so the check normalises each path by its own box before comparing.
- 2026-11-28 05:31 — W9 round three: 29 icons rebuilt on a base part (size versions and cuts, 1.5 stroke, section W9 base versions), 106 word-only icons to other; outline-path check 0 misses over 103 groups, gates clean.
  gotcha → a cut is computed from the base's own paths (split each segment where it comes within 2.75 px of the mark, de Casteljau at the run ends), so the cut provably lies on the base; boolean cuts of a fill need a work frame at the page origin, and outlineStroke() drops its result on the current page, not in the parent.
- 2026-11-28 16:54 — W17.4: library `↳ Iconset` Interface set equals code 0.73.0 (483 masters in nine frames arrows → objects, rows from page-icons.json; 389 updated in place, 74 renamed by aliases.json, 20 new, 441 masters and 48 dropped solids to `_trash` with `_`; 14 solid sets); 40 sampled exports match code at 0.0016 px; invalid-assets 0/0.
  gotcha → a variant appended out of its set to another page is renamed `set/old-name`: re-strip the prefix after the move or the `_` trash prefix is lost and it still publishes.
