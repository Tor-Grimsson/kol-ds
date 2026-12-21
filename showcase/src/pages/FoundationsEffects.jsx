import { useState } from 'react'
import { Tooltip } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import STYLES from '../usage/styles.json'
import { relatedDocs } from '../nav/vault.js'

const RELATED = relatedDocs(['01-foundations/20-effects.md', '01-foundations/19-styles.md', '01-foundations/02-color.md'])
const SHADOWS = [
  ['Window', '--kol-shadow-float'], ['Menu', '--kol-menu-shadow'], ['Modal', '--kol-modal-shadow'],
  ['Tooltip', '--kol-tooltip-shadow'], ['Bottom Rail', '--kol-shadow-rail-up'],
]
const GLASS = [['Page glass', 'kol-float-glass', '.kol-float-glass'], ['Media glass', 'kol-float-glass dark', '.kol-float-glass.dark']]
const PICTURE = 'linear-gradient(135deg, #ff6b35 0%, #f7c548 30%, #3a86ff 65%, #1b1b3a 100%)'

const layers = (v) => v.split(/,(?![^(]*\))/).map((x) => x.trim()).filter(Boolean)

function Effect({ name, copy, read, children }) {
  const [lines, setLines] = useState(null)
  const [copied, setCopied] = useState(false)
  const look = (e) => { setCopied(false); setLines(read(e.currentTarget)) }
  const press = () => { navigator.clipboard?.writeText(copy); setCopied(true) }
  const label = copied ? `Copied ${copy}` : !lines ? name : <span className="flex flex-col">{lines.map((l, i) => <span key={i}>{l}</span>)}</span>
  return (
    <div className="flex flex-col gap-2">
      <Tooltip label={label}>
        <button type="button" data-effect={name} onPointerEnter={look} onFocus={look} onClick={press} className="block w-full cursor-copy text-left">
          {children}
        </button>
      </Tooltip>
      <code className="kol-mono-12 text-fg-64">{name}</code>
    </div>
  )
}

function Shadow({ label, token }) {
  const rail = token === '--kol-shadow-rail-up'
  return (
    <Effect name={token} copy={`var(${token})`} read={(el) => layers(getComputedStyle(el.firstChild).boxShadow)}>
      <div
        className={`flex h-20 items-center justify-center bg-surface-secondary text-surface-on-primary kol-helper-12 ${rail ? 'mt-6 rounded-t-[16px]' : 'rounded-[8px]'}`}
        style={{ boxShadow: `var(${token})` }}
      >
        {label}
      </div>
    </Effect>
  )
}

function Glass({ label, cls, name }) {
  const read = (el) => {
    const cs = getComputedStyle(el.querySelector('.kol-float'))
    return [`fill ${cs.backgroundColor}`, `blur ${cs.backdropFilter}`, ...layers(cs.boxShadow)]
  }
  return (
    <Effect name={name} copy={`kol-float ${cls}`} read={read}>
      <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-[8px]" style={{ background: PICTURE }}>
        <div className={`kol-float ${cls} rounded-full px-4 py-2 kol-helper-12`}>{label}</div>
      </div>
    </Effect>
  )
}

export default function FoundationsEffects() {
  usePageMeta({ tags: [], related: RELATED })
  const typed = STYLES.typedShadows
  return (
    <>
      <DocHeader eyebrow="KOL Foundations" title="Effects"
        lede="The shadows and the glass in the Style and mode the site is set to. Hover a tile for its value, press it to copy." />
      <DocSection id="shadows" title="Shadows" lede="The shadow set, named by what casts each one.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHADOWS.map(([label, token]) => <Shadow key={token} label={label} token={token} />)}
        </div>
      </DocSection>
      <DocSection id="glass" title="Glass" lede="Page glass is what a part on the page wears; media glass is a part over a picture or video, dark on any page.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {GLASS.map(([label, cls, name]) => <Glass key={name} label={label} cls={cls} name={name} />)}
        </div>
      </DocSection>
      <DocSection id="typed" title="Typed in parts" lede="Shadows a part writes itself instead of reading the set. An allowed one says why.">
        <ul className="flex flex-col gap-2">
          {typed.map((t) => (
            <li key={t.at} className="flex flex-col gap-0.5">
              <code className="kol-mono-12">{t.at}</code>
              <span className="kol-helper-12 text-fg-64">{t.allowed ? `allowed: ${t.allowed}` : t.text}</span>
            </li>
          ))}
        </ul>
      </DocSection>
    </>
  )
}
