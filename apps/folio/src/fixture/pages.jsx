import FixtureDashboard from './dashboard.jsx'
import Docs from '../docs/Docs.jsx'
import { fixtureClient } from '../../../media-fixture/src/client.js'

export const MEDIA = { client: fixtureClient, folderTree: fixtureClient.folderTree() }

export const PAGES = [
  { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: FixtureDashboard },
  'media',
  'resume',
  'brand',
  { id: 'docs', icon: 'book-open', label: 'Docs', path: '/docs', element: Docs, frame: false },
]
