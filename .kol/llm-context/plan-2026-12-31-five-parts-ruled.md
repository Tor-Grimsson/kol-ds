# Plan: the five parts, ruled

**Raised:** 2026-12-31, his word: "I need a plan with everyting we talked about, why? SO I CAN KNOW YOU UNDERSTAND and that its writtten donw". It follows `plan-2026-12-31-undrawn-parts-and-what-is-left.md` (built), whose five pictures he read. His points are quoted under each phase.
**Status:** built 2026-12-31, the whole loop. 2.2 and 2.3 closed on a written reason.
**Shape:** W › phase › list.
**Laws carried:** no new part and no Figma master where an existing part does the job. A hand-built copy of an existing part is replaced by that part, and he is shown it after it is replaced, never before. A name says what the thing is. A rename keeps the old name working for one release, with a ledger row. Nothing is deleted. No Figma work in this plan. No work starts before his go.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## What he ruled, 2026-12-31

| Thing shown | His words | What it means here |
|---|---|---|
| The chart entry recording | "thats just motion on any chart?" | Yes. A prop on every chart, from kol-hq's ticket. Not a part. Nothing to do. |
| `GrowthLineStage` | "is a loader effect, you want to make a canas showcase for that one loader? with motion?" and "maybe rename Growth line stage to something that indicates what it is?" | No page, no master. Renamed `LoaderGrowth` (1.1). |
| KineticPanel's path pad | "how is this not super close to or already handled in bezier? its just vector nodes?" | It is a small copy of what `Bezier` and `PathNodeOverlay` draw. It uses them (2.2). |
| KineticPanel's element row | "why are you showing me fucking that? show me when youhave actually replaced it!" | Replaced with an existing row, then shown (2.1). |
| `LoopPreview` | "this is a component? seperate then just output? ... I just wonder how many outputs we can need?" | Not a component: a canvas the app paints into. The outputs are counted (3.1). |
| The window round it | "its definitely used often, like in generate, and color and this and that, does it have a showcase?" | It is `WindowFrame`, which has a page. `WindowExport`, `WindowGenerator` and `MotionWindow` are that frame filled for one job. `WindowNew` is built on the dialog, not on the frame. No new page. |
| WindowStroke's line samples | "stroke style? needs to be a component? in figma its just 2" | Not a component. Nothing is made. Left as it is. |
| The field map strip | "how is it different from what we made fro the gradients?" | To be read (2.3). I said `ColorRamp` does this and that was wrong: `ColorRamp` is a row of colour chips for token pages. The gradient bar we made is `GradientBar`, inside `PickerFill`. |
| The preview pad | "this needs to be another preview component? are we sure we are thinking about what we are doing? im not surprised we have 700 components if we work like this?" | No new preview part. It is counted with the outputs (3.1). |

The end of it: none of the five gets a new part, a page or a master.

## W1: A name that says what it is

### 1.1 `GrowthLineStage` is `LoaderGrowth`: half built 2026-12-31, unchecked

- An agent was started on this without his go and stopped mid work. What stands: `LoaderGrowth.jsx` holds the part, `GrowthLineStage.jsx` is a thin old-name file, the index exports both, the ledger has the row, `apps/layouts` and the framework's loader were moved.
- Left: read every file it touched against the rename (some docs and `scripts/data/usage` files still carry the old name), then the two single checks.
- Other repos are not touched: kol-atlas uses the old name, which keeps working for one release, and gets a ticket.
- State 2026-12-31: read and checked. The old name is left only in the old-name file, the index, the ledger row, changelogs, the verdicts' old-name row and the Figma history lists. Retirements and roster read clean. No ticket to kol-atlas: it names the part in one comment and imports nothing, and it is frozen on his ruling of 2026-12-25.
- **Closes when:** `grep -rn GrowthLineStage packages apps docs scripts figma` reads only the old-name file, the index's old-name export, the ledger row, changelogs and generated history; the retirements check and the roster check read clean; kol-atlas's lobby holds the ticket.

## W2: Hand-built copies become the existing part

One cause for all three: a part drew something by hand that an existing part already draws.

### 2.1 KineticPanel's element row

- The Elements list builds each row by hand from a Checkbox, a number, the text and a duplicate Button. It becomes one existing row (`FileRow`, `NavRow`, `LayerRow`, `TreeRow` or `Item`: the one whose own slots carry a check, a lead, a label and an action).
- Same behaviour and callbacks. No new prop on KineticPanel. If no row has the slots, the phase stops and says which slot is missing; no row part is stretched to fit.
- He gets the picture after it is replaced: before and after, dark, in `_local/screenshots/`.
- State 2026-12-31: the row is `FileRow`, unchanged. The same scripted clicks before and after gave the same callbacks (select, mark, duplicate, remove), 0 console errors. `FileRow`'s own style shows: unpicked names are full white, the picked one is bolder on a quieter fill. Pictures `_local/screenshots/1140` and `1141`.
- **Closes when:** `KineticPanel.jsx` holds no hand-built element row, the after picture shows it running with 0 console errors, and pick and duplicate call the same callbacks as before.

### 2.2 KineticPanel's path pad

- `CustomPathPoints` draws a pad with a line through dots you drag. `Bezier` shapes a curve by dragging its points, and `PathNodeOverlay` draws a path's points over a canvas.
- Read first which of the two takes a list of points with straight lines between them. The pad then uses it, with the same `points` and `onPoints`.
- If neither can draw straight segments without a change to itself, the phase stops and writes what is missing. Nothing new is made.
- State 2026-12-31: tried on `Bezier`, then taken out. `Bezier` draws the straight lines and hands the points back, but its three mirroring buttons do nothing on points without handles, and it has no way to hide them. What is missing: one prop on `Bezier` that hides them. The tried version is kept in `_local/retired/432-kinetic-custom-path-points/`, its picture is `_local/screenshots/1142`. `PathNodeOverlay` was not chosen: it is laid over a canvas.
- **Closes when:** either `KineticPanel.jsx` imports the existing part and holds no `CustomPathPoints`, with a dark picture and 0 console errors; or this phase carries one line naming what the existing parts lack.

### 2.3 WindowGenerator's field map strip

- The strip is one box with a gradient the app hands it, a label and a value. `GradientBar` in `PickerFill` is the gradient bar we made, with its stops, flip and rotate.
- Read whether the strip is the same thing with fewer controls. If it is, `GradientBar` comes out of `PickerFill` as the one bar and both use it. If it is not (a picture of a field is not a gradient with stops), it stays and the reason is written here.
- State 2026-12-31: two things, nothing changed. The field map is a finished background the app hands in, sometimes conic or repeating, with no stops to edit. `GradientBar` is a type menu with Flip and Rotate and draws no strip; the strip in `PickerFill` is `SliderStops`, which edits a list of stops.
- **Closes when:** either both files use one bar, with a dark picture and 0 console errors; or this phase carries one line of why they are two things.

## W3: How many outputs

### 3.1 The outputs, counted

- His question: "I know we have a few outputs I just wonder how many outputs we can need? theres this, then all the actual outputs then im positive we have thumbnails and scatter of outputs like in monitor?"
- Read the code of every part in the packages that is an output, a preview or a thumbnail (a box something else paints or renders into): `OutputFrame`, `WindowOutput`, `KindPreview`, `MobileThumbnail`, the generator's preview pad, `LoopPreview`, and whatever else the read finds, kol-monitor's included.
- One table in `docs/operations/10-figma/16-design-tools.md`: the part, what it holds, who uses it, and which other row it is the same as. Read from the code, not from names.
- Nothing is merged in this plan. The table is what he rules on.
- State 2026-12-31: the table is in `docs/operations/10-figma/16-design-tools.md` under "Outputs": 8 kinds of box and 4 one-offs. The clearest repeat is the preview column of a tool window, written by hand five times here and once in kol-fxr; the next is the module screen, copied in nine files.
- **Closes when:** the table is in the doc, every row names a file and a user, and he has been pointed to it.

## W4: The verdicts and the release

### 4.1 The five are not drawn

- `WindowGenerator`, `WindowStroke`, `MotionWindow`, `KineticPanel` and `LoaderGrowth` get the verdict `no-drawing` with their reason, and leave "not yet" in `16-design-tools.md`.
- `plan-2026-12-31-figma-after-his-look.md` phase 1.1 is closed with his ruling: no masters.
- State 2026-12-31: done. 0 rows read "not yet"; the sync check reads 353 keep, 281 no-drawing, 0 without one.
- **Closes when:** `16-design-tools.md` reads 0 rows as "not yet", and the five rows in `figma/sync-verdicts.json` read `no-drawing`.

### 4.2 It goes out

- kol-component, next version, with a changelog line for each change of W1 and W2. His go on this plan is his word for that one release. The publish command runs the repo's checks itself; no other check is run.
- State 2026-12-31: kol-component 0.479.0 is on npm, after the publish command's own checks passed.
- **Closes when:** `npm view @kolkrabbi/kol-component version` reads the new version.

## Not in this plan

- A count of hand-built copies across all the packages ("im not surprised we have 700 components if we work like this"): its own read, after this plan shows whether the three here were worth it.
- Merging outputs: after he has read 3.1's table.
- Everything Figma: `plan-2026-12-31-figma-after-his-look.md`.

## The loop

- [x] 1.1 The rename is read and checked; kol-atlas gets no ticket
- [x] 2.1 The element row is an existing row
- [x] 2.2 The path pad uses an existing part, or the reason is written
- [x] 2.3 The field strip uses the one bar, or the reason is written
- [x] 3.1 The outputs table
- [x] 4.1 Five verdicts
- [x] 4.2 kol-component is published

It ends with one report: the element row pictures, what 2.2 and 2.3 came to, and the outputs table.

## Who does what

| Lane | Who | Phases | Owns |
|---|---|---|---|
| A | one `kol-build-agent` | 2.1, 2.2, 2.3 | `packages/component/src/organisms/KineticPanel.jsx`, `WindowGenerator.jsx`, `PickerFill.jsx` |
| B | the main thread | 1.1, 3.1, 4.1, 4.2 | the rename's files, the docs, the verdicts, the release |

One agent holds lane A alone, since 2.1 and 2.2 are in the same file. It is not stopped mid work.
