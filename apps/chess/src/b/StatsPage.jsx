import { useMemo } from 'react'
import { StatsDashboard, monthLabel } from '../stats/StatsPage.jsx'
import { computeStats } from '../stats/aggregate'
import { useGames } from '../lib/games.js'
import PageHeader from './PageHeader'

export default function StatsPage() {
  const { games, error } = useGames()
  const stats = useMemo(() => (games ? computeStats(games) : null), [games])
  return (
    <div className="kol-page">
      <PageHeader
        title="Statistics"
        meta={stats && (
          <span className="kol-mono-12 text-fg-secondary">
            {monthLabel(stats.span.from)} — {monthLabel(stats.span.to)} · {stats.totals.rated.toLocaleString()} rated
          </span>
        )}
      />
      {error && <p className="kol-mono-14 text-fg-secondary">{error}</p>}
      {stats && <StatsDashboard stats={stats} />}
    </div>
  )
}
