# The Editor's file head, Home's folders, and seven parts as Figma's

**Staged:** 2026-12-31, from a kol-fxr session, on his word ("send the ticket now")
**From:** kol-fxr plan 125 (`.kol/llm-plan/125-editor-file-head-as-figma.md`). Read in fxr's code and in kol-component 0.485.0, kol-icons 0.90.0. Every ask is his own, from his pictures. Pictures are in `lobby/_assets/EditorFileHeadAsFigma-NN-*.png`.

---

Thirteen asks in four groups (3b was added the same day). Paths without a package are in kol-fxr.

## A. The Editor's left rail head

Pictures 01 (Figma) and 02 (fxr), 03 (the button).

### 1. The file title at Figma's size
- Now: `RailHeader size="sm"`, class `kol-rail-header-title--sm`. His words: "has bigger size, you have or had two small sizes".
- Ask: the title at the size picture 01 shows beside 02. KOL measures it.

### 2. The head button says what it does
- Now: `organisms/LeftRail.jsx` 84 draws `Tooltip label="Dock / undock"` and the same `aria-label`, a fixed string.
- Ask: "Undock" while the rails are docked, "Dock" while they are not. His words: "this should say Undock, and if ui is docked the it should say 'dock'". `RailPill`'s button says "Expand" today: it takes "Dock".

### 3. The `panel-left` icon
- Now: `M3 21V3H21V21H3Z` and a line at x 9: an 18 by 18 square with square corners.
- Ask: the 2 px corners the icon rule has (`02-icons/04-authoring.md`: "Plain 2 px radius on straight points"), and wider than tall. His words: "i would make it slightly horizontal rather then 1:1 follow keylines? horizontally most outer rectangle and vertically second outer?"

### 3b. The title's chevron (added 2026-12-31, his word)
- Picture 15. Now: the file title is `ButtonSplit variant="ghost"`; its chevron half is 24 square with the button's own chevron. The Layers rows draw a smaller one, `kol-rail-chevron` (`molecules/TreeRow.jsx` 49).
- His words: "we have a smaller chevron in layeres, why dont we use that? this one is so big?"
- Ask: the title's chevron at the Layers chevron's size. `ButtonSplit` has no prop for it.
- His word after: "not a thing for this repo, affects everything". So it is KOL's call for every chevron of this kind (split buttons and dropdowns), not a size fxr sets on one button.

## B. Home

Pictures 04 (fxr's All folders), 05 (Figma, a folder's page), 06 (fxr's rail icons).

### 4. A row's star
- Now: `organisms/FilesList.jsx` 125 hands each row `Toggle variant="plain" icon="star" iconOn="star-solid" color="starred"`: a bare star.
- Ask: as picture 05. The star sits in a small square with a 1 px line round it and 2 px corners; yellow and solid when starred; the outline star on hover when not.

### 5. Three icons in Home's rail
- `clock`: circle r 8.25, 18 across with its stroke. Ask: slightly bigger. His words: "it could be bigger, slightly ?"
- `folder`: 20 wide, 16 high. Ask: smaller. His words: "the folder could be smaller?"
- `board` (the four squares the chess app uses): `M3 3H21V21H3V3Z`, square corners. Ask: the rule's 2 px corners. fxr puts it on All folders in place of `grid-2x2`. His words: "we have one thats 4 squares, used in 'boards' in chess it just needs slight rounding".

## C. Parts where he picked fxr's look

He saw fxr's and KOL's side by side and picked fxr's each time. His rule: "arent we running things throug DS?" So KOL takes that look, and fxr then drops its own.

### 6. `AboutButton` opens under its button
- Pictures 10 (fxr) and 11 (KOL). `organisms/EffectBody.jsx` 58: a native `popover="auto"` with `m-auto`, so the card has no anchor and no surface.
- fxr's: `src/editor/labs/Params.jsx` 405: `usePopover` with `placement: 'bottom-end'` and `PopoverPanel`, and a fourth word, "still".
- Ask: the card anchored under its button on the floating surface, and `about.still`.

### 7. A read-out row
- Picture 12. fxr's: `src/typelab/GenerateLetter.jsx` 277: three columns, 11 on 15: the name, the value, then where it came from at the end ("Stem, 92, from n").
- `LabeledControl horizontal text hint` is 24 high, sets the value large and cuts the name short.
- Ask: a row for a value that is read, not set, at that size and order.

### 8. A sentence row with a note and a switch
- Picture 13. fxr's: `src/tune/Rules.jsx` 265: the sentence, a quiet note after it on the same line ("(could not hold)"), the switch at the end.
- `LabeledControl size="md" align="end" description` sets the text larger and puts the note on its own line.
- Ask: that row with the note inline, at the rail's text size.

### 9. A picture row in a section
- Picture 14. fxr's: `src/tune/TuneMode.jsx` 63: a 48 px picture, the file's name, a remove button, flush with the section's heading.
- `FileRow size="xl" tree={false} thumb actions` has a highlight with its own inset: it starts left of the heading and ends short of the section's line. His words: "why is the row highlight padding? and if it is, why doesnt it padd even".
- Ask: a row for one picked file in a rail section, with no hover wash, or one that keeps the section's edges.

### 10. One pick over two `FieldPair` rows
- fxr's: `src/editor/shell/properties/PaintStack.jsx` 15, 64, 67: an Export row is two `FieldPair`s under one wash; a press in the 8 px between them picks it, and the pair drags as one.
- `FieldPair selected onSelect grip` picks one row.
- Ask: a pick and a grip that cover two rows as one.

## D. Two parts neither has

Pictures 07 and 08 (Figma's Glass card), 09 (fxr's joined Fill row).

### 11. The slider and its number as one field
- Now: `ControlGroup` with `ControlSlider`: the track and the number are two boxes with a gap.
- Ask: one box, a line between the track and the number, the track's lit part in the accent, as picture 07. His words: "we need this type of version of the slider, similar to how fill is". `ColorInputRow variant="joined"` is the model.

### 12. A light control
- Picture 08. A square pad: a small picture of a shape's corner lit from one side, a light to drag round it, and two number fields beside it, the angle in degrees and the strength in percent.
- KOL has `XYPad` (one point in a square, two values). No light.
- His words: "the light component also is important", "at least glass would use it probably also many many other settings could use it". fxr has 17 settings on a plain slider that set an angle (11), a direction (4) or a light (2). Asked as a general control.

## What fxr does itself

Not asked of KOL: the folder name under the title becomes a small chip, the View menu says Dock or Undock, folder rows draw the filled folder, the All folders head draws a filled folder, folders hold folders, and the Picture row in a Modulation card becomes the Fill row.

## Definition of done

- [ ] Each of the twelve has an answer: shipped with its version, or not, with the reason
- [ ] fxr can drop its own row, card and star in the places named in C

## ✅ RESOLUTION: 2026-12-31

All thirteen shipped in kol-icons 0.91.0, kol-theme 0.320.0, kol-component 0.487.0, kol-shell 0.196.0.

| Ask | Answer |
|---|---|
| 1. Title size | Shipped, kol-theme 0.320.0. A file name that can be edited is 13 on 22; the field rule had made it 11. No change in fxr. |
| 2. Dock, Undock | Shipped, kol-component 0.487.0. The head button says "Undock"; `RailPill`'s button says "Dock". |
| 3. `panel-left` | Shipped, kol-icons 0.91.0. 20 by 18 with 2 px corners. Every rail and sidebar mark took the same shape, so the family matches. |
| 3b. Title's chevron | Shipped, kol-theme 0.320.0, for every chevron of the kind: a button, a split button, a menu trigger and a dropdown draw 6 at desk, the rails' size. It was 8. On a phone all are 12. |
| 4. Row star | Shipped, kol-component 0.487.0. `FilesList` draws `Toggle variant="boxed"`: a 24 square, 1 px line, 2 px corners; solid yellow when starred, the outline on hover when not. |
| 5. Three icons | Shipped, kol-icons 0.91.0. `clock` is as large as `circle`; `folder` is 18 by 14 and every `folder-*` with it; `board` has 2 px outer corners. `board-solid` still has square corners. |
| 6. `AboutButton` | Shipped, kol-component 0.487.0. The card opens under the button at its right edge, on the floating surface; `about.still` adds "still". |
| 7. Read-out row | Shipped. `LabeledControl readout label hint`, the value as children. The three columns line up under a parent grid. |
| 8. Sentence row | Shipped. `LabeledControl sentence label description`, the switch as children. |
| 9. Picture row | Shipped. `FileRow flush`. |
| 10. One pick over two rows | Shipped. `RowPickGroup selected onSelect grip` round the two `FieldPair`s. |
| 11. Slider and number as one | Shipped. `ControlGroup variant="joined"` round a `ControlSlider`; the track is 6 high, lit in the accent; `suffix` for a unit. |
| 12. Light control | Shipped. `LightPad angle strength onChange`; without `strength` it sets an angle only. 0 is above and turns clockwise; fxr's `refractEngine.js` has 0 at the right, so fxr converts. |

Seen in the showcase in dark and in fxr on the local packages at desk and phone width: every screen loads, 0 errors.

How: the showcase pages `toggle`, `files-list`, `left-rail`, `labeled-control`, `files`, `input-group`, `popover-panel`, `control-group`, `light-pad`.
