import { useState } from 'react'
import { CodeCell } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import { relatedDocs } from '../nav/vault.js'

const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800]
const SIZES = ['kol-mono-10', 'kol-mono-12', 'kol-mono-14', 'kol-mono-16', 'kol-mono-20']
const LINE = 'The quick brown fox jumps over the lazy dog 0123456789'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 {}[]()<>=+-*/%&|!?.,:;\'"`~@#$^_\\'
const SQL = "SELECT white, black, result, eco\nFROM games\nWHERE white_elo >= 2400\n  AND opening LIKE 'Sicilian%'\nORDER BY played DESC\nLIMIT 50;"

const RELATED = relatedDocs(['01-foundations/03-typography.md'])

export default function FoundationsMono() {
  usePageMeta({ tags: [], related: RELATED })
  const [sql, setSql] = useState(SQL)

  return (
    <>
      <DocHeader
        eyebrow="KOL, Foundations"
        title="TG Rot Mono"
        lede="The mono: every kol-mono and kol-helper step, and every code cell."
      />

      <DocSection id="weights" title="Weights">
        <div className="flex flex-col gap-3">
          {WEIGHTS.map((w) => (
            <div key={w} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-10">{w}</span>
              <span className="kol-mono-20" style={{ fontWeight: w }}>{LINE}</span>
            </div>
          ))}
          {WEIGHTS.filter((w) => w % 200 === 0).map((w) => (
            <div key={`i${w}`} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-10">{w} i</span>
              <span className="kol-mono-20 italic" style={{ fontWeight: w }}>{LINE}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="sizes" title="UI sizes">
        <div className="flex flex-col gap-3">
          {SIZES.map((c) => (
            <div key={c} className="flex items-baseline gap-6">
              <span className="kol-helper-12 text-meta w-24">{c}</span>
              <span className={c}>{LINE}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="glyphs" title="Glyphs">
        <p className="kol-mono-20 break-all">{GLYPHS}</p>
      </DocSection>

      <DocSection id="code" title="Code">
        <CodeCell value={sql} onChange={setSql} />
      </DocSection>

    </>
  )
}
