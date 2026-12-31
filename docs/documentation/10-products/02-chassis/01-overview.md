---
title: Chassis overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-30
description: What Chassis is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Chassis]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/26-kolbox-system|Kolbox style]]"
  - "[[../../09-apps/INDEX|Apps]]"
---

# Chassis overview

## Parts

| Part | From | What it is |
|---|---|---|
| `ChassisHome` | kol-shell | Home, the app's first screen |
| `HomeRail` | kol-component | Home's rail: the places, the account |
| `BrowserTopBar` | kol-shell | The path and the create buttons over Home |
| `ChassisEditor` | kol-component | An editor screen's frame, the canvas in the middle |
| `RailSwitcher` | kol-component | The narrow rail that moves between screens |
| `LeftRail` | kol-component | Where you are in the file |
| `EditorRightRail` | kol-shell | Settings for the selection or the screen |
| `ToolRail`, `Transport` | kol-shell | The dock |
| `HubSettingsRail` | kol-shell | The settings window |
| `PhoneNav` | kol-shell | The bar at the foot under 768 |

The whole map, region by region: [[../../04-compositions/29-chassis|Chassis]].

## Adding it

The Chassis has no package of its own. Its parts come from two:

```sh
pnpm add @kolkrabbi/kol-component @kolkrabbi/kol-shell
```

Home:

```jsx
import { HomeRail } from '@kolkrabbi/kol-component'
import { ChassisHome } from '@kolkrabbi/kol-shell'

<ChassisHome sidebar={<HomeRail title="Chess" homeMenu={menu} items={places} account={account} />}
  topBar={bar} cards={files} />
```

Handed `cards` alone, Home draws the grid and list switch, holds the view and keeps the choice. The list is a `FilesList` of the same cards. `switch={false}` is the app saying it wants one view.

An editor screen, every region filled. Copy it whole and change what is in each region, never where the regions are. It runs in the showcase at `/components/chassis-editor` (`apps/showcase/src/examples/chassis-editor/whole.jsx`):

```jsx
import { useEffect, useRef, useState } from 'react'
import { ChassisEditor, Input, LabeledControl, LabeledControlSection, LeftRail, Menu, NavRow, RailSwitcher, Textarea, TimelineDock, ToolSplit } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop, ToolRail, Transport } from '@kolkrabbi/kol-shell'

const LENGTH = 8
const SPACES = [{ value: 'file', icon: 'file', label: 'File' }, { value: 'home', icon: 'home', label: 'Home' }]
const VERSIONS = ['Square', 'Upright', 'Wide']
const LAYERS = [{ id: 'title', icon: 'font', label: 'Title', keyframes: [0, 2] }, { id: 'picture', icon: 'image', label: 'Picture', keyframes: [1, 6] }, { id: 'ground', icon: 'frame', label: 'Ground', keyframes: [] }]
const TOOLS = [{ id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'text', icon: 'font', label: 'Text', kbd: 'T' }]

export default function Editor({ dock = 'transport' }) {
  const mark = useRef(null)
  const [menu, setMenu] = useState(false)
  const [version, setVersion] = useState('Square')
  const [layer, setLayer] = useState('picture')
  const [hidden, setHidden] = useState(['title'])
  const [tool, setTool] = useState('select')
  const [timeline, setTimeline] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(1.5)
  const [values, setValues] = useState({ caption: 'The harbour at six in the morning, before the boats go out and the light turns hard.', opacity: '100', width: '1080', height: '1350' })
  useEffect(() => {
    if (!playing) return undefined
    const tick = setInterval(() => setTime((t) => (t + 0.05 < LENGTH ? t + 0.05 : 0)), 50)
    return () => clearInterval(tick)
  }, [playing])
  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value })
  const shown = (id) => !hidden.includes(id)
  const flip = (id) => setHidden(shown(id) ? [...hidden, id] : hidden.filter((h) => h !== id))
  const openTimeline = { icon: 'keyframe', label: 'Timeline', lit: timeline, onClick: () => setTimeline(!timeline) }
  return (
    <div className="flex h-dvh overflow-hidden">
      <RailSwitcher ref={mark} markOpen={menu} onMark={() => setMenu(!menu)} value="file" items={SPACES}
        foot={[{ icon: 'settings-01', label: 'Settings', onClick: () => {} }]} />
      <Menu aria-label="Main menu" anchor={mark} open={menu} onClose={() => setMenu(false)} placement="right-start" onSelect={(row) => row.run()}
        groups={[[{ label: 'Home', icon: 'home', run: () => {} }], [{ label: 'Settings', icon: 'settings-01', run: () => {} }]]} />
      <div className="h-full min-w-0 flex-1">
        <ChassisEditor docked resizable
          left={(
            <LeftRail file="Harbour" place="Files"
              sections={[{ label: 'Versions', children: VERSIONS.map((v) => <NavRow key={v} size="xs" label={v} selected={v === version} onClick={() => setVersion(v)} />) }]}
              layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => setLayer(l.id), visible: shown(l.id), onToggleVisible: () => flip(l.id) }))} />
          )}
          right={(
            <RailTop.Provider value={<RightRailTop onPreview={() => setPlaying(true)} onExport={() => {}} />}>
              <EditorRightRail title={LAYERS.find((l) => l.id === layer).label}>
                <LabeledControlSection variant="editor" label="Text">
                  <LabeledControl label="Caption"><Textarea axis="y" rows={4} value={values.caption} onChange={set('caption')} /></LabeledControl>
                </LabeledControlSection>
                <LabeledControlSection variant="editor" label="Picture">
                  <LabeledControl horizontal label="Opacity"><Input width="100%" unit="%" value={values.opacity} onChange={set('opacity')} /></LabeledControl>
                </LabeledControlSection>
                <LabeledControlSection variant="editor" label="Frame">
                  <LabeledControl horizontal label="Width"><Input width="100%" unit="px" value={values.width} onChange={set('width')} /></LabeledControl>
                  <LabeledControl horizontal label="Height"><Input width="100%" unit="px" value={values.height} onChange={set('height')} /></LabeledControl>
                </LabeledControlSection>
              </EditorRightRail>
            </RailTop.Provider>
          )}
          toolbar={dock === 'tools'
            ? <ToolRail tools={[...TOOLS, { divider: true }, { id: 'timeline', ...openTimeline }]} value={tool} onChange={setTool} />
            : <Transport playing={playing} onPlay={setPlaying} time={time} onTime={setTime} length={LENGTH} end={<ToolSplit {...openTimeline} />} />}
          canvasFooter={timeline && (
            <TimelineDock layers title="Harbour" count={LAYERS.length} time={time} duration={LENGTH} playing={playing}
              tracks={LAYERS.map((l) => ({ id: l.id, name: l.label, icon: l.icon, keyframes: l.keyframes, visible: shown(l.id), locked: false, selected: l.id === layer }))}
              onSeek={setTime} onPlay={setPlaying} onSelect={(t) => setLayer(t.id)} onToggleVisible={(t) => flip(t.id)} onClose={() => setTimeline(false)} />
          )}>
          <div className="flex h-full items-center justify-center p-8 pb-(--kol-canvas-dock)">
            {shown('picture') && <img src="/samples/photos/tt-01.jpg" alt="Harbour" className="max-h-full object-contain" style={{ opacity: values.opacity / 100 }} />}
          </div>
        </ChassisEditor>
      </div>
    </div>
  )
}
```

What never goes in each region, from [[../../04-compositions/29-chassis|the map]]:

| Region | KOL part | In the code | What never goes in |
|---|---|---|---|
| Switcher | `RailSwitcher` | Beside `ChassisEditor`, the main menu on its mark, Settings in `foot` | Files, shelves, labels, anything on Home or under 768 |
| Left rail | `LeftRail` | `left`: `file`, `place`, its own `sections`, `layers` with `visible` and `onToggleVisible` | A setting for the selection |
| Canvas | `ChassisEditor`'s `children` | The picture | Permanent controls; they go in a rail or the dock |
| Right rail | `EditorRightRail`, `LabeledControlSection` | `right`: `RightRailTop` through `RailTop`, then three sections | Navigation, a list of files |
| Dock | `ToolRail`, `Transport` | `toolbar`: one or the other, never one inside the other | Settings, menus of files |
| Timeline | `TimelineDock` | `canvasFooter`; it covers the dock while it is open | Anything with no time in it |

`resizable` on the frame puts each rail in a `RailResize`, so a drag on its canvas edge resizes it. Long text is why a user drags a rail wider. An app never sets the width.

The canvas sets `--kol-canvas-dock` to the height the dock covers at its foot (60: the bar's 48 and the 12 under it), and to `0px` with no `toolbar` and on a phone. The picture fits with `pb-(--kol-canvas-dock)`. The timeline is not in this token.

The steps in order, and the form for a library of documents: [[../../04-compositions/29-chassis|Chassis, Building one]].

## Rules

- Kolbox is not the Chassis. [[../../04-compositions/26-kolbox-system|Kolbox]] is a Style, values only. An app that takes Kolbox's colours and not this frame is built wrong.
- Left is where you are. Right is settings. They never swap and never mix.
- One ground. Regions are parted by a 1px line, not by a gap, a card or a second fill.
- Only what floats has a shadow: the dock, a menu, a window.
- Nothing in a rail has a fill at rest. The open place is lit in `--kol-ui-selected`.
- A menu opens under its button, 4 below.
- A focus ring shows only once Tab is pressed, and an app writes none of its own: [[../../03-components/05-control-chrome|the control chrome law]].
- The app's keys open in the command window: `CommandOverlay` with `mode="shortcuts"`, the same list Settings shows. Never `ShortcutsOverlay` as a modal of its own.
- Which sections and rows a Rail holds, and their order, is the app's content. Set it by composition or a prop, never a fork and never a ticket. The look and the parts are KOL's.
- A rail is 240 wide and the switcher 49. An editor's rails resize by their canvas edge; Home's does not.
- A part a Chassis page names and KOL lacks is a ticket here, never a copy in the app.
- The check is `tools/chassis-check.js`, and its count is 0. It fails on a bar inside a bar, a rail width set by the app, the settings window's `SettingsSections` in a docked rail, and a Home with one view and no `switch={false}`: [[05-the-middle|What the middle may hold, The check]].

## Where

| What | Page |
|---|---|
| The regions, the flow, the house rules and how to build one | [[../../04-compositions/29-chassis\|Chassis]] |
| Every app that stands in it, a page per feature | [[../../09-apps/INDEX\|Apps]] |
| A Style, which is values only and not the frame | [[../../04-compositions/26-kolbox-system\|Kolbox style]] |

## Its apps

| App | State |
|---|---|
| fxr | The origin |
| Folio | On it, partly on a phone |
| Chess | On it, on a phone too |
| record | Off it for Home, Home rail and top bar. The rest comes with Folio |

The name is for docs and speech. No component, class or package carries it. Its parts are in kol-component and kol-shell.
