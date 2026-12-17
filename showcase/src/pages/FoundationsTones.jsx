import { useState } from 'react'
import {
  Button, Dropdown, IconFrame, Input, SearchInput, SettingsChoice, SettingsSwitch, ToggleGroup,
} from '@kolkrabbi/kol-component'
import { ThemeToggle } from '@kolkrabbi/kol-framework'
import { DocHeader, DocSection, usePageMeta } from '@kolkrabbi/kol-workshop'
import { relatedDocs } from '../nav/vault.js'

/**
 * FoundationsTones — the control set on any ground, in any tone (user, 2026-09-26: "a page
 * where I can select the surface class and have a bunch of icon containers, buttons, dropdowns,
 * text fields etc. that change … 2 dropdowns, one for tone, one for surface").
 *
 * Every control below is rendered with NO tone or variant of its own, inside one wrapper that
 * carries the picked surface and the picked `kol-tone-*` class — which is exactly how a page
 * tones its controls (tone-is-the-ground-axis). "none" is the absence of a tone: each control
 * falls back to its family's default.
 */
const D = { divider: true }
const TONE_OPTIONS = [
  { value: 'none', label: 'none (inherit)' }, D,
  ...['sunken', 'secondary', 'primary', 'inverted'].map((v) => ({ value: v, label: `kol-tone-${v}` })), D,
  ...['outline', 'ghost'].map((v) => ({ value: v, label: `kol-tone-${v}` })),
]
const SURFACES = ['primary', 'secondary', 'tertiary', 'inverse']

const WASHES = { none: '', 'fg-02': 'bg-fg-02', 'fg-04': 'bg-fg-04' }

const opts = (list, fmt = (v) => v) => list.map((v) => ({ value: v, label: fmt(v) }))

const RELATED = relatedDocs(['01-foundations/13-tone-lookup.md', '01-foundations/02-color.md'])

export default function FoundationsTones() {
  usePageMeta({ tags: [], related: RELATED })
  const [tone, setTone] = useState('sunken')
  const [surface, setSurface] = useState('primary')
  const [wash, setWash] = useState('fg-02')
  const [view, setView] = useState('grid')
  const [on, setOn] = useState(true)
  const [aspect, setAspect] = useState('4:5')
  const [text, setText] = useState('')

  return (
    <>
      <DocHeader
        eyebrow="KOL · Foundations"
        title="Tones"
        lede="The control set on a ground. Pick the surface the controls sit on, the wash a page films over it, and the tone a wrapper gives them — every control below passes no tone of its own and inherits it."
      />

      <DocSection id="visualiser" title="Visualiser">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="kol-helper-12 text-meta">Surface</span>
          <Dropdown className="w-44" size="xs" options={opts(SURFACES, (v) => `bg-surface-${v}`)} value={surface} onChange={setSurface} aria-label="Surface" />
          <span className="kol-helper-12 text-meta ml-4">Wash</span>
          <Dropdown className="w-32" size="xs" options={opts(Object.keys(WASHES))} value={wash} onChange={setWash} aria-label="Wash" />
          <span className="kol-helper-12 text-meta ml-4">Tone</span>
          <Dropdown className="w-44" size="xs" options={TONE_OPTIONS} value={tone} onChange={setTone} aria-label="Tone" />
        </div>

        <div
          className={`bg-surface-${surface} ${tone === 'none' ? '' : `kol-tone-${tone}`} rounded border border-fg-08 overflow-hidden`}
        >
          <div className={`${WASHES[wash]} flex flex-col gap-8 p-8`}>
          <Row label="Buttons">
            <Button size="xs">Button</Button>
            <Button size="xs">Button</Button>
            <Button size="xs" iconLeft="plus">With icon</Button>
            <Button size="xs" iconOnly="settings-01" aria-label="Settings" />
          </Row>
          <Row label="Icon frames">
            <IconFrame name="settings-01" size="sm" aria-label="Settings" />
            <IconFrame name="search" size="sm" aria-label="Search" />
            <IconFrame name="refresh" size="sm" aria-label="Refresh" />
            <IconFrame name="x" size="sm" aria-label="Close" />
            <ThemeToggle fill="none" label={false} size="xs" />
          </Row>
          <Row label="Dropdowns">
            <Dropdown className="w-40" size="xs" options={opts(['1:1', '4:5', '16:9'])} value={aspect} onChange={setAspect} aria-label="Aspect" />
            <div className="w-40"><SettingsChoice options={['1:1', '4:5', '16:9']} value={aspect} onChange={setAspect} ariaLabel="Aspect (SettingsChoice)" /></div>
          </Row>
          <Row label="Fields">
            <div className="w-56"><Input size="xs" value={text} onChange={(e) => setText(e.target.value)} placeholder="Input" /></div>
            <div className="w-56"><SearchInput size="xs" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search" /></div>
          </Row>
          <Row label="Toggles">
            <ToggleGroup ariaLabel="View" value={view} onChange={setView} options={[{ value: 'grid', icon: 'grid', ariaLabel: 'Grid view' }, { value: 'list', icon: 'view-list', ariaLabel: 'List view' }]} />
            <SettingsSwitch on={on} onChange={setOn} />
          </Row>
          </div>
        </div>
      </DocSection>
    </>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="kol-helper-12 text-meta">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}
