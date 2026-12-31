# Plan: one window and one output (1 of 3)

**Raised:** 2026-12-31, his review of `_local/screenshots/1143-six-windows-one-frame.png` with eighteen Figma references. His points are quoted in the table below. Cut into three plans on his word the same day ("really 3 plans, fine if we must"): one goal loop each, run in order. The other two are `plan-2026-12-31-controls-from-figma.md` and `plan-2026-12-31-output-copies.md`.
**Status:** BUILT 2026-12-31, the whole loop. Not released: that is on his word after he has seen the pictures.
**Shape:** W › phase › list.
**Laws carried:** the design system owns the UI. An app holds no UI: it hands in data and callbacks. One component with content in it, never one component per content. A count is read from the code, never from names. A theme is values only. A renamed or replaced part keeps its old name working for one release, with a ledger row. Nothing is deleted. A part that changes gets its showcase page and its inventory row changed in the same phase. No Figma library work here.
**How a phase closes:** on its measurable acceptance line. One browser look when the plan closes; motion on a recording.

## What he ruled

| His words | What it means here |
|---|---|
| "tell me this is not the same window? why the fuck do we have 5-6 components for this? it one component using ds control and output component. right?" | Right. One window component. Controls and the output go in it as content (W1, W2). |
| "if output, preview and thumbnail screens cant be consolidated in one component at worst using variants, then what are we even doing here?" | One output component with variants (1.1 here; the other copies are the third plan). |
| "fxr uses ds components, doesnt write or hold it. so this sounds like an audit?" and "yes audit" | Every piece of UI that fxr draws or arranges itself is listed (3.2). |
| "im not surprised we have 700 components if we work like this?" | The same question is asked of every window, not only the six (3.1). |
| "you have to tkae this into the plan consideration" | The window picture is built to in 2.1. The other fifteen are the second plan's. |

## The references

Kept in `_local/tmp/611-figma-references/`. They are read at two pixels to one.

| Picture | What it shows | Where it is used |
|---|---|---|
| `window-this-file`, `window-ui-kits`, `window-guidelines` | One window, three contents. Left: a search field, then rows with icons in named groups parted by lines. Right: a head and whatever the row opens. No preview column | 2.1 |

The other fifteen pictures are the second plan's.

## W1: One output

### 1.1 The one component

- `Output`, in kol-component: a box with a picture in it. The picture is a canvas by ref, an image, or any node. Nothing about where it comes from.
- What changes is a prop: the shape (`aspect`), the ground (plain, checker, black), a head with a live dot, a caption with a size, whether it can be pressed and picked, and `floating` for the one that moves and resizes.
- The table of 2026-12-31 in `docs/operations/10-figma/16-design-tools.md`, under Outputs, is the list of what it must cover. Read each member's code before the props are fixed.
- Who else moves onto it is the third plan. Here it is built, and the window uses it.
- A variant is a prop, never a second component. If one member needs a prop no other member uses, it is written here with the member's name before it is added, so the part does not grow by habit.
- Written 2026-12-31, as this phase asks: `points`, `onPoints`, `onPlace` and `pictureRatio` on `Output` serve one member only, `WindowGenerator`'s lights. The third plan decides whether they stay or leave for a part of their own.
- For the third plan: `Output` does not do `ContentMedia`'s hover zoom and fade in, nor `MediaTile`'s caption inside the picture and its touch more button.
- **Closes when:** `/components/output` draws, from the one part, a preview with head and caption, a checker one, a module screen, a pressed and picked tile, a cover, and the floating one, with 0 console errors; and `Output.jsx` has no branch on who uses it (no prop that names a window or a module).

## W2: One window

### 2.1 The window takes content

- `WindowFrame` is the one window. It has a title, an optional list on the left, the content, an optional output column on the right, and a foot.
- The list takes what the Figma window has: a search field, icons, named groups, lines between them. Today it takes a flat list of steps.
- The output column is `Output`, given as data. No window writes its own column.
- The controls are KOL's. Where the content is a plain list of settings it is a spec drawn by `RailTweaks`, the part that already does that; where it is not, it is KOL controls handed in.
- What `WindowFrame` does today stays: the phone form (the window as a Rail, with its own shorter content), `wide`, `dock` beside the rail, and `movable`.
- **Closes when:** the `WindowFrame` page shows the generator, the motion loop, color modes, the three exports and a Figma-like library window, all seven from the one component, with 0 console errors.

### 2.2 The five that become content

- Said plainly, so it is no surprise: the five files do not vanish. What a window holds for one job has to be written somewhere, and by his law that is not the app. After this phase there is one window component and five content files in KOL. A content file holds the job's state and KOL controls. It holds no window, no layout, no preview column and no drawing.
- Read 2026-12-31: the content is real. `WindowExport` holds 29 pieces of state and 37 KOL controls; `WindowGenerator` is the nearest to a plain spec, with 4.
- Each file's own markup is sorted: a heading with rows becomes `LabeledControlSection`; a hand-built control becomes the KOL control; a preview becomes data for the window's output column.
- The five names and their props stay as they are, so no app changes a line. No ledger row is needed: nothing is renamed.
- **Closes when:** in each of the five files `grep -cE "<(aside|header|h3|img|canvas|svg)\b"` reads 0 and `data-preview-column` is gone; and a before and after picture of each stands in `_local/screenshots/`, the same to 1 px but for the preview column's own measures.

### 2.3 fxr's clip window

- `WindowClip` in fxr is the sixth. The one window covers it, so fxr needs only its data and its export code.
- The ticket to kol-fxr names a version, so it is filed when the release goes out, not in the loop.
- **Closes when:** the clip window's content is an example on the `WindowFrame` page, built from the one window with no markup of its own.

## W3: What he looks at before anything else moves

Read only. These run beside W1 and W2.

### 3.1 The other windows: the count first

- Read 2026-12-31: kol-component has 26 files that are a window or a dialog, not 6. Five stand on `WindowFrame`, ten straight on a dialog, nine on a popover, and one is `WindowFrame` itself. `ModalColorModes` is a full screen one.
- They are read the way the six should have been read the first time: photographed side by side on sheets, grouped by what they draw, with one line on whether each is the window, a small dialog or a popover with content in it.
- `WindowNew` (kinds down the left, sizes on the right) looks like the same window as 2.1. That is a guess from its code and is not acted on here.
- Nothing past 2.2 is merged. He sees the sheets.
- **Closes when:** the sheets are in `_local/screenshots/`, and `16-design-tools.md` has the table with a line for all 26.

### 3.2 Every piece of UI fxr draws

- kol-fxr has 216 screen files, and 112 of them write their own markup. Each of the 112 is read.
- Three readers, by folder, so no one agent holds 112 files: `src/editor` (75 files), `src/typelab` with `src/tune` (21), and the rest.
- One row for each piece: the file, what it draws in plain words, whether KOL has the part already, and what happens to it: use the KOL part, or KOL lacks it. The drawing engine's own output (a canvas, an exported SVG) is not UI and is not listed.
- The table is `docs/operations/10-figma/17-fxr-audit.md`, grouped by screen, with a picture of each screen and the pieces outlined.
- Nothing moves in this plan. He looks at it first.
- **Closes when:** all 112 files are accounted for in the table, by row or by one line of why there is nothing, and every screen has its picture.

## Not in this plan

- The controls and the menus: the second plan.
- The other copies of the output: the third plan.
- Moving fxr's pieces into KOL: after he has read 3.2.
- Merging the other windows: after he has seen 3.1.
- The same audit of kol-monitor, kol-hq and kol-foundry.
- The Figma library: `plan-2026-12-31-figma-after-his-look.md`.
- The release. It goes out on his word after he has seen the pictures, and the ticket to kol-fxr for its clip window goes with it.

## The loop

- [x] 1.1 The output component
- [x] 2.1 The window takes content
- [x] 2.2 The five windows become content
- [x] 2.3 The clip window is an example
- [x] 3.1 The sheets of all 26 windows
- [x] 3.2 The audit of fxr

It ends with one report and three sets of pictures: the seven windows from the one component, the 26 windows side by side, and the audit.

## Who does what

Agents on Opus.

| Lane | Who | Phases, in order | Owns |
|---|---|---|---|
| A | one `kol-build-agent` | 1.1, 2.1, 2.2, 2.3 | `Output`, the windows, their showcase pages |
| B | three agents, read only | 3.2 by folder, then one of them 3.1 | the audit doc and the sheets |
| C | the main thread | `catalog.js`, the changelog lines, the docs, every report read against its line | the rest |

A and B run at the same time. Only the main thread writes `catalog.js` and the changelogs; a lane hands its lines over. An agent is not stopped in the middle of its work.

## What the review found, 2026-12-31

Read against the plan shape and the code, on Fable, before the cut into three.

1. 2.2 promised more than the code allows. Five content files stay in KOL; the plan says so, and no name changes.
2. 2.1 had left out the phone form, `wide` and `dock`, which the window has today.
3. The closing lines of 1.1 and 2.2 were not readable by a script. They are now a grep or a page.
4. The fxr ticket needs a version, so it goes with the release.
5. The audit is three readers by folder, not one agent on 112 files.
6. 13 phases in three lanes do not fit one loop of 30 turns. Hence three plans.
