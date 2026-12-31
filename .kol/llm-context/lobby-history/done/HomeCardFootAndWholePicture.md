---
component: ContentCard (the `file` record), CatalogListing, ChassisHome
source: kol-phrm/src/parts/PhotoTile.jsx, kol-phrm/src/parts/Rating.jsx
staged: 2026-12-31
status: draft
deps: [ContentCard, CatalogListing, ChassisHome, Output]
---

# HomeCardFootAndWholePicture

## Purpose

kol-phrm, the raw photo editor, moves its library onto `ChassisHome`. Its files are photos. Two things its cards need that the grid does not take. The user chose props on the card KOL has, not a second card and not a grid of the app's own. Read in kol-component 0.485.0 and kol-shell 0.195.0.

## 1. A foot of the card's own

A photo carries five stars, a flag (picked or rejected) and one color label. They are seen on every card, and the stars are pressed there.

`meta` is a node, but its line is a truncated line of text in a foot fixed at 59, so 24 high controls do not fit. In the list the same `meta` is a column, so it cannot hold the grid's controls alone.

## 2. The whole picture

`CatalogListing` hands every card `fit="cover"`, and the cover is 16:9. A 3:2 photo loses its top and bottom, and an upright one loses most of itself. A photographer judges the whole frame.

`ContentCard` already has `fit` and `ratio`. The grid does not offer them as props.

## Props

| part | prop | type | default | controls |
|---|---|---|---|---|
| a card in `cards` | `foot` | node | none | A row under the name and `meta`, for controls 24 high. The card grows by it. Not drawn in the list |
| `ChassisHome`, `CatalogListing` | `fit` | `cover`, `contain` | `cover` | How the grid's covers fill their place. `contain` shows the whole picture, on the cover's ground |
| `ChassisHome`, `CatalogListing` | `ratio` | CSS ratio | `16 / 9` | The shape of the cover's place. kol-phrm wants `1 / 1`, so flat and upright photos are the same size |

`ratio` on the card today lays the cover under the whole card, with the foot over it. Here it is the cover's own shape, with the foot under it. The name is KOL's to pick.

## States and interactions

- A press on a control in `foot` does not select or open the card. The listing lets a press on a `button` or `input` through; the card's own `onSelect` and double click do not.
- Empty stars show on hover, on focus and while the card is selected; kol-phrm does that inside its node.
- Selection, the band, drag and the menu stay as they are.

## What kol-phrm has now

Its own `PhotoTile`: a square place, the picture in it at `object-contain` with 8 round it, the name with the color label at its right, then a row 24 high with the stars at the left and the flag at the right.

## Not asked for

- The stars, the flag and the color label themselves. They stay in kol-phrm.
- The list view: `columns` with `render` does all of it.

## Closes when

A version ships where a card in `ChassisHome`'s grid shows a foot with a control that can be pressed without selecting the card, and an upright photo is seen whole.

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-shell 0.196.0 and kol-component 0.487.0 (with kol-icons 0.91.0, kol-theme 0.320.0).

| Asked | Shipped as |
|---|---|
| `foot` on a card | `foot`, a node, on a card in `cards`. A row under the name; a press inside it does not select or open the card. Not drawn in the list. |
| `fit` | `fit` on `ChassisHome` and `CatalogListing`: `'cover'` (default) or `'contain'`, the whole picture with 8 round it. |
| `ratio` | Named `coverRatio`, default `16 / 9`. `ratio` on `ContentCard` keeps its meaning. |

More than asked, on his word: the marks are KOL parts now. `Rating` (five stars, the star and yellow of Home's row star), `RatingFlag` (`'pick'`, `'reject'`, none), `ColorLabel` (red, yellow, green, blue, purple, none) and `useRatingKeys` (0 to 5, P, U, X, 6 to 9). Each takes `quiet`, `readOnly`, `disabled`.

Seen in the showcase, `/components/chassis-home`, Photos: upright and flat photos whole in even squares; a press on a star changes the stars and selects no card; a press on the picture selects; a number key sets the stars of the picked card.

How: the showcase pages `chassis-home` (Photos) and `rating`.
