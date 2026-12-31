# Findings for the plan: fills, effects, canvas handles and the Tuner

Read in kol-fxr 2026-12-31 by the reading agent, for W0 of `plan-2026-12-31-fills-effects-tuner.md`. Paths are in kol-fxr unless stated. Nothing was run.

## 0.4 Every effect, where it is kept and what draws it

**Menu code**
- One layer picked: `src/editor/shell/Properties.jsx:718-765`. The pick is written at `:1165-1193`.
- Many layers: `Properties.jsx:566-600`. Leaves out the six GL engine rows.
- A frame: `src/editor/shell/properties/Canvas.jsx:171-173`. The ten layer effects only.
- Groups: `src/editor/compose/inspectors/effectCategories.js:17-46`. Catalog: `src/filters/index.js:43-68`.
- The six `gl-` rows show only on a layer with a picture fill or a 2D generator (`effectHost`, `effectCategories.js` about 137-150). Pictures 91, 95 and 103 are a gradient rectangle, so they lack them.

**Stores**
- **E** = `layer.effects`, drawn as one SVG filter (`src/editor/compose/layerEffects.js`).
- **F** = `layer.filters`, the chain (`src/editor/compose/filterChain.js`).
- **C** = `layer.content` rows.
- **V** = flat keys on the layer itself.

The plan says "which of the two stores". There are four.

| Label | Id | Shown under | Store | Drawn by |
|---|---|---|---|---|
| Bevel / Emboss | `bevel` | Layer effects | E | SVG filter |
| Outline | `outline` | Layer effects | E | SVG filter |
| 3D | `threeD` | Layer effects | E | SVG filter |
| Inner Shadow | `innerShadow` | Layer effects | E | SVG filter |
| Inner Glow | `innerGlow` | Layer effects | E | SVG filter |
| Color Overlay | `colorOverlay` | Layer effects | E | SVG filter |
| Gradient Overlay | `gradientOverlay` | Layer effects | E | SVG filter, fed a Canvas 2D gradient |
| Outer Glow | `outerGlow` | Layer effects | E | SVG filter |
| Outer Shadow | `outerShadow` | Layer effects | E | SVG filter |
| Gaussian Blur | `gaussianBlur` | Layer effects | E | SVG filter |
| Pattern | `content:pattern` | Layer effects | C `pattern` | the pattern layer, SVG |
| Kinetic type | `kinetic` | Layer effects | C `kinetic` | the kinetic engine |
| Motion | `loop` | Layer effects | C `loop` | the Labs piece named by its `loopId` |
| Halftone Dither | `fx-halftone-dither` | Shader, Halftone | F | Canvas 2D, `fxHalftoneDither.js:166` |
| ASCII | `fx-ascii` | Halftone | F | Canvas 2D, `fxAscii.js:107` |
| Bitmap | `fx-bitmap` | Halftone | F | Canvas 2D, `fxBitmap.js:162` |
| Riso | `fx-riso` | Halftone | F | Canvas 2D, `fxSlicer.js:79` |
| Growing line | `fx-growth` | Halftone | F | Canvas 2D or vector, `fxGrowth.js:37` |
| FX Dither | `fx-gpu-dither` | Halftone | F | FX's GPU pipeline, `fxGpu.js:27` |
| FX ASCII | `fx-gpu-ascii` | Halftone | F | same, `:42` |
| FX Dots | `fx-gpu-dots` | Halftone | F | same, `:57` |
| FX Adjust | `fx-gpu-adjust` | Halftone | F | same, `:64` |
| Scanline | `scanline` | Scanline | F | Canvas 2D, `scanline.js:75` |
| Disco | `gl-disco` | CRT | F | three.js engine, `src/filters/gl/catalog.js:116` |
| Slitscan | `gl-slitscan` | CRT | F | three.js, `:99` |
| Rutt-Etra | `gl-scan` | CRT | F | three.js, `:63` |
| Trails | `gl-trails` | CRT | F | three.js, `:34` |
| Lens | `gl-lens` | Refraction | F | three.js, `:186` |
| Distortion | `gl-distort` | Refraction | F | three.js, `:152` |
| Chromatic Aberration | `fx-chromatic` | Refraction | F | Canvas 2D, `fxRadar.js:311` |
| Glass | `glass` | Refraction | F | Canvas 2D, `glass.js:164` |
| HSL | `fx-hsl` | Color adjustments | F | Canvas 2D, `fxEffects.js:459-554` (this row to Enhance) |
| HSV | `fx-hsv` | Color adjustments | F | Canvas 2D |
| Brightness | `fx-brightness` | Color adjustments | F | Canvas 2D |
| Contrast | `fx-contrast` | Color adjustments | F | Canvas 2D |
| RGB | `fx-rgb` | Color adjustments | F | Canvas 2D |
| Invert | `fx-invert` | Color adjustments | F | Canvas 2D |
| Sepia | `fx-sepia` | Color adjustments | F | Canvas 2D |
| Grayscale | `fx-grayscale` | Color adjustments | F | Canvas 2D |
| Enhance | `fx-enhance` | Color adjustments | F | Canvas 2D |
| Adjustment | `filter-adjustment` | Color adjustments | F | pixi, `src/filters/pixi/defs.js:42-70` (this row to Multi Color Replace) |
| HSL Adjustment | `filter-hsl-adjustment` | Color adjustments | F | pixi |
| Color Gradient | `filter-color-gradient` | Color adjustments | F | pixi |
| Color Map | `filter-color-map` | Color adjustments | F | pixi |
| Color Overlay | `filter-color-overlay` | Color adjustments | F | pixi |
| Color Replace | `filter-color-replace` | Color adjustments | F | pixi |
| Multi Color Replace | `filter-multi-color-replace` | Color adjustments | F | pixi |
| Blur | `fx-blur` | Blur/Sharpen | F | Canvas 2D, `fxEffects.js:563` |
| Radial Blur | `filter-radial-blur` | Blur/Sharpen | F | pixi, `defs.js:78-102` (this row to Backdrop Blur) |
| Zoom Blur | `filter-zoom-blur` | Blur/Sharpen | F | pixi |
| Motion Blur | `filter-motion-blur` | Blur/Sharpen | F | pixi |
| Kawase Blur | `filter-kawase-blur` | Blur/Sharpen | F | pixi |
| Tilt Shift | `filter-tilt-shift` | Blur/Sharpen | F | pixi |
| Backdrop Blur | `filter-backdrop-blur` | Blur/Sharpen | F | pixi |
| Displacement Map | `filter-displacement` | Distortion | F | pixi, `defs.js:105-122` (this row to Shockwave) |
| Twist | `filter-twist` | Distortion | F | pixi |
| Bulge/Pinch | `filter-bulge-pinch` | Distortion | F | pixi |
| Shockwave | `filter-shockwave` | Distortion | F | pixi |
| Pixelate | `fx-pixelate` | Artistic effects | F | Canvas 2D, `fxEffects.js:578` |
| Posterize | `fx-posterize` | Artistic effects | F | Canvas 2D, `fxRadar.js:343` |
| Solarize | `fx-solarize` | Artistic effects | F | Canvas 2D, `fxEffects.js:592` |
| Emboss | `fx-emboss` | Artistic effects | F | Canvas 2D, `fxEffects.js:601` |
| Noise | `fx-noise` | Artistic effects | F | Canvas 2D, `fxEffects.js:610` |
| ASCII Grid | `filter-ascii` | Artistic effects | F | pixi, `defs.js:132-182` (this row to Simplex Noise) |
| Cross Hatch | `filter-cross-hatch` | Artistic effects | F | pixi |
| Dot Screen | `filter-dot` | Artistic effects | F | pixi |
| CRT | `filter-crt` | Artistic effects | F | pixi |
| Old Film | `filter-old-film` | Artistic effects | F | pixi |
| Glitch | `filter-glitch` | Artistic effects | F | pixi |
| RGB Split | `filter-rgb-split` | Artistic effects | F | pixi |
| Simplex Noise | `filter-simplex-noise` | Artistic effects | F | pixi |
| Bloom | `filter-bloom` | Lighting | F | pixi, `defs.js:192-220` (this row to Simple Lightmap) |
| Advanced Bloom | `filter-advanced-bloom` | Lighting | F | pixi |
| Glow | `filter-glow` | Lighting | F | pixi |
| God Ray | `filter-godray` | Lighting | F | pixi |
| Simple Lightmap | `filter-simple-lightmap` | Lighting | F | pixi |
| Bevel | `filter-bevel` | Stylize | F | pixi, `defs.js:223-247` (this row to Reflection) |
| Drop Shadow | `filter-drop-shadow` | Stylize | F | pixi |
| Outline | `filter-outline` | Stylize | F | pixi |
| Reflection | `filter-reflection` | Stylize | F | pixi |
| Threshold | `fx-threshold` | Utility | F | Canvas 2D, `fxRadar.js:400` |
| Convolution | `filter-convolution` | Utility | F | pixi, `defs.js:254` |
| Edge Detect | `fx-edge` | Post-processing | F | Canvas 2D, `fxRadar.js:330` |
| Pixel Sort | `fx-pixelsort` | Post-processing | F | Canvas 2D, `fxRadar.js:355` |
| Mirror | `fx-mirror` | Post-processing | F | Canvas 2D, `fxRadar.js:371` |
| Kaleidoscope | `fx-kaleido` | Post-processing | F | Canvas 2D, `fxRadar.js:383` |
| Blocks | `fx-blocks` | Post-processing | F | Canvas 2D, `fxBlocks.js:111` |
| Media motion | `fx-media` | Post-processing | F | Canvas 2D, `fxMedia.js:72`, always first in the chain |
| Slice wave | `fx-slice-wave` | Post-processing | F | Canvas 2D, `fxSlicer.js:23` |
| Dither | `dither` | Dither | F | Canvas 2D, `dither.js:77` |
| Offset path | `offsetOn` | Vector effects | V | geometry: `vectorEffects.js`, `distressModes.js`, `shape-math.js` in `src/editor/compose` (this row to Distress) |
| Smooth | `smoothOn` | Vector effects | V | geometry |
| Pucker & bloat | `puckerOn` | Vector effects | V | geometry |
| Twist | `twistOn` | Vector effects | V | geometry |
| Warp | `warpOn` | Vector effects | V | geometry |
| Zigzag | `zigzagOn` | Vector effects | V | geometry |
| Distress | `distressOn` | Vector effects | V | geometry |
| Screens | `gen:screens` | Generate | C `generate` | `src/editor/generate/windows.js:348-351` |
| Arrays | `gen:arrays` | Generate | C `generate` | same |
| Repeat | `gen:repeat` | Generate | C `repeat` | live copies of the layer |
| Motion | `gen:motion` | Generate | C `loop` | opens the Motion window, `shell/generate/MotionWindow.jsx` (its exact write was not read) |
| Form | `gen:form` | Generate | C `tune`, on a NEW layer | `src/editor/shell/tune/forms.js:30` |
| Tune | `tune` | top level | C `tune` | path geometry, `compose/tune.js` |
| Morph | `morph` | top level | C `morph` | text only; settings stay on the text layer's own keys |
| Line Swell | `line-swell` | top level | C `lineSwell` | drawn as a generate piece |

**Count: 105 rows.** 13 in Layer effects, 77 in Shader effects, 7 in Vector effects, 5 in Generate, 3 at top level. Without the six GL engine rows it is 99, which is what his pictures show. The four submenu parents are not counted. Shader effects by renderer: 32 Canvas 2D, 4 FX GPU, 35 pixi, 6 three.js.

**Stale ids**
- `fx-sharpen` is listed at `effectCategories.js:34` and `:170`, but no such filter exists.
- `filter-emboss`, `filter-grayscale` and `filter-pixelate` have cases in `src/filters/pixi/adapter.js` but no row.

**Readers inside the Editor**
- `src/editor/shell/LiveFilterRows.jsx:63`; `src/editor/shell/MenuBar.jsx:219-231`; groups and labels at `effectCategories.js:168-185`.
- `src/editor/shell/windows/WindowLayerEffects.jsx`.
- `src/editor/compose/state.jsx:1378-1456`; `compose/build.js:272`; `compose/rasterizeLayer.js:21,51`; `compose/filterChain.js`.
- `src/editor/params/resolve.js:31`; `src/editor/params/rolls.jsx:128`.
- `PRESET_PARAM`, `effectCategories.js:103-111`: the setting that already acts as a style. Mode on `fx-halftone-dither`, algorithm on `fx-ascii`, palette on `fx-bitmap` and `dither`, pattern on `glass`, look on `scanline`, type on `gl-lens`.

**Readers outside the Editor**
- **FX screen:** `src/fx/settings.js:20-29` and `:38-85`; `src/fx/placeLive.js:26-50`; `src/fx/engine/pipeline.js:209-245`; `src/fx/EffectsRail.jsx`; `src/fx/ColorModesFx.jsx`.
- **FX files and share links:** `src/fx/fxFiles.js` and the `?s=` link keep the id as `effects[].preset`. FX's own three (dither, ascii, halftone) are kept by tab name, not by the `fx-gpu` ids.
- **Labs:** `src/editor/labs/catalog.js:123-229`; `labs/FromPicture.jsx:20,39,67,129`; `labs/presetStep.js:117-144`; `labs/Generative.jsx:500-510`; `labs/Rolls.jsx`, `Effect.jsx`, `engine.js`; `src/loops/about.js:87-126` (one sentence per id).
- **Randomiser:** `src/editor/randomiser/Screens.jsx:29-33`; `RailRandomiser.jsx:79`.
- **Packs:** `src/packs/effects.js`.
- **Checks:** `compose/cameraDrag.check.mjs`, `compose/effectChain.check.mjs`, `params/schemas.check.mjs`.
- **Presets and starters:** grep of quoted ids over `src` found none in a shipped preset, starter or sample.
- **Saved file migration:** `compose/filterChain.js:67-145`, run on every load and on draft restore (`state.jsx:2506`). There is no table of old id to new id. A stage with an unknown id stays listed but is not drawn (`filterChain.js:149-154`). The one lookup is `filterById`, `src/filters/index.js:70`; an alias fits there. `src/fx/settings.js` also keeps its own id lists and needs the same change.

**Duplicate families**

| Family | Ids | One store? |
|---|---|---|
| Dither | `fx-halftone-dither`, `fx-gpu-dither`, `dither` (by its code a reaction-diffusion, not a dither), near `fx-bitmap` | yes, F |
| ASCII | `fx-ascii`, `fx-gpu-ascii`, `filter-ascii`; also a style of `gen:screens` | first three yes, F; the last is C |
| Dots | `fx-gpu-dots`, `filter-dot`, `fx-bitmap`, dot modes of `fx-halftone-dither`; also a style of `gen:screens` | first four yes, F; the last is C |
| Glow | `filter-glow`, `filter-bloom`, `filter-advanced-bloom`; `innerGlow`, `outerGlow` | no, F and E |
| Bevel | `bevel`; `filter-bevel`; near `threeD` (E), `fx-emboss` (F) | no, E and F |
| Outline | `outline`; `filter-outline`; near `fx-edge` (F) | no, E and F |
| Drop shadow | `outerShadow`; `filter-drop-shadow` | no, E and F |
| Blur | `gaussianBlur`; `fx-blur`, `filter-kawase-blur`, `filter-backdrop-blur` | no, E and F |
| Colour overlay | `colorOverlay`; `filter-color-overlay` | no, E and F |
| Gradient overlay | `gradientOverlay`; `filter-color-gradient`, `filter-color-map` | no, E and F |
| Colour adjustments | `fx-gpu-adjust`, `filter-adjustment`, `fx-brightness`, `fx-contrast`, `fx-enhance` | yes, F |
| Hue | `fx-hsl`, `fx-hsv`, `filter-hsl-adjustment` | yes, F |
| Colour split | `fx-chromatic`, `filter-rgb-split` | yes, F |
| Noise | `fx-noise`, `filter-simplex-noise`, near `filter-old-film` | yes, F |
| Scanline | `scanline`, `filter-crt` | yes, F |
| Slices | `fx-blocks`, `filter-glitch`, `fx-slice-wave` | yes, F |
| Lens and distortion | `gl-lens`, `gl-distort`, `filter-bulge-pinch`, `filter-displacement`, `glass` | yes, F |
| Mirror | `fx-mirror`, `filter-reflection` | yes, F |
| Twist | `twistOn`; `filter-twist` | no, V and F |
| Motion | listed twice, under Layer effects and under Generate | same C type `loop` |

Closing line met: yes

## 0.2 Why the form was gone

**The road**
1. File, New from Generate runs `addForm(composeAll, 'generate')` (`src/editor/shell/MenuBar.jsx:245`). It adds to the open document and makes no file. `newFormFile` (`src/lyr/newForm.js:13`), which makes a named file, has no caller.
2. `addForm` (`src/editor/shell/tune/forms.js:30-42`) at once adds one layer named "Form" with the START settings and selects it (`state.addLayer`, `state.jsx:1173`, one undo step). Then it opens the tool.
3. Everything he sets in the tool lives only in memory: `src/editor/shell/tune/store.js:6`, made by `createTuneStore` in `src/tune/tune.js`. Only Done writes it to the layer (`src/editor/shell/tune/TuneMode.jsx:72-87`).
4. The draft (`kol.editor.draft`, `src/editor/compose/state.jsx:2533-2558`, 500 ms after a change) does not read the tool's settings. Autosave (`files/Autosave.jsx:31-46`) runs only for a saved file, so an Untitled document has none.

**What each way out does**
- **Cancel and Escape:** `cancel: tune.end` (`TuneMode.jsx:88`) empties the store with no question. The settings are lost; the START "Form" layer stays.
- **Browser back:** leaves the whole Editor, because the tool makes no history entry. The store survives until the page is reloaded, then it is gone. The document comes back from the draft.
- **Tab bar:** exists only in the Mac app (`KolboxView.jsx`). His pictures are the website.
- **Open in Tune (98):** there is no way back to Generate, so in Tune (99) the only exits are Cancel and Done.
- **Done with its layer missing:** does nothing and says nothing (`TuneMode.jsx:76`).

**Cause of the lost settings (certain from the code):** the open tool's settings are kept in memory only (`src/editor/shell/tune/store.js:6`), and leaving throws them away (`TuneMode.jsx:88`). Neither the draft (`state.jsx:2533-2558`) nor Autosave holds them.

**Why the START "Form" layer is also missing in picture 100 (not proven).** Cancel, Escape or back alone would leave that layer. Candidates, most likely first:
1. **The draft write failed in silence and an older draft came back.** `state.jsx:2555` swallows the error (`catch { /* quota / disabled storage: ignore */ }`). One form's path alone is 14,568 to 47,552 characters, and the same storage holds the library's embedded pictures. The repo already records a near-full quota (`library/shipped.js:140-145`, `LibraryProvider.jsx:310`). It fits picture 100: name Untitled, nothing selected. Evidence: the storage size in his browser, a quota error, or the layer returning after a reload in a clean browser.
2. **Delete pressed while the tool was open.** Keys from the tool's own rail pass through its guard (`data-tune-rail` in `src/tune/TuneMode.jsx`), and the Form layer is the selected one, so Delete removes it (`CanvasArea.jsx:1814`). Evidence: Undo brings it back.
3. **Undo**, which takes back the added layer. Less likely: undo restores the old selection (`state.jsx:785-789`), and in 100 nothing is selected.
4. **Another fxr window wrote the same draft last.** Unlikely: one tab is visible.

**What this means for 6.1:** make the file with `newFormFile`; keep the tool's settings in the draft; say so when the draft cannot be written.

Closing line met: yes for the lost settings; the missing START layer has a ranked list, not a proven line

## 0.3 Labs read for the ten shaders

Kinds: **2D** = Canvas 2D. **GLSL pass** = a fragment shader drawn into a 2D canvas (`src/loops/lib/glPass.js`). **Engine** = a three.js piece (`kind: 'engine'`).

How it was read: pictures 72 to 90 and 119 were viewed. The field, optic, Drift and mesh pieces were read; the other engines, flows and the Penrose set were searched by name and by noise type, not read line by line.

| His shader (picture) | Today in Labs | Kind | His rows it has | His rows it lacks |
|---|---|---|---|---|
| Mesh gradient (72) | The Fill picker's own Mesh gradient (`src/editor/compose/gradientRaster.js`, KOL's `drawMesh`). Labs `meshgradient` (`src/loops/gl/catalog.js:397`) is another thing: a lit sphere or plane with no colour points. Also preset `irid-mesh` | Fill: Canvas 2D. Labs: engine | colour points on a grid (the fill) | Tessellation |
| Fractal noise (73 to 76, 119) | **None as a piece of its own.** The noise exists inside others: simplex fbm in `drift-air` (`DriftEngine.js`), value-noise fbm in `scanline/engine.js:106` and `optic/halftone.js:49`, both only to place marks. Voronoise: none. `flow-voronoi` draws cells, not noise. `contour` is sums of sines | `drift-air`: engine. Other two: 2D | nearest is `drift-air`: Scale; Evolve and time for Phase | Noise choice, Saturation, Sharpness, Turbulence, Tile size X and Y, Layers (fixed at 4), Layer blend (9 modes), Layer gain, Layer scale, Layer flow, Transform X, Y, R, A, Cycles |
| Moire (77) | `moire` (`src/loops/field/moire.js`) and `optic-moire` (`src/loops/optic/moire.js`). His is two sets of wavy lines; both of ours use straight, ring or radial grids | GLSL pass | Line count, near: Frequency 1 and 2, or each grid's freq. Scale: Zoom (`moire` only) | wavy lines, RGB split, Line offset, Warp origin X and Y |
| Clouds (78) | `drift-air`, style Clouds, presets `drift-air-clouds`, `cumulus`, `storm`, `mist` (`catalog.js:112`, `DriftEngine.js`) | Engine | Coverage; Warp amount (Warp); near: Density (Softness), Brightness (Contrast), Phase (time) | Cloud color, Shadow color and Sky color as his own colours (named palettes only), Detail, Variation, Warp scale, Stretch, Transform X, Y, R, A |
| Water caustic (79) | `drift-water`, style Caustics, preset `drift-water-caustics` | Engine | Scale; Intensity (Choppiness in the code); near: Phase (time) | Water and Highlight as his own colours, Origin X and Y |
| Concentric patterns (80, 81) | `rings-field` (soft circles), `optic-moire` with a concentric grid (hard circles), `ring-pulse` and `concentric-arcs` (`src/loops/shape`), Iridescent Tunnel (`shape` circle, square, polygon, star) | first two GLSL pass, next two 2D, Tunnel engine | Circle everywhere; triangle and square in Tunnel only; Ring count (`ring-pulse`, `concentric-arcs`); Color; near: Offset (drift), centre X and Y (Tunnel) | no one piece has the three shapes with a count; Falloff, Inverse falloff, Transform R and A |
| Pattern grid (82 to 84) | `pattern-rules` (`src/loops/pattern/patternLoop.js:225`), the `pattern` fill (`src/editor/params/schemas/pattern.js`), `optic-halftone`, and Generate's tiling (`src/generate/styles/tiling.js`, not a fill) | 2D; the `pattern` fill is SVG | Shape (KOL's shape list, a glyph or his own SVG); Grid; Size (Cell or Tile size, Gap); Scale (Zoom); Shape color; Background; Hex only in `optic-halftone` (dot, square, ring); Bricks only in Generate; angle (`camAngle`); Overflow Clip or Visible on the `pattern` fill, which is near Clip to cell | Brick and Hex in a pattern fill, Stroke color, Stroke width, Softness on tiles, Offset X and Y on tiles, Transform X, Y, R |
| Moving gradient (85 to 87) | `iridescent` (`catalog.js:140`, `IridescentEngine.js`), nearest presets `irid-field` and `irid-mesh`; simple: `gradient-field`, `plasma` (`src/loops/field`) | first engine, last two GLSL pass | Speed; Twist or Intensity, near: Warp; Zoom (field pieces); Flow (field pieces); Material, near: Sheen, Gloss and Relief on the Volume presets | Detail, Morph speed, Material as a choice (None, Metallic), Colors as his own ramp (named palettes, or three colours), Color balance, Color method (Height, Noise, Facing) |
| Nebula (88, 89) | **None.** No star field in Labs. `nbody-05-plummer` is a star cluster inside a letter; the `nebula` key in `frac-02-buddhabrot` is a fractal's colour mode | | | all: Color 1 to 3, Star density, Brightness, Seed, Travel, Center X and Y |
| Glowing wave (88, 90) | **None that is one glowing sine.** Nearest: Interface's `waveform` widget (`src/loops/interface/widgets.js:82`: Waves, Height, Glow, but dithered pixels), `signal-monitor` (Height, Waves across, Phase, no glow), `math-waveform` (Fourier circles with a graph) | 2D | across the three: Wave color, Amplitude, Glow, Phase, Scale | one piece with all of them; a smooth glow; Transform X, Y, R, A |

Result: Mesh gradient, Moire, Clouds, Water caustic, Concentric patterns, Pattern grid and Moving gradient have a piece near his. Fractal noise, Nebula and Glowing wave have none.

Shared gaps: no Labs piece takes a free colour ramp, and only the Tunnel can be dragged by its centre on the canvas.

**How a Labs piece becomes a fill today**
- Fill picker, Pattern, then source Generator (`src/editor/ui/paintHost.jsx:168-171`). It writes `fill: { type: 'pattern', source: 'loop', params }`.
- `sourceFillView` (`src/editor/compose/layerModel.js`, about 198-203) rebuilds the generator layer in the shape's box. `expandLayer` clips it to the outline (`_clipD`, applied at `LayerRenderer.jsx:139`).
- Its settings are Labs' own body (`shell/properties/Parameters.jsx:133`), with Labs' Type, Category and Preset pickers.

**Can become a fill:** 2D pieces, GLSL pass pieces and three.js engine pieces. Nothing filters on kind: `LayerRenderer.jsx:242-262` draws an engine loop the same way, clip included.

**Cannot, or with a limit**
- **The `optic` group** (`optic-moire`, `optic-halftone`, reaction, `meshgradient`) is not in the fill's Type list. `src/loops/taxonomy.js` leaves it out of `PICKER_TREE`. It draws if its id is in the file.
- **Para Type, kinetic type, Generate styles and effects:** `FILL_SOURCES` is only `['pattern', 'loop']`.
- **Text:** `hasSourceFill` allows only a shape or a path. A frame's own fill is excluded by the same line.
- **Engine pieces in export:** they are read off the live canvas, and an engine not on screen exports as nothing (`compose/build.js:536-551`). Two canvas-drawn fills on one layer share one id, so export can read the wrong one (noted in `layerModel.js` above `expandLayer`).
- **Engine pieces cost a WebGL context each.** GLSL pass pieces share one for the whole app (`glPass.js`). For new shaders in 4.3 the GLSL pass is the cheaper home.
- **Effects on an engine fill:** Canvas 2D and pixi effects run on it; the six `gl-` ones do not.

Closing line met: yes, the cells are above ready to copy into 4.3 (nothing was written to the plan)

## 0.5 What the type lab edits points with

**The file is `src/typelab/views/Editor.jsx`** (514 lines), mounted at `src/typelab/TypeScreen.jsx:1014`. It does not use KOL's pen tool.

| Job | Where |
|---|---|
| What is under the pointer | `Editor.jsx:162` `hitAt` |
| Press, drag, release | from `:184`; the drag is a local draft, one `onCommit` on release (`:95`) |
| Draws handles and points | handles about `:406`, points about `:468`, box about `:476` |
| Point maths | `src/typelab/edit.js` (`moveNode`, `setSmooth`), `src/typelab/glyph.js` (`moveNodes`, `insertNode`, `deleteNodes`, `scaleNodes`, `bendSegment`) |
| Lasso, pencil, knife, rotate, scale, measure | `src/typelab/letterTool.jsx`, `letterTools.js` |
| Mark sizes and colours | `src/typelab/canvas/ink.js` |
| Save and undo | `TypeScreen.jsx:420` `edCommit`, `:447` `edUndo` |

`src/typelab/canvas/Canvas.jsx` also has point-drag code, but it is not drawn in Type (`TypeScreen.jsx:186`). Its only importer is `views/Frame.jsx`.

**Selection it has today:** one point; many with Shift; a box (Shift adds); a lasso; Cmd+A; a press on a path picks the whole path. All work across contours. Two or more picked points get a frame with 8 scale handles, and one drag moves them all. **So 4.7's closing line, three points picked by a box and moved in one drag, already works by the code** (`Editor.jsx:241`, the marquee branch of `onPointerUp`, and the `move` branch of `onPointerMove`). Of 4.7's three asks, only the mirroring buttons (none, angle, mirror) are missing. It has a smooth or corner flag only.

**KOL's `PathNodeOverlay`**
(`/Users/kolkrabbi/dev/projects/kol-ds-ui/packages/component/src/organisms/PathNodeOverlay.jsx`; it changed while I read it, so these are the lines of the later version.)
- **Props:** `layer`, `viewW`, `viewH`, `toVirtual`, `updateLayer`, `beginTransaction`, `commitTransaction`, `onExit`, `addLayer`, `select`, `engine`, `layers`, `pointMark`, `handleMark`, `onPicked`, `drawing`.
- **`engine` mode** (`VectorEdit`, `:140`): one path, with Move, Lasso, Bend, Cut, Erase, Paint and Width. Holes are carried but not editable. It brings its own tool strip. The Editor uses it at `src/editor/compose/CanvasArea.jsx:2254-2265`.
- **`layers` mode** (`NodeEdit`, `:622`, without `engine`): many paths at once, with box pick, Shift pick, a frame round the picked, and `onPicked` handing out x, y and mode. This is the one that fits a letter.
- **fxr's installed copy (0.479.0) has no `layers`, `drawing` or `onPicked`.** The workspace says 0.479.0 too, so a new version must be published first.

| | Type lab | KOL |
|---|---|---|
| Shape of the data | `contours[c][n]`, one array of contours | one layer per path: `{ id, x, y, w, h, nodes, holes, closed }` |
| Point | `{ x, y, hin?, hout?, smooth? }` | `{ x, y, in, out, mode? }` |
| Space | font units, y up, from the glyph origin, whole numbers | canvas units, y down, from the path's own corner; the corner moves after each edit |
| Open path | `open` on the first point | `closed` on the layer |
| Other flags | `fill` on the first point (a filled path in a stroke letter) | none |
| Joined handles | `smooth`: angle kept, each length kept | `mode`: none, angle or mirror; unset means mirror |
| Picked points | `['c:n']`, held by the screen | held inside the overlay |
| Writing | one commit at the end of a gesture | `updateLayer` on every move, between begin and commit |
| View | own pan and zoom | `viewW`, `viewH` from 0,0, `toVirtual`, `CanvasZoomContext` |

**What it takes to use KOL's in its place**
1. Publish KOL with `layers` and `onPicked`, and bump fxr.
2. An adapter both ways: contours to layers, y flipped, `hin` and `hout` to `in` and `out`, whole numbers on the way back, `open` and `fill` kept. `smooth` must become `mode: 'angle'` and a corner `mode: 'none'`; left unset, KOL would mirror corners.
3. A draft in the host that takes `updateLayer` during a drag and calls `edCommit` once at `commitTransaction`.
4. **KOL must let the host set the picked points.** `onPicked` only reports. The type lab's align, transform, expand and Ink use `edSel` (`TypeScreen.jsx:349, 399, 516, 528, 630, 914`), and Cmd+A sets it.
5. **KOL must let presses through.** Its overlay covers the stage with a rectangle that takes every press (`:799`). That stops what the type lab does on the same canvas: side-bearings, whole-path pick, bending a segment by dragging it, Option press line to curve, the 8 scale handles, the point's right-click menu, arrow keys, nibs, and the pen and shape tools.
6. The mode saved on a point: the letter format has only `smooth`, and Glyphs' format has only smooth too (`glyph.js:193-203`), so "mirror" has no place in an exported file.

**Answer for 4.7: not as a drop-in.** Items 4 and 5 are changes to KOL's part, and without them the swap loses features the type lab has. The smaller way to his ask: keep `Editor.jsx`, add `mode` beside `smooth` with KOL's `otherHandle` and `nodeMode` (`packages/component/src/hooks/pathMath.js:271, 281`), draw KOL's mark for points and handles, and add the three buttons. By the plan's own line, this is to be brought to him.

Closing line met: yes
