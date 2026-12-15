import { useLocation, useNavigate } from 'react-router-dom'

export function useSubPath(base) {
  const { pathname } = useLocation()
  const go = useNavigate()
  const path = decodeURIComponent(pathname.slice(base.length)) || '/'
  const navigate = (p) => go(p === '/' ? base : `${base}${encodeURI(p)}`)
  return [path, navigate]
}
