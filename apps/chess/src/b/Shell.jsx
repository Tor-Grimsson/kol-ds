import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AppShell, useStyle } from '@kolkrabbi/kol-shell'
import useEmbed from '../useEmbed.js'

const NAV_ITEMS = [
  { icon: 'chess-pawn', path: '/', label: 'Overview' },
  { icon: 'grid', path: '/analysis', label: 'Board' },
  { icon: 'chess-rook', path: '/play', label: 'Play' },
  { icon: 'terminal', path: '/database', label: 'Database' },
  { icon: 'stat-chart-a', path: '/stats', label: 'Statistics' },
  { icon: 'highlighter-circle', path: '/insights', label: 'Insights' },
  { icon: 'info', path: '/bot', label: 'The bot' },
]

const BOTTOM_ITEMS = [{ icon: 'nav-settings', path: '/settings', label: 'Settings' }]

const LOGOMARK = { svgUrl: '/favicon/favicon-kol-ds.svg', title: 'kol-chess' }

export default function Shell() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const embedded = useEmbed()
  useStyle()

  if (embedded) return <Outlet />

  return (
    <AppShell
      items={NAV_ITEMS}
      bottomItems={BOTTOM_ITEMS}
      logomark={LOGOMARK}
      currentPath={pathname.replace(/^\/b/, '') || '/'}
      onNavigate={(path) => navigate(`/b${path === '/' ? '' : path}`)}
      settingsPath="/settings"
      settingsKey=","
      touch="drawer"
      navKeys
    >
      <Outlet />
    </AppShell>
  )
}
