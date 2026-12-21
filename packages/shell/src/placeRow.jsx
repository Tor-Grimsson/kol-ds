import { Link, useLocation } from 'react-router-dom'
import { NavRow } from '@kolkrabbi/kol-component'

const clean = (p) => p.replace(/\/$/, '') || '/'

/** A NavRow in a router's rail: `to` lights the row on its own page, and a `to` with a # is a section, lit by `active`. */
export default function PlaceRow({ to, href, active = false, sub = false, className = '', ...rest }) {
  const { pathname } = useLocation()
  const here = active || (!!to && !to.includes('#') && clean(pathname) === clean(to.split('?')[0]))
  const away = !to && /^https?:\/\//.test(href ?? '') ? { target: '_blank', rel: 'noreferrer' } : null
  return <NavRow href={to ?? href} linkComponent={to ? Link : undefined} selected={here} className={`shell-rail-row ${sub ? 'pl-6!' : ''} ${className}`.trim()} {...away} {...rest} />
}
