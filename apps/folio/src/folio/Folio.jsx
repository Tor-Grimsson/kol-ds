/* apps/folio's root: takes the client, then loads the routes (their modules read the library as they load) */
import { lazy, Suspense } from 'react'
import { installPointerFocus } from '@kolkrabbi/kol-framework/src/theme.js'
import { setClient } from './client'

/* a ring on Tab only: a pointer press draws none (kol-framework, his ruling 2026-12-05) */
installPointerFocus()

const Routes = lazy(() => import('./FolioRoutes'))

export default function Folio({ client }) {
  setClient(client)
  return <Suspense fallback={null}><Routes /></Suspense>
}
