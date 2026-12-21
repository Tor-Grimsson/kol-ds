import { useEffect, useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import STYLES from '../usage/styles.json'
import { relatedDocs } from '../nav/vault.js'

/**
 * FoundationsStyles — the two Styles side by side (plan-2026-12-13-family-pages 3.2). Every value is read from
 * usage/styles.json, which scripts/extract-styles.mjs computes from kol-theme.css in Chrome (validate:styles keeps it
 * true), so each column draws its own Style whatever Settings has the site on. The mode follows the site's.
 */
const RELATED = relatedDocs(['01-foundations/19-styles.md', '01-foundations/02-color.md', '01-foundations/03-typography.md', '01-foundations/09-sizes.md', '01-foundations/18-kolbox-reference.md'])
const NAMES = { default: 'Default', kolbox: 'Kolbox' }
const face = (f) => ({ fontFamily: `"${f.family}", sans-serif`, fontSize: f.size, fontWeight: f.weight, lineHeight: f.lh })

function useSiteMode() {
  const read = () => document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const [mode, set] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => set(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)'); const on = () => set(read()); mq.addEventListener('change', on)
    return () => { mo.disconnect(); mq.removeEventListener('change', on) }
  }, [])
  return mode
}

const Caption = ({ children, s }) => <span style={{ ...face(s.uiType.meta), color: s.roles['ink-meta'] }}>{children}</span>

function Frame({ s }) {
  const r = s.roles
  const tag = (t) => <span style={{ ...face(s.uiType.meta), color: r['ink-meta'] }}>{t}</span>
  return (
    <div style={{ background: r.page, border: `1px solid ${r.line}`, borderRadius: s.parts.menu.radius }} className="flex h-56 overflow-hidden">
      <div style={{ background: r['tool-canvas'], borderRight: `1px solid ${r['tool-line']}` }} className="flex w-28 flex-col gap-2 p-3">
        {tag('tool-canvas')}
        <div style={{ background: r['tool-selected'], borderRadius: s.parts['button-sm'].radius, ...face(s.uiType.row), color: r.ink }} className="px-2 py-1">tool-selected</div>
        <div style={{ ...face(s.uiType.row), color: r['ink-muted'] }} className="px-2">ink-muted</div>
        <div className="mt-auto">{tag('tool-line')}</div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div style={{ ...face(s.uiType.title), color: r.ink }}>ink on page</div>
        <div style={{ background: r.panel, border: `1px solid ${r.line}`, borderRadius: s.parts['input-md'].radius }} className="flex flex-col gap-2 p-3">
          {tag('panel, line')}
          <div style={{ background: r['tool-field'], borderRadius: s.parts['input-md'].radius, height: s.parts['input-md'].height, ...face(s.uiType.value), color: r.ink }} className="flex items-center px-2">tool-field</div>
        </div>
        <div className="mt-auto flex items-center gap-2">
          <span style={{ background: r.accent, color: r['on-accent'], borderRadius: s.parts['button-md'].radius, height: s.parts['button-md'].height, ...face(s.uiType.label) }} className="inline-flex items-center px-3">accent, on-accent</span>
          <span style={{ ...face(s.uiType.help), color: r.danger }}>danger</span>
        </div>
      </div>
    </div>
  )
}

function Column({ style, mode, section, set }) {
  const s = STYLES[style][mode]
  const r = s.roles
  return (
    <div style={{ background: r.page, color: r.ink }} className="flex min-w-0 flex-col gap-4 rounded-[var(--kol-radius-8)] p-5">
      <span style={{ ...face(s.uiType.title) }}>{NAMES[style]}</span>
      {section === 'colour' && (
        <>
          <Frame s={s} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {Object.entries(r).map(([k, v]) => (
              <div key={k} className="flex items-center gap-2">
                <span style={{ background: v, border: `1px solid ${r.line}` }} className="size-4 shrink-0 rounded-full" />
                <Caption s={s}>{k} {v}</Caption>
              </div>
            ))}
          </div>
        </>
      )}
      {section === 'corners' && (
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(s.parts).map(([k, p]) => (
            <div key={k} className="flex flex-col gap-1.5">
              <span style={{ background: r.panel, border: `1px solid ${r.line}`, borderRadius: p.radius }} className="block h-12" />
              <Caption s={s}>{k} {p.radius}</Caption>
            </div>
          ))}
        </div>
      )}
      {section === 'sizes' && (
        <div className="flex flex-col gap-3">
          {Object.entries(s.ladder).map(([k, l]) => (
            <div key={k} className="flex items-center gap-3">
              <span style={{ height: l.height, background: r['tool-field'], borderRadius: s.parts[`button-${k}`]?.radius ?? s.parts['button-md'].radius }} className="block w-24 shrink-0" />
              <Caption s={s}>{k} {l.height}, {l.text}</Caption>
            </div>
          ))}
        </div>
      )}
      {section === 'text' && (
        <div className="flex flex-col gap-3">
          {Object.entries(s.uiType).map(([k, f]) => (
            <div key={k} className="flex items-baseline justify-between gap-3">
              <span style={face(f)}>{k}</span>
              <Caption s={s}>{f.family} {f.size}/{f.lh} {f.weight}</Caption>
            </div>
          ))}
        </div>
      )}
      {section === 'rich' && (
        <div className="flex flex-col gap-3">
          {Object.entries(s.richText[set]).map(([t, f]) => (
            <div key={t} className="flex flex-col gap-0.5">
              <span style={face(f)}>{t === 'code' ? 'const ink = role' : t === 'p' ? 'Body text reads in this face.' : t === 'blockquote' ? 'A quoted line.' : `Heading ${t.slice(1)}`}</span>
              <Caption s={s}>{t}: {f.family} {f.size}/{f.lh} {f.weight}</Caption>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const SECTIONS = [
  ['colour', 'Colour in use', 'An app frame painted in each Style, every region named by the role it reads.'],
  ['corners', 'Corners', 'The radius each part draws.'],
  ['sizes', 'Control sizes', 'One height per size, and the text a control of that size sets.'],
  ['text', 'Text styles', 'The UI type roles: face, size, line height and weight.'],
  ['rich', 'Rich text', 'The markdown sets: what an article, a doc or a reader page sets its elements in.'],
]
const SETS = Object.keys(STYLES.default.light.richText)

export default function FoundationsStyles() {
  usePageMeta({ tags: [], related: RELATED })
  const mode = useSiteMode()
  const [set, setSet] = useState('docs')
  return (
    <>
      <DocHeader eyebrow="KOL · Foundations" title="Styles"
        lede="Default and Kolbox side by side. Settings (⌘ + ,) puts the site in one of them; this page draws both, from the values the theme computes." />
      {SECTIONS.map(([id, title, lede]) => (
        <DocSection key={id} id={id} title={title} lede={lede}>
          {id === 'rich' && (
            <div className="mb-4"><TabsRow variant="chip" tabs={SETS.map((x) => ({ id: x, label: x }))} value={set} onChange={setSet} ariaLabel="Markdown set" /></div>
          )}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Column style="default" mode={mode} section={id} set={set} />
            <Column style="kolbox" mode={mode} section={id} set={set} />
          </div>
        </DocSection>
      ))}
    </>
  )
}
