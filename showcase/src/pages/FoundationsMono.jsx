import { useState } from 'react'
import { CodeCell, TabsRow } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection, usePageMeta } from '@kolkrabbi/kol-workshop'
import { relatedDocs } from '../nav/vault.js'

const FACES = [
  { value: 'tg', label: 'TG Rot Mono', family: "'TG Rot Mono', monospace" },
  { value: 'jb', label: 'JetBrains Mono', family: "'JetBrains Mono', monospace" },
]
const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800]
const SIZES = ['kol-mono-10', 'kol-mono-12', 'kol-mono-14', 'kol-mono-16', 'kol-mono-20']
const LINE = 'The quick brown fox jumps over the lazy dog 0123456789'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 {}[]()<>=+-*/%&|!?.,:;\'"`~@#$^_\\'
const SQL = "SELECT white, black, result, eco\nFROM games\nWHERE white_elo >= 2400\n  AND opening LIKE 'Sicilian%'\nORDER BY played DESC\nLIMIT 50;"

const RELATED = relatedDocs(['01-foundations/03-typography.md'])

export default function FoundationsMono() {
  usePageMeta({ tags: [], related: RELATED })
  const [face, setFace] = useState('tg')
  const [sql, setSql] = useState(SQL)
  const family = FACES.find((f) => f.value === face).family

  return (
    <>
      <DocHeader
        eyebrow="KOL, Foundations"
        title="TG Rot Mono"
        lede="The mono in waiting: TG Rot Mono beside JetBrains Mono, the mono today. The settings window's Mono row swaps it in across an app."
      />

      <DocSection id="face" title="Face">
        <TabsRow variant="track" choice tabs={FACES} value={face} onChange={setFace} ariaLabel="Face" />
      </DocSection>

      <DocSection id="weights" title="Weights">
        <div className="flex flex-col gap-3">
          {WEIGHTS.map((w) => (
            <div key={w} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-10">{w}</span>
              <span className="kol-mono-20" style={{ fontFamily: family, fontWeight: w }}>{LINE}</span>
            </div>
          ))}
          {WEIGHTS.filter((w) => w % 200 === 0).map((w) => (
            <div key={`i${w}`} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-10">{w} i</span>
              <span className="kol-mono-20 italic" style={{ fontFamily: family, fontWeight: w }}>{LINE}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="sizes" title="UI sizes">
        <div className="flex flex-col gap-3">
          {SIZES.map((c) => (
            <div key={c} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-24">{c}</span>
              <span className={c} style={{ fontFamily: family }}>{LINE}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="glyphs" title="Glyphs">
        <p className="kol-mono-20 break-all" style={{ fontFamily: family }}>{GLYPHS}</p>
      </DocSection>

      <DocSection id="code" title="Code">
        <div style={{ '--kol-font-family-mono': family }}>
          <CodeCell value={sql} onChange={setSql} />
        </div>
      </DocSection>

      <DocSection id="side-by-side" title="Side by side">
        <div className="grid grid-cols-2 gap-8">
          {FACES.map((f) => (
            <div key={f.value} className="flex flex-col gap-2">
              <span className="kol-helper-12 text-meta">{f.label}</span>
              <span className="kol-mono-14" style={{ fontFamily: f.family }}>{LINE}</span>
              <pre className="kol-mono-12 whitespace-pre" style={{ fontFamily: f.family }}>{SQL}</pre>
            </div>
          ))}
        </div>
      </DocSection>
    </>
  )
}
