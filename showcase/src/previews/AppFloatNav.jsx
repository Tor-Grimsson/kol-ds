import { useState } from 'react'
import { AppFloatNav } from '@kolkrabbi/kol-shell'

/* the toolbar transport, live: play and pause, rewind and stop, loop and its length */
function TransportToolbarPreview() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(1.25)
  const [loop, setLoop] = useState(true)
  const [loopLength, setLoopLength] = useState(4)
  return <AppFloatNav variant="toolbar" playing={playing} time={time} loop={loop} loopLength={loopLength}
    onPlay={setPlaying} onRewind={() => setTime(0)} onStop={() => { setPlaying(false); setTime(0) }} onLoop={setLoop} onLoopLength={setLoopLength} />
}

/* THE APPFLOATNAV BOARD (FloatingStyleAndSignInDemos § 5 — *"DS should consider hosting such a page on showcase"*; round 3's
 * values, W16 2026-10-31). Every variant on every surface over a busy ground.
 * The nav is fixed to the viewport; each frame is transformed, so it is the nav's containing block and the nav sits in it. */

export const stage = 'full'

const SURFACES = ['solid', 'glass-dark', 'glass-light']

/* fxr's rows on the board, as data */
const NAV = [
  { id: 'editor', icon: 'desktop', label: 'Editor' },
  { id: 'labs', icon: 'globe', label: 'Labs' },
  { id: 'randomiser', icon: 'refresh', label: 'Randomiser', sub: [{ label: 'Generate', icon: 'shuffle' }, { label: 'Effects', icon: 'layers' }] },
  { id: 'morph', icon: 'swap', label: 'Morph' },
]
const MORE = [
  { path: '#library', icon: 'nav-library', label: 'Library' },
  { path: '#new', icon: 'plus', label: 'New File' },
  { path: '#signin', icon: 'user', label: 'Sign in' },
  { path: '#settings', icon: 'nav-settings', label: 'Settings' },
]
const PANEL = [
  { id: 'home', icon: 'nav-home', label: 'Home', onPress: () => {} },
  { id: 'catalog', icon: 'nav-library', label: 'Catalog', onPress: () => {} },
  { id: 'params', icon: 'slider-01', label: 'Params', onPress: () => {}, selected: true },
  { id: 'transport', icon: 'play-solid', label: 'Transport', onPress: () => {} },
]
const TRANSPORT = [
  { id: 'play', icon: 'play', label: 'Play', selected: true },
  { id: 'pause', icon: 'pause', label: 'Pause' },
  { id: 'loop', icon: 'repeat', label: 'Loop length' },
  { id: 'stop', icon: 'stop', label: 'Stop' },
  { id: 'rewind', icon: 'rewind', label: 'Rewind' },
]

const SHAPES = {
  mobile: (surface) => <AppFloatNav variant="mobile" shape="pill" surface={surface} items={NAV} sheetItems={MORE} currentPath="labs" onNavigate={() => {}} />,
  dock: (surface) => <AppFloatNav variant="dock" shape="pill" shadow surface={surface} items={NAV} sheetItems={MORE} currentPath="labs" onNavigate={() => {}} />,
  panel: (surface) => <AppFloatNav variant="panel" shape="pill" surface={surface} items={PANEL} actions={[{ label: 'Settings', icon: 'nav-settings', onPress: () => {} }]} currentPath="#none" onNavigate={() => {}} />,
  transport: (surface) => <AppFloatNav variant="transport" surface={surface} items={TRANSPORT} timecode={{ current: '00:04:12', total: '00:12:00' }} sheetFor={{ loop: [{ label: '1 bar', checked: false, onPress: () => {} }, { label: '4 bars', checked: true, onPress: () => {} }] }} />,
  'transport inline': (surface) => <AppFloatNav variant="transport" inline surface={surface} items={TRANSPORT} timecode={{ current: '00:04:12', total: '00:12:00' }} sheetFor={{ loop: [{ label: '1 bar', checked: false, onPress: () => {} }, { label: '4 bars', checked: true, onPress: () => {} }] }} className="absolute! left-4 bottom-6" />,
  labels: (surface) => <AppFloatNav variant="mobile" shape="pill" labels surface={surface} items={NAV} sheetItems={MORE} currentPath="labs" onNavigate={() => {}} />,
}

/* a busy ground, so glass has something to work on */
const GROUND = {
  background: [
    'radial-gradient(40% 55% at 22% 70%, rgb(214 98 52 / .75), transparent 70%)',
    'radial-gradient(35% 50% at 78% 30%, rgb(70 110 220 / .7), transparent 70%)',
    'radial-gradient(30% 40% at 60% 85%, rgb(230 200 80 / .55), transparent 70%)',
    'var(--kol-surface-primary)',
  ].join(', '),
}

function Frame({ label, children, height = 280 }) {
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <span className="kol-mono-12 text-meta">{label}</span>
      <div
        data-frame={label}
        className="relative w-full overflow-hidden rounded-[var(--kol-radius-sm)] [--kol-shell-rail-width:0px] [&_.kol-mobile-tabbar]:!flex"
        style={{ ...GROUND, height, transform: 'translateZ(0)' }}
      >
        <span className="absolute left-4 top-3 kol-mono-16 text-fg-48 pointer-events-none">Labs Randomiser Morph</span>
        {children}
      </div>
    </div>
  )
}

export const variants = ['default', 'toolbar', 'phone']

/* `labels` (kol-fxr's tab bar, plan-2026-12-08-ds-owns-the-ui 3.2): four places fit, so four sit in the bar; with seven,
   the first four and More, which lists the rest (Labs, Randomiser and Settings are there, not dropped) */
const TABS = [
  { path: '/home', icon: 'clock', label: 'Recents' },
  { path: '/home/search', icon: 'search', label: 'Search' },
  { path: '/home/activity', icon: 'bell', label: 'Activity' },
  { path: '/home/mirror', icon: 'cursor-click', size: 27, label: 'Mirror' },
  { path: '/labs', icon: 'globe', label: 'Labs' },
  { path: '/randomiser', icon: 'refresh', label: 'Randomiser' },
  { path: '/settings', icon: 'nav-settings', label: 'Settings' },
]
function PhoneTabs() {
  const [path, setPath] = useState('/home')
  return (
    <div className="grid gap-4 @container md:grid-cols-2">
      <Frame label="labels · four places" height={120}><AppFloatNav variant="phone" labels items={TABS.slice(0, 4)} currentPath={path} onNavigate={setPath} /></Frame>
      <Frame label="labels · seven places, More holds the rest" height={120}><AppFloatNav variant="phone" labels items={TABS} currentPath={path} onNavigate={setPath} /></Frame>
    </div>
  )
}

export default function AppFloatNavPreview({ variant = 'default' }) {
  if (variant === 'phone') return (
    <div className="flex w-full flex-col gap-8">
      <AppFloatNav variant="phone" items={[...NAV, ...MORE].map((r) => ({ path: r.path ?? r.id, icon: r.icon, label: r.label, onPress: () => {} }))} currentPath="labs" />
      <PhoneTabs />
    </div>
  )
  /* toolbar (kolbox's transport, a plain variant since plan-2026-11-29-one-set-fold W4 run 2) */
  if (variant === 'toolbar') return <TransportToolbarPreview />
  return (
    <div className="@container flex flex-col gap-8 w-full">
      {Object.entries(SHAPES).map(([shape, nav]) => (
        <div key={shape} className="grid gap-4 @4xl:grid-cols-3">
          {SURFACES.map((surface) => (
            <Frame key={surface} label={`${shape} · ${surface}`}>{nav(surface)}</Frame>
          ))}
        </div>
      ))}
    </div>
  )
}
