import { useMemo } from 'react'
import { InsightsBody } from '../insights/InsightsPage.jsx'
import { diagnose } from '../insights/diagnose.js'
import { useGames } from '../lib/games.js'
import PageHeader from './PageHeader'

export default function InsightsPage() {
  const { games, error } = useGames()
  const result = useMemo(() => (games ? diagnose(games) : null), [games])
  return (
    <div className="kol-page">
      <PageHeader
        title="Insights"
        meta={result ? (
          <span className="kol-mono-14 text-fg-64">
            {result.counts.weakness} to fix · {result.counts.strength} working ·{' '}
            {games.length.toLocaleString()} games
          </span>
        ) : null}
      />
      {error && <p className="kol-mono-14 text-fg-64">{error}</p>}
      {result && <InsightsBody result={result} />}
    </div>
  )
}
