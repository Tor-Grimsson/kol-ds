---
title: Freeform gradients
type: reference
status: active
created: 2026-12-20
updated: 2026-12-20
description: How mesh and freeform gradients are made
aliases:
  - freeform gradient
  - mesh gradient
  - folded gradient
  - diffusion curves
tags:
  - domain/research
  - domain/components
related:
  - "[[INDEX|research]]"
---

# Freeform gradients

Research for a `Freeform` gradient in `PickerFill`. It is drawn on the demo page only; nothing on this page is in a package yet.

## Kinds

Three kinds that get mixed up.

| Kind | What you move | Edges | Good for | Picture |
|---|---|---|---|---|
| Mesh | Points in a grid of rows and columns. A new point brings a whole row and column | Soft | Shading a shape | [[#Mesh]] |
| Freeform | Loose color points, anywhere, no grid | Soft | Clouds of color | [[#Freeform points]] |
| Folded | A line: soft on one side, sharp on the other | Soft and sharp together | The look of a bent sheet | [[#Folded]] |

## Gradient, effect

Gradient or effect.

Freeform is a gradient. It holds its own colors, so it sits beside Linear, Radial, Angular, Diamond and Mesh. An effect changes a picture that is already there; grain is one of those, and works over any fill.

## Others

How others do it.

| Who | What they have | Read |
|---|---|---|
| Illustrator, freeform gradient | Two ways to draw. Points color the area around each one and have a spread; Lines carry the color along a path | [Adobe help](https://helpx.adobe.com/in/illustrator/desktop/paint-and-fill/create-and-edit-gradients/create-and-apply-freeform-gradients.html), [Adobe Learn](https://www.adobe.com/learn/illustrator/web/freeform-gradients), search summary only |
| Illustrator, Mesh Tool | Colors pushed and pulled through a mesh, often with texture added afterwards | [Dribbble, the color blur](https://dribbble.com/stories/2020/09/18/gradient-color-blur-tutorial), read |
| meshgradient.com | Pins pull a finished four color gradient out of shape, at most 16 of them | [the code](https://gist.github.com/lukepighetti/64464613a3170ce4f82dbe8a29b7b111), read |
| Figma | No freeform gradient found. A plugin makes meshes, and people ask for freeform | [the request](https://forum.figma.com/suggest-a-feature-11/freeform-gradient-21880), search summary only |
| CSS | No freeform gradient found, so it is drawn on a canvas | search summary only |

## Drawing

Ways to draw it.

| Way | How it works | Sharp edge | Used |
|---|---|---|---|
| Pull by distance | Each point colors a pixel by how near it is, and the pulls are averaged | No | Yes, for points and lines |
| Diffusion curves | A line has a color on each side, and both spread outward until they settle | Yes | The idea, not the method |
| Pins that bend a picture | Moving a pin drags the finished gradient with it | No, it only bends | No |
| A grid of curved patches | Colors run between rows and columns | No | Yes, for Mesh |

Diffusion curves come from Orzan and others, 2008, and can be drawn live on a graphics card: [the paper](https://cacm.acm.org/research/diffusion-curves), [Wikipedia](https://en.wikipedia.org/wiki/Diffusion_curve) (both from search summaries).

## Ours

How ours works.

| Part | What it does |
|---|---|
| Point | `{ x, y, color, opacity, spread }`, x and y from 0 to 1. A bigger spread wins over more of its surroundings |
| Line | `{ ids, sharp }`, the points it runs through and `left`, `right` or nothing, seen along the line |
| Pull | Spread cubed, divided by the distance cubed |
| Fold | The line lets go of the pixels on its sharp side. Close by, that is which side they are on; further off, the angle the line fills as seen from the pixel |
| Ends of a fold | The hold thins out from the middle to both ends. A short fade there made the edge break off in a notch |
| Canvas | One hidden WebGL canvas draws every gradient and copies it out, because browsers limit how many may exist |
| Mesh, adding a point | Each row and column remembers where it sits, so the picture changes by at most 7 of 255 when one is added |

One drawing at 480 by 480 pixels with 32 points and two lines took about 5 ms on an M1.

The code is in `_local/reference/parts/`: `freeform.js` draws, `freeform-body.jsx` is the part in the picker, `mesh.js` is the mesh that can grow. `_local/` is not in the repo, so it only exists on the machine it was made on until it moves into `packages/component`.

## Not settled

- How the two folded pictures were made. No tutorial for either turned up.
- Curve handles on a mesh, and a mesh with a free outside edge.
- The same points directly on an object, through `ObjectControlGradient`.

## Pictures

### Mesh

![[_assets/freeform/mesh-grid.png|440]]

### Freeform points

![[_assets/freeform/freeform-points.png|640]]

### Folded

![[_assets/freeform/folded-blue.png|640]]

![[_assets/freeform/folded-purple.png|640]]
