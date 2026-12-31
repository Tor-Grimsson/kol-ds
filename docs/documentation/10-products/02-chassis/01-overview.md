---
title: Chassis overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-31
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
| `ChassisHome` | kol-shell | Home, the app's first screen. Its cards take a `foot` of controls, and `fit` and `coverRatio` shape their covers |
| `HomeRail` | kol-component | Home's rail: the places, the account |
| `BrowserTopBar` | kol-shell | The path and the create buttons over Home |
| `ChassisEditor` | kol-component | An editor screen's frame, the canvas in the middle |
| `RailSwitcher` | kol-component | The narrow rail that moves between screens |
| `LeftRail` | kol-component | Where you are in the file |
| `EditorRightRail` | kol-shell | Settings for the selection or the screen |
| `ToolRail`, `Transport` | kol-shell | The dock |
| `HubSettingsRail` | kol-shell | The settings window |
| `useFrameKeys`, `useScreenMenus` | kol-shell | ⌘K and `S`, and a screen's own rows in the main menu |
| `useBrowserNav` | kol-shell | Back and Forward for `BrowserTopBar` |
| `useAccount` | kol-shell | The account's chip, sign-in window and Settings tab |
| `PhoneNav` | kol-shell | The bar at the foot under 768 |

The whole map, region by region: [[../../04-compositions/29-chassis|Chassis]].

## Adding it

The Chassis has no package of its own. Its parts come from two:

```sh
pnpm add @kolkrabbi/kol-component @kolkrabbi/kol-shell
```

Home, every region filled. Copy it whole and change what is in each region. It runs in the showcase at `/components/chassis-home` (`apps/showcase/src/examples/chassis-home/whole.jsx`):

```jsx
import { useState } from 'react'
import { Button, HomeRail, IconFrame } from '@kolkrabbi/kol-component'
import { BrowserTopBar, ChassisHome } from '@kolkrabbi/kol-shell'

const HOUR = 3600000
const KINDS = {
  picture: { label: 'Picture', name: 'image', color: 'blue' },
  document: { label: 'Document', name: 'file-text', color: 'neutral' },
  deck: { label: 'Deck', name: 'presentation', color: 'red' },
}
const file = (id, name, kind, place, photo, hours) => ({ id, name, kind, place, thumb: `/samples/photos/${photo}.jpg`, modified: Date.now() - hours * HOUR, created: Date.now() - hours * 9 * HOUR })
const FILES = [
  file('harbour', 'Harbour', 'picture', 'coast', 'tt-01', 2),
  file('dawn', 'Dawn', 'picture', 'drafts', 'tt-02', 26),
  file('small-room', 'Small room', 'document', 'drafts', 'tt-03', 75),
  file('shore', 'Shore', 'deck', 'coast', 'tt-04', 190),
]
const PLACES = [{ id: 'recents', icon: 'clock', label: 'Recents' }, { id: 'drafts', icon: 'file', label: 'Drafts' }, { id: 'coast', icon: 'folder', label: 'Coast', folder: true }]
const COLUMNS = [{ accessor: 'name' }, { accessor: 'modified' }, { accessor: 'created' }]
const SORTS = [{ value: 'modified', label: 'Last modified' }, { value: 'created', label: 'Created' }, { value: 'name', label: 'Name' }]
const tile = (kind) => <IconFrame size="3xs" name={KINDS[kind].name} color={KINDS[kind].color} />

export default function Home() {
  const [files, setFiles] = useState(FILES)
  const [at, setAt] = useState('recents')
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('all')
  const [sort, setSort] = useState('modified')
  const [selected, setSelected] = useState(new Set())
  const place = PLACES.find((p) => p.id === at)
  const inPlace = (p) => files.filter((f) => p.id === 'recents' || f.place === p.id)
  const shown = inPlace(place)
    .filter((f) => (kind === 'all' || f.kind === kind) && f.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]))
  const create = (made) => setFiles([{ id: `new-${files.length}`, name: 'Untitled', kind: made, place: place.folder ? at : 'drafts', modified: Date.now(), created: Date.now() }, ...files])
  const star = (f) => setFiles(files.map((x) => (x.id === f.id ? { ...x, starred: !x.starred } : x)))
  const places = PLACES.map((p) => ({ id: p.id, icon: p.icon, label: p.label, count: inPlace(p).length, selected: p.id === at, onClick: () => { setAt(p.id); setSelected(new Set()) } }))
  return (
    <div className="h-dvh">
      <ChassisHome title={place.folder && place.label} places={places} columns={COLUMNS}
        cards={shown.map((f) => ({ ...f, icon: tile(f.kind) }))} cardProps={{ onOpen: () => {}, onStar: star }}
        selected={selected} onSelect={setSelected} scope={at}
        controls={{
          filters: [{ id: 'kind', label: 'Kind', value: kind, onChange: setKind, options: [{ value: 'all', label: 'All kinds' }, ...Object.entries(KINDS).map(([value, k]) => ({ value, label: k.label }))] }],
          sort: { value: sort, options: SORTS, onChange: setSort },
        }}
        sidebar={(
          <HomeRail title="Harbour" homeMenu={[[{ label: 'Settings', icon: 'settings-01', run: () => {} }]]} query={query} onQueryChange={setQuery} items={places}
            starred={files.filter((f) => f.starred).map((f) => ({ id: f.id, icon: KINDS[f.kind].name, label: f.name }))} account={{ name: 'Ada Berg', initial: 'A' }} />
        )}
        topBar={(
          <BrowserTopBar crumbs={[place.folder ? 'Home' : place.label]}
            actions={place.folder
              ? <Button variant="accent" size="md" iconLeft="plus" onClick={() => create('picture')}>Create</Button>
              : Object.entries(KINDS).map(([id, k]) => <Button key={id} size="md" radius="full" onClick={() => create(id)}>{tile(id)}{k.label}</Button>)} />
        )} />
    </div>
  )
}
```

Home has two tops:

| Place | `title` | What stands over the files |
|---|---|---|
| A list over the files: Recents, Drafts, Trash | None; its name is `BrowserTopBar`'s crumb | One 24 row: `lead` at the left, the filters, the sort and the grid or list switch at the right |
| Inside a folder | The folder's name | The folder's glyph and its name large, the same controls at its right |

Handed `cards` alone, Home starts as a list, draws the grid and list switch, holds the view and keeps the choice. The list is a `FilesList` of the same cards. `listTop` and `view`, where an app passes them, win over this, and a view a person picked wins over `view`. `switch={false}` is the app saying it wants one view.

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

A rail's `footer` (`LeftRail`, `EditorRightRail`, `Rail mode="docked"`) is a row in view while the sections scroll. The Rail draws its line and its room. A section in `LeftRail`'s `sections` with `defaultOpen: false` starts shut.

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
