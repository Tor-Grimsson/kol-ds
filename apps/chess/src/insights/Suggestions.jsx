import { useEffect, useState } from 'react'
import { SectionText } from '@kolkrabbi/kol-component'

const getJson = (name) => fetch(`${import.meta.env.BASE_URL}chess/books/${name}.json`).then((r) => { if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`); return r.json() })

const Suggestions = () => {
  const [data, setData] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(() => {
    let alive = true
    getJson('suggestions')
      .then((d) => alive && setData(d))
      .catch(() => alive && setErr('Not built — run scripts/build-suggestions.mjs'))
    return () => {
      alive = false
    }
  }, [])

  if (err) return <p className="kol-mono-12 text-fg-64">{err}</p>
  if (!data) return <p className="kol-mono-12 text-fg-64">Reading the book…</p>

  return (
    <div className="flex flex-col gap-4">
      <SectionText
        headline="Moves that worked that I never adopted"
        headlineAs="h3"
        headlineSize="heading-05"
        body={`From identical positions: a move I have played at least ${data.meta.minAlt} times that outscored my usual answer by ${data.meta.minEdge}+ points. Both numbers are my own results — there is no engine and no outside authority behind this list, which is exactly why it says "this went better for you" and never "this is the better move".`}
        bodyClass="kol-mono-12 text-fg-64"
        gap="gap-2"
      />
      <div className="flex flex-col overflow-x-auto">
        <div className="grid min-w-[34rem] grid-cols-[5rem_1fr_1fr_4rem] gap-2 border-b border-oq-08 pb-2">
          <span className="kol-helper-12 text-fg-48">MOVE</span>
          <span className="kol-helper-12 text-fg-48">WHEN I PLAYED IT</span>
          <span className="kol-helper-12 text-fg-48">INSTEAD OF MY USUAL</span>
          <span className="kol-helper-12 text-fg-48 text-right">EDGE</span>
        </div>
        {data.suggestions.map((s) => (
          <div
            key={`${s.epd}-${s.san}`}
            className="grid min-w-[34rem] grid-cols-[5rem_1fr_1fr_4rem] items-baseline gap-2 border-b border-oq-08 py-2"
          >
            <span className="kol-mono-12">
              <strong>{s.san}</strong>
            </span>
            <span className="kol-mono-12 text-fg-64">
              {s.scorePct}% over {s.games} games
              {s.name && <span className="text-fg-48">, {s.name}</span>}
            </span>
            <span className="kol-mono-12 text-fg-64">
              {s.instead} — {s.insteadPct}% over {s.insteadGames.toLocaleString()}
            </span>
            <span className="kol-mono-12 text-right">+{s.edge}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Suggestions
