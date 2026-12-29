import { lazy } from 'react'
import { registerMarkdownPreview } from '@kolkrabbi/kol-component'

registerMarkdownPreview(lazy(() => import('./MarkdownPreview.jsx')))
