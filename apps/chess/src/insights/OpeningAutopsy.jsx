import { useEffect, useMemo, useState } from 'react'
import { Chess } from '../lib/rules.js'
import { Button, LabeledControlSection, SectionText, Badge } from '@kolkrabbi/kol-component'
import { ChessAutopsyRow } from '@kolkrabbi/kol-chess'
import { autopsy } from './autopsy.js'

const getJson = (name) => fetch(`${import.meta.env.BASE_URL}chess/books/${name}.json`).then((r) => { if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`); return r.json() })

const RAIL_ROWS = 5

const RailLine = ({ l, open }) => {
  const [more, setMore] = useState(false)
  const nodes = more ? l.nodes : l.nodes.slice(0, RAIL_ROWS)
  return (
    <LabeledControlSection variant="editor" label={`${l.label}, as ${l.side}`} collapsible defaultOpen={open} key={String(open)}>
      <div className="flex flex-col gap-3">
        <Badges l={l} />
        <div>
          {nodes.map((n) => (
            <ChessAutopsyRow key={`${n.ply}-${n.san}`} moveNumber={n.moveNumber} san={n.san} mine={n.mine} betterSibling={n.betterSibling} games={n.games} scorePct={n.scorePct} drop={n.drop} />
          ))}
        </div>
        {l.nodes.length > RAIL_ROWS && (
          <Button variant="ghost" size="xs" onClick={() => setMore((v) => !v)}>{more ? 'Less' : 'More'}</Button>
        )}
      </div>
    </LabeledControlSection>
  )
}

const Badges = ({ l }) => l.worst && (
  <div className="flex flex-wrap gap-2">
    <Badge variant="warning" size="sm">
      Sharpest fall: {l.worst.moveNumber}.{l.worst.mine ? '' : '..'}
      {l.worst.san}, {l.worst.drop.toFixed(1)} pts
    </Badge>
    {l.missed.length > 0 && (
      <Badge variant="info" size="sm">
        {l.missed.length} point{l.missed.length === 1 ? '' : 's'} with a better move I
        already play
      </Badge>
    )}
  </div>
)

const inLine = (prefix, sans) => sans.length >= prefix.length && prefix.every((m, i) => sans[i] === m)

const OpeningAutopsy = ({ rail = false, sans = [] }) => {
  const [books, setBooks] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(() => {
    let alive = true
    Promise.all([getJson('style-book'), getJson('reply-book')])
      .then(([book, reply]) => alive && setBooks({ book, reply }))
      .catch(() => alive && setErr('Books not built — run scripts/build-style-book.mjs'))
    return () => {
      alive = false
    }
  }, [])

  const lines = useMemo(
    () => (books ? autopsy(Chess, books.book, books.reply) : null),
    [books]
  )

  if (err) return <p className="kol-mono-12 text-fg-64">{err}</p>
  if (!lines) return <p className="kol-mono-12 text-fg-64">Walking the lines…</p>

  if (rail) return lines.map((l) => <RailLine key={l.key} l={l} open={inLine(l.prefix, sans)} />)

  return (
    <div className={`flex flex-col ${rail ? 'gap-6' : 'gap-10'}`}>
      {lines.map((l) => (
        <section key={l.key} className="flex flex-col gap-3">
          {rail ? (
            <div className="flex flex-col gap-1">
              <p className="kol-ui-row text-surface-on-primary">{l.label}</p>
              <p className="kol-ui-help line-clamp-2 text-fg-64">{`As ${l.side}. The most-played road, ${l.prefix.join(' ')} onward. Score is my result in the games that reached each position; the arrow is how far it fell from the move before it.`}</p>
            </div>
          ) : (
            <SectionText
              label={`AS ${l.side.toUpperCase()}`}
              headline={l.label}
              headlineAs="h3"
              headlineSize="heading-05"
              body={`The most-played road, ${l.prefix.join(' ')} onward. Score is my result in the games that reached each position; the arrow is how far it fell from the move before it.`}
              bodyClass="kol-mono-12 text-fg-64"
              gap="gap-2"
            />
          )}
          {l.worst && (
            <div className="flex flex-wrap gap-2">
              <Badge variant="warning" size="sm">
                Sharpest fall: {l.worst.moveNumber}.{l.worst.mine ? '' : '..'}
                {l.worst.san}, {l.worst.drop.toFixed(1)} pts
              </Badge>
              {l.missed.length > 0 && (
                <Badge variant="info" size="sm">
                  {l.missed.length} point{l.missed.length === 1 ? '' : 's'} with a better move I
                  already play
                </Badge>
              )}
            </div>
          )}
          <div className="border-t border-oq-08 pt-2">
            {l.nodes.map((n) => (
              <ChessAutopsyRow key={`${n.ply}-${n.san}`} moveNumber={n.moveNumber} san={n.san} mine={n.mine} betterSibling={n.betterSibling} games={n.games} scorePct={n.scorePct} drop={n.drop} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default OpeningAutopsy
