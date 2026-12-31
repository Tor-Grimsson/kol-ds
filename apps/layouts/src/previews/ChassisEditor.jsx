import { useRef } from 'react'
import { ChassisEditor, Button, Rail, RailPill, LeftRail, CanvasRuler, LabeledControlSection, AccountMenu, MenuDropdown } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailPillRight, RailTop, RightRailTop, RAIL_ZOOM, ToolRail } from '@kolkrabbi/kol-shell'

export const frame = 720

export const stage = 'full'

const RailSection = ({ title, children }) => (
  <div className="flex flex-col gap-2 p-4">
    <span className="kol-mono-10 text-fg-32">{title}</span>
    {children}
  </div>
)

export const variants = ['default', 'docked', 'minimized', 'minimized-rulers-off']

const DOCK = [{ id: 'select', icon: 'pointer', label: 'Select', kbd: 'V' }, { id: 'pen', icon: 'pen', label: 'Pen', kbd: 'P' }, { divider: true }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }]
const SECTIONS = ['Position', 'Layout', 'Appearance', 'Fill', 'Stroke', 'Effects', 'Export']

function Minimized({ rulers }) {
  const canvas = useRef(null)
  const top = (
    <RightRailTop account={<AccountMenu compact initial="K" name="Account" />} onPreview={() => {}} onExport={() => {}}
      zoom={<MenuDropdown fused={false} tone="primary" ariaLabel="Zoom" value="55%" options={['50%', '55%', '100%']} className={RAIL_ZOOM} />} />
  )
  return (
    <div className="h-dvh w-full"><ChassisEditor docked rulers={rulers} toolbar={<ToolRail variant="dock" value="select" tools={DOCK} />}>
      <div ref={canvas} className="relative h-full">
        {rulers && <CanvasRuler containerRef={canvas} />}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="aspect-video w-1/2 bg-fg-08 shadow-[0_0_0_1px_var(--kol-accent-primary)]" data-canvas-frame />
        </div>
      </div>
      <RailPill name="Untitled" onExpand={() => {}} onMark={() => {}}>
        <LeftRail float={{ layers: true }} layers={[{ id: 'f', icon: 'frame', label: 'Frame', selected: true }]} />
      </RailPill>
      <RailPillRight>
        <RailTop.Provider value={top}>
          <EditorRightRail title="Frame" titleMenu>
            {SECTIONS.map((label) => <LabeledControlSection key={label} variant="editor" label={label} collapsible />)}
          </EditorRightRail>
        </RailTop.Provider>
      </RailPillRight>
    </ChassisEditor></div>
  )
}

export default function EditorShellPreview({ variant = 'default' }) {
  if (variant === 'minimized' || variant === 'minimized-rulers-off') return <Minimized rulers={variant === 'minimized'} />
  if (variant === 'docked') return (
    <div className="h-dvh w-full"><ChassisEditor docked
      topbar={<div className="h-14 shrink-0" />}
      left={<Rail mode="docked" side="left" aria-label="Layers" />}
      right={<Rail mode="docked" side="right" aria-label="Properties" />}
    /></div>
  )
  return (
    <div className="overflow-hidden rounded border border-fg-16">
      <ChassisEditor
        height={440}
        railWidth={220}
        topbar={
          <div className="flex h-12 items-center justify-between px-4">
            <span className="kol-mono-12">Untitled composition</span>
            <Button size="xs">Export</Button>
          </div>
        }
        leftHeader={<div className="flex h-10 items-center px-4 kol-mono-12">Layers</div>}
        left={
          <RailSection title="LAYERS">
            <span className="kol-sans-body-02">Background</span>
            <span className="kol-sans-body-02">Headline</span>
            <span className="kol-sans-body-02">Product shot</span>
          </RailSection>
        }
        canvasHeader={
          <div className="flex h-10 items-center gap-4 px-4 kol-mono-12 text-fg-48">
            <span>Move</span><span>Frame</span><span>Text</span><span>Shape</span>
          </div>
        }
        rightHeader={<div className="flex h-10 items-center px-4 kol-mono-12">Inspector</div>}
        right={
          <RailSection title="TRANSFORM">
            <span className="kol-sans-body-02">X 120 · Y 150</span>
            <span className="kol-sans-body-02">W 420 · H 420</span>
          </RailSection>
        }
      >
        <div className="flex h-full items-center justify-center">
          <div className="flex h-52 w-40 items-center justify-center rounded border border-fg-16 bg-fg-08 kol-mono-10 text-fg-32">
            4:5 canvas
          </div>
        </div>
      </ChassisEditor>
    </div>
  )
}
