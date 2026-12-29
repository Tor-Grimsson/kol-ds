---
title: Hardware system
type: reference
status: canonical
created: 2026-09-01
updated: 2026-12-29
verified: 2026-09-27
description: Hardware panel controls and the signal engine
aliases:
  - hardware
  - kol-hardware
  - controls
  - kol-controls
  - signal engine
  - hardware controls
  - rack controls
sources:
  - packages/hardware/src/index.js
  - packages/hardware/src/signal/index.js
  - packages/hardware/README.md
  - packages/theme/kol-components-controls.css
tags:
  - domain/compositions
  - domain/hardware
related:
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[09-dashboards-system|dashboards system]]"
  - "[[11-shell-system|shell system]]"
  - "[[../09-apps/06-monitor/INDEX|Monitor]]"
  - "[[../09-apps/06-monitor/01-monitor|Monitor app]]"
---

# Hardware system: `@kolkrabbi/kol-hardware`

Hardware panel controls for instruments: mixers, synths, racks, decks: everything drawn as hardware. Lifted out of kol-monitor's rack on 2026-09-01 as `@kolkrabbi/kol-controls` (`KolControlsPackage`; user: *"make a controls package in the ds … it's mainly about mixer strips, knobs and stuff specific to modules, mixers and synth hardware"*). **Renamed `kol-hardware` on 2026-09-27** (user: *"I like package hardware, its more descript anyway"*), `controls` also meant the app atoms. `kol-controls` 0.4.0 is a deprecated re-export of it, so the old import keeps resolving until each consumer moves.

## Tier

A `kol-component` `ControlSlider` is app chrome. A `Fader` is a 2px track on a 24px-tall eurorack panel. The two coexist; the rack never swaps its controls for app atoms (user ruling 2026-08-30: churn for a checker's benefit). Two exports are renamed only where the name already lives in kol-component: `Fader` (the rack slider) and `PanelLabel` (was `LabeledControl`). The panel's text field, select and ‹ value › stepper are NOT here: they are `Input size="xs" onCommit`, `MenuDropdown size="xs"` and `Stepper size="xs" options`, the `xs` step (ControlsXsStep, 2026-09-01) is what let them collapse onto the app atoms; `LedKey` stays because its lit border and momentary pulse are hardware semantics. The float look (`variant="float"` on the app atoms, capsules 28, 36, 44 in Inter, float-everything 2026-11-04) is app chrome too: a rack never takes it, and a float control never sits on a panel.

## Groups

The package is grouped (user ruling 2026-09-27), one folder per group under `src/`:

| Group | Exports |
|---|---|
| **value**: things you turn, slide or shape | `ControlKnob`, `Fader`, `ParamSheet`, `armLongPress`, `EnvelopeGenerator`, `Modulatable`, `useExpressionValue` |
| **switches**: hardware switches and buttons | `LedToggle`, `FlipToggle`, `RockerSwitch`, `LedKey` |
| **indicators**: lights, patching, traces | `LED`, `JackSocket`, `LabeledJack`, `SignalScope` |
| **panel**: panel furniture | `PanelLabel`, `SignalReference`, `TimeStrip`, `Scrubber`, `useTransport`, `useTransportNow`, `useTransportPlaying` |
| **frames**: the shells a module is built in | `ModuleFrame`, `ModuleBody`, `ModuleUnit`, `useFloating` |
| **rack** (2026-12-09, from kol-fxr): the rack around the modules | `RackSlotArrows`, `ModuleLayout` (with `ModuleControls`, `ModuleRow`, `ModuleJacks`) and `PatchCableOverlay` |
| **modules** (2026-12-09, from kol-fxr): the module faces' bodies, the signal engine passed in | `ModulePatch`, `ModulePerf`, every module face of fxr's control, display, generators and math groups (`ModuleClock` to `ModuleWindow`) and `ModulePower`; the rest land group by group (plan-2026-12-09-fxr-forks-home 4.4) |

| Export | What |
|---|---|
| `ControlKnob` | SVG rotary: sm 24, md 32, lg 40, xl 64, 270° sweep, drag ns, ⌥-click resets, touch long-press → `ParamSheet` |
| `Fader` | 2px track + 8px thumb, horizontal with readout or vertical |
| `ParamSheet`, `armLongPress` | touch: hold 500ms → a full-width bottom sheet with KOL's `ControlSlider` |
| `EnvelopeGenerator` | a value over time, an equation or an ADSR envelope, filling its parent, mirror's /expressions layout: the scope box (zoom, BPM transport; ADSR with four handles, hold, one-shot + Trigger) and the reference panel. `useEnvelopeGenerator()` + `EnvelopeModeToggle` for a host that arranges the parts (apps/curves) |
| `Modulatable` | any value control made patchable (0.8.0, kol-mirror's RotaryDial adapter): wraps the panel `ControlKnob` or `ControlSlider` (kol-component); the readout takes a number or an expression (`wave(t)`, `A * 0.5`) that runs on the `clock`, ⌥-click clears; right-click picks a source on the `bus`, a 5px LED dot marks it. A wrapper, because kol-component cannot import the compiler |
| `TimeStrip`, `Scrubber` | the transport's face (0.8.0, kol-mirror's): readout, ruler, head, the loop window with IN marked "1"; drag moves the head and never starts the clock; `children` lie under the bar on its span (fxr's keyframe lanes). Docked in a host panel (0.9.0): `framed={false}` sits in flow, `span="loop"` makes the loop window the full width (or `span={seconds}`), `gutter={px}` gives a label column the ruler, bar and lanes share |
| `useFloating` | a panel dragged by its body and scaled from a corner grip (`cursor: nwse-resize`), 0.35–2.5: monitor's and mirror's hook, one copy (0.8.0); it lives in kol-component now, with `FloatingGrip` for the corner, and is re-exported here (Unreleased) |
| `LedToggle` | LED-dot toggle: momentary, blink, long-press, `forceLit` |
| `FlipToggle` | 2/3-position flip switch, either axis |
| `RockerSwitch` | I/O rocker, backlit paddle |
| `LedKey` | 1px-bordered icon key, momentary pulse |
| `LED` | 6 / 8px lamp: red, yellow, green, white, blue |
| `JackSocket`, `LabeledJack` | the 3.5mm jack: presentational, glows with `signalRef` |
| `SignalScope` | the oscilloscope: a trace of any `sample(t)`, the knob range dashed, a live playhead; zoom, pan, clock `rate`, `loop` / one-shot `trigger`, `height="fill"` |
| `PanelLabel` | label wrapper, four positions |
| `SignalReference` | the reference for an expression or envelope tool: `variant` panel (mirror's box), tabs, popover (monitor's EX / REF), sheet (labs' shortcuts) |
| `ModuleFrame` | a module's front panel: header pinned (enable dot, name, remove / bypass dot), body below (kol-monitor's `Module.jsx`). `variant="outline"` (0.16.0) has no plate: the name over a 1px outline, and every control inside drawn as an outline; `onGrab` makes the name its handle, `onResize` draws a grip at the bottom right. It, `RackCase` and `ModuleUnit` carry `data-density="desk"`, so a phone's touch sizes leave them alone |
| `ModuleBody` | a module's body from a list of its parts: inputs left, outputs right, controls between, a screen above (0.16.0, kol-monitor's open field) |
| `ModuleUnit` | several modules closed into one dashed card, with an anchor each side for its cables (0.16.0, kol-monitor's open field) |
| `RackSlotArrows` | the four move keys on a slot in edit mode (kol-fxr's RackView) |
| `ModuleLayout` | a module face's rows: `ModuleControls`, `ModuleRow`, `ModuleJacks` (kol-fxr's `utility/ModuleLayout.jsx`) |
| `PatchCableOverlay` | the cables drawn over the rack; the app keeps routing, jack measuring and the pointer (kol-fxr) |
| `ModulePatch`, `ModulePerf`, `ModulePower` | the Patch, Perf and Power modules' bodies (kol-fxr's `utility/`) |
| `ModuleAttenuator`, `ModuleClock`, `ModuleClockDivider`, `ModuleColorizer`, `ModuleComparator`, `ModuleConsole`, `ModuleConstant`, `ModuleDelay`, `ModuleDither`, `ModuleEnvelope`, `ModuleExpression`, `ModuleFilter`, `ModuleGenHifi`, `ModuleGenLofi`, `ModuleJoystick`, `ModuleKaleidoscope`, `ModuleLFO`, `ModuleLife`, `ModuleLogic`, `ModuleMagneto`, `ModuleMaths`, `ModuleMixer`, `ModuleModulatorGen`, `ModuleMonitor`, `ModuleMult`, `ModuleNoise`, `ModuleOscilloscope`, `ModuleOutput`, `ModulePen`, `ModuleQuadVCA`, `ModuleQuantizer`, `ModuleRGBOscillator`, `ModuleRadialGen`, `ModuleRaster`, `ModuleRecorder`, `ModuleReverb`, `ModuleRingMod`, `ModuleRuttEtra`, `ModuleS2V`, `ModuleSMX3`, `ModuleSVG`, `ModuleSampleHold`, `ModuleSequencer`, `ModuleSlitEcho`, `ModuleSwitch`, `ModuleTransform`, `ModuleV2S`, `ModuleVCA`, `ModuleWaveform`, `ModuleWaveshaper`, `ModuleWindow`, `ModuleWireframe` | every other module's body, fxr's control, display, generators and math groups (4.4); fxr hands in its wired `jack`, the words and option lists, and keeps the engines. LineGen is `ModuleWaveform ports`, Ramp `ModuleLFO knobs`, ScaleOffset `ModuleQuantizer knobs`, Scope `ModuleMonitor variant="scope"` |
| `KnobCv` | a CV input jack beside its knob, or its slider with `control="slider"`, touch hold opens `ParamSheet`; the app's wired jack rides in through `jackComponent` (kol-fxr's `parametric/`) |

## Frames

ARCHITECTURE §3 kept module composition in the consumers. On 2026-09-27 the user ruled the **frames** in as the fifth group: the module frame, the channel strip and the flip are what kol-monitor and kol-mirror copied from each other. What stays out is unchanged: **routing, the rack, the registry and the render loop stay in the consumer**; a frame is slots and a shape, nothing wired.

## Signal engine

`@kolkrabbi/kol-hardware/signal`.

Plain JS, no React. One expression compiler and one ADSR for every scope, envelope and animated value in the estate: before it there were four compilers (kol-monitor's and kol-mirror's `useExpressionValue`, the design editor's Oscilloscope and its modulation DSL), already drifted, two of them handing user text straight to `new Function`.

- `compileExpression(expr, { bus })` → `{ ok, fn(t, f, min, max, busValues) }`: every helper spans `[min, max]` (monitor's semantics; `min = 0` is mirror's and the editor's). Two gates in front of the Function sink (math-only characters, an identifier allowlist), browser globals shadowed, never throws, never non-finite.
- `fitRange`; `isExpression`; `EXPRESSION_HELPERS`
- `envelopeAt(t, params, { hold, cycle })` (pure, for scopes); `createEnvelope()` (the per-frame stage machine, monitor's); `stageSeconds` (0 → 5 ms, 100 → 2 s); `toRange`
- **the transport**: `createTransport(initial)` → one clock: `now()` (shaped seconds: rate, forward, reverse, ping-pong over the loop window, swing, ease, hold), `phase()` 0..1, `epoch` (stop and home only), `play`, `pause`, `toggle`, `stop`, `home`, `end`, `seek`, `seekPhase`, `setLoopSeconds`, `reset`, `set`, `subscribe`; `seekToSeconds(transport, s)` for a scrubber. kol-mirror's clock, a factory, with kol-fxr's phase and epoch (0.8.0)
- the reference as data: `EXPRESSION_SECTIONS`, `EXPRESSION_TABS` (kol-mirror's, verbatim), `ADSR_PRESETS`, `ADSR_SECTIONS`, `ADSR_TABS`

`node src/signal/signal.test.mjs` is its check. The reviewable tool is `apps/curves`.

## Consumer

Modules, the rack, the registry, routing (drag-to-patch, pending cable), the render loop. The package is presentational with seams: `ModuleHeader powered`, `JackSocket`'s `active · pending · dimPending · cablesHidden · color · onPointerDown`, and `iconComponent` on the icon-bearing controls. Consumers pick up its utilities with an explicit `@source "../node_modules/@kolkrabbi/kol-hardware/src"` line; kol-theme's `kol-sources.css` lists it too but reaches nothing in a pnpm workspace (standalone repos only, 2026-10-28).

## Tokens

`kol-components-controls.css`, in the theme umbrella; a `core` consumer imports it as a domain pack. Hardware is theme-invariant (a knob cap is black on a white panel too), so caps derive from `--kol-color-ab-black` / `-white`. LEDs are the set's own emitters, deliberately not `--kol-palette-*`.

```text
--kol-ctl-hw-cap · -well · -shade · -cap-edge · -on-cap · -rail · -case · -cable
--kol-ctl-led-red · -green · -yellow · -blue
--kol-hw-word-gap     ← a knob or a jack to its word (2; their drawings carry their own air)
--kol-hw-word-gap-box ← an icon key or an LED switch to its word (4; a box's border is its edge)
--kol-ctl-signal-input · --kol-ctl-cv-attenuate     ← HEX: JackSocket appends a hex alpha
```
