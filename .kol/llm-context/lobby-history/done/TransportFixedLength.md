---
component: TransportFixedLength
source: kol-hq/apps/social/src/screens/Post.jsx#L78
staged: 2026-12-30
status: draft
deps: [Transport, Timecode, ToolRail, ButtonSplit, InputGroup]
---

# TransportFixedLength

## Purpose
`Transport` shows where the playhead is and never how long the film is, unless the length can be changed. A film with a fixed length has no place for it, so an app adds `Timecode` beside `Transport` and the time is on screen twice. Second, smaller: `onStep` draws nothing when `time` is a number.

## What happens today
Source: `packages/shell/src/Transport.jsx`, the same file as the installed `kol-shell@0.192.1`.

- `length` is read to stop a typed time (line 46) and is drawn in one place only: an editable field in the settings window, when `onLength` is given (line 81). With `length` and no `onLength` it is never drawn.
- `settings` is true whenever `time` is a number (lines 39 to 40). The step buttons are drawn only in the branch where `settings` is false (lines 68 to 71). So with a time in seconds `onStep`, `atStart` and `atEnd` are taken and nothing is drawn. The doc line says "a field that has no settings" (line 27) and does not say that a number always has settings.

In kol-hq's social app:

| Screen | Line | What it does to get the length |
|---|---|---|
| Post | `apps/social/src/screens/Post.jsx#L78` | `Transport` and then `Timecode current total` in the same bar; the steps are two ghost `Button`s in `after` |
| Play | `screens/Play.jsx#L115-L116` | the same pair |
| Kit | `screens/Kit.jsx#L45` | the same pair, `length={5}` |

## Props
| prop | type | default | controls |
|---|---|---|---|
| `showLength` | boolean | `false` | with `length` set: the length is drawn after the time, read only, in the picked unit (`1.20 s / 5.00 s`). With `onLength` it stays editable in the window as now |
| `lengthLabel` | string | unset | the length as text, for a `time` that is text (`00:12:00`); drawn the same way |
| `onStep` | Function | unset | as now, and also drawn when `time` is a number: one step button on each side of the time's split |

## The case that fails today
```jsx
<Transport playing={p} onPlay={setP} time={1.2} onTime={go} length={5} onStep={step} />
```

Drawn: Play and `1.20 s` with the sliders button. Not drawn: the 5 seconds, and the two step buttons. Wanted: `1.20 s / 5.00 s` with a step on each side, and no `Timecode` beside it.

## Variants
None.

## Styling
The length in the look `Timecode` gives its total (`text-oq-48`, `tabular-nums`), inside the bar, so the bar stays one surface.

## Recreation notes
- If the steps are left out by design when there are settings, say so in the `onStep` line and name `after` with `ToolSplit`s as the way. Then only `showLength` is asked for.
- `Timecode` keeps its use where there is no `Transport`: social's Play shows the 60 second limit while it records, and no transport is drawn then.
- The chassis rule "the dock holds tools, or a transport" is easier to keep when a transport needs nothing beside it: see `ChassisRulesCheck`.

## ✅ RESOLUTION — 2026-12-31 · kol-shell@0.193.0

Transport takes showLength (the length after the time, read only, as 1.20 s / 5.00 s) and lengthLabel (the length as text). onStep is drawn when time is a number too: step back, the time, the length, step forward, in one bar. Needs kol-theme 0.317.0.

**Remainder here:** none — kol-hq bump kol-shell to 0.193.0 and kol-theme to 0.317.0; drop Timecode beside Transport.

