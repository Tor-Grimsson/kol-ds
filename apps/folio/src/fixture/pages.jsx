import FixtureDashboard from './dashboard.jsx'
import Docs from '../docs/Docs.jsx'

export const PAGES = [
  { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: FixtureDashboard },
  'resume',
  'brand',
  { id: 'docs', icon: 'book-open', label: 'Docs', path: '/docs', element: Docs, frame: false },
]
