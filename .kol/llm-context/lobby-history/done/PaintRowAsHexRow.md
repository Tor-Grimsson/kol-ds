# A picture fill's row is the hex row

**Staged:** 2026-12-31, from a kol-fxr session, on his word
**From:** kol-fxr plan 125, 1.4. Pictures in `lobby/_assets/`: `PaintRowAsHexRow-01-figma-image-fill.png`, `-02-fxr-now.png`, `-03-figma-two-fills.png`.

---

## What he wants

Picture 01 is Figma's Fill row on a picture: the small picture, "Image", a line, the opacity and "%", all in one field; then the eye and the minus. Picture 03 shows it over a hex row: the two are one shape.

His words: "its the same component as HEX why? BECAUSE ITS A UFCKKING FILL same fucking shit!!! NOT this" (picture 02).

## How it stands

- `ColorInputRow variant="joined"` draws the hex row: swatch, hex, line, opacity, `actions`.
- A paint that is not solid (picture, clip, gradient, pattern, shader) is drawn by `RailPaintField` (`organisms/RailSections.jsx` 202): a `FieldPair` with one `RailFieldButton`. It has no opacity cell and is not the joined field. Picture 02.
- fxr uses `RailPaintField` in the Editor's Fill and Stroke rows (`src/editor/shell/properties/Sections.jsx` 38, `PaintField`) and in Labs (the gradient row, and the Image source of a modulation, `src/editor/labs/Params.jsx`).

## The ask

One row for every paint. KOL's call how: `RailPaintField` drawn as the joined field, or `ColorInputRow variant="joined"` taking a `swatch` and a `label` in place of the hex.

- The name ("Image", "Linear", the pattern's name) stands where the hex does and is a press that opens the picker; `lit` rings the field.
- `opacity` and `onOpacity` as the hex row's; with neither, no opacity cell and no line.
- `actions`, `columns`, `selected`, `onSelect`, `grip` as the hex row's.

## Definition of done

- [ ] A picture fill and a hex fill, one over the other, have the same field, height, line and opacity cell
- [ ] fxr passes the paint's opacity to the row and changes nothing else

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-component 0.490.0. Both ways, as one: `ColorInputRow variant="joined"` takes `paint={{ name, swatch, kind?, row? }}`, and `RailPaintField` draws that row, so fxr's calls stand.

- The name stands where the hex does and is pressed (`onSwatch`, `RailPaintField`'s `onOpen`); `lit` rings the field in the accent.
- `opacity` and `onOpacity` as the hex row's; with neither, no cell and no line.
- `actions`, `columns`, `selected`, `onSelect`, `grip` as the hex row's.

Measured in the showcase, `/components/swatch`, "A paint that is not a colour", a picture over a hex: both fields 176 by 24, both cells 119 and 56, the same ground, the same text at the same x.
