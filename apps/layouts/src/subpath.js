import { useLocation, useNavigate } from 'react-router-dom'

/* A FOLDED APP'S OWN ROUTES UNDER ITS PREFIX (2026-12-05, the hubs and rails joined this app). Each ran on the hash
 * (`#/library`); here the same segments sit under the app's prefix (`/app/studio/library`), and the app still reads
 * `path` and calls `navigate(path)` with its own segments, as it did. */
export function useSubPath(base) {
  const { pathname } = useLocation()
  const go = useNavigate()
  const path = decodeURIComponent(pathname.slice(base.length)) || '/'
  const navigate = (p) => go(p === '/' ? base : `${base}${encodeURI(p)}`)
  return [path, navigate]
}
