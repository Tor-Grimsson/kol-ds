import { createContext, useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, IconLoader, Tooltip } from '@kolkrabbi/kol-component'
import RailSection from './RailSection.jsx'
import RailRow from './RailRow.jsx'

const getSectionRootPath = (route, basePath) => {
  if (route.path !== undefined && route.path !== null) {
    const p = route.path
    if (!p) return basePath
    return p.startsWith('/') ? p : `${basePath}/${p}`
  }
  if (route.children?.length > 0) {
    const cp = route.children[0].path
    if (!cp) return basePath
    return cp.startsWith('/') ? cp : `${basePath}/${cp}`
  }
  return basePath
}

const getChildPath = (child, basePath) => {
  const p = child.path
  if (p === undefined || p === null || p === '') return basePath
  return p.startsWith('/') ? p : `${basePath}/${p}`
}

export const RAIL_FOLD_EVENT = 'kol-rail-fold'

export const ShellRailModeContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellRailModeContext')] ??= createContext('open'))

export const ShellRailFilterContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellRailFilterContext')] ??= createContext(''))
export const pruneRoutes = (list, term) => list.flatMap((r) => {
  if (r.label?.toLowerCase().includes(term)) return [r]
  const kids = r.children?.length ? pruneRoutes(r.children, term) : []
  return kids.length ? [{ ...r, children: kids }] : []
})

const ShellRail = ({ routes: allRoutes = [], basePath = '/', onNavigate, label = 'Navigation', labelTo, collapsed, onToggle, defaultCollapsed = false, iconComponent: Glyph = IconLoader }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const mode = useContext(ShellRailModeContext)
  const term = useContext(ShellRailFilterContext).trim().toLowerCase()
  const routes = term ? pruneRoutes(allRoutes, term) : allRoutes
  const normalizedPath = location.pathname.replace(/\/$/, '')

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed)
  const isControlled = collapsed !== undefined
  const navCollapsed = isControlled ? collapsed : internalCollapsed
  const handleToggle = isControlled ? onToggle : () => setInternalCollapsed(prev => !prev)

  const isHere = (route) => {
    if (!route.path) return false
    const cp = getChildPath(route, basePath).replace(/\/$/, '')
    return normalizedPath === cp || normalizedPath.startsWith(cp + '/')
  }
  const groupsOf = (list) => list.flatMap((r) => (r.children?.length ? [r, ...groupsOf(r.children)] : []))
  const chainTo = (list, trail = []) => {
    for (const r of list) {
      if (!r.children?.length) continue
      const deeper = chainTo(r.children, [...trail, r])
      if (deeper) return deeper
      if (r.path && getChildPath(r, basePath).replace(/\/$/, '') === normalizedPath) return { open: trail, keep: r.id }
      if (r.children.some(isHere)) return { open: [...trail, r] }
    }
    return null
  }
  const followed = (prev = {}) => {
    const at = chainTo(routes)
    if (!at) return null
    const open = new Set(at.open.map((g) => g.id))
    return Object.fromEntries(groupsOf(routes).map((g) => [g.id, g.id === at.keep ? (prev[g.id] ?? true) : !open.has(g.id)]))
  }
  const [collapsedSections, setCollapsedSections] = useState(() => followed() ?? {})
  useEffect(() => {
    setCollapsedSections((prev) => followed(prev) ?? prev)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedPath, routes, basePath])
  const isFolded = (route) => (mode === 'full' || term ? false : collapsedSections[route.id] ?? true)

  useEffect(() => {
    const onFold = (e) => setCollapsedSections(Object.fromEntries(groupsOf(routes).map((r) => [r.id, !!e.detail?.collapsed])))
    window.addEventListener(RAIL_FOLD_EVENT, onFold)
    return () => window.removeEventListener(RAIL_FOLD_EVENT, onFold)
  }, [routes])

  const handleSectionClick = (route) => {
    setCollapsedSections((prev) => ({ ...prev, [route.id]: !(prev[route.id] ?? true) }))
  }

  const isPage = (r) => !r.children?.length || r.children.every((c) => c.section)
  if (term && !routes.length) return null
  const leavesOf = (list) => list.reduce((n, r) => n + (isPage(r) ? 1 : leavesOf(r.children)), 0)
  const leafCount = leavesOf(routes)

  const glyphOf = (route) => (route.icon ? <Glyph name={route.icon} size={18} className="shrink-0" /> : undefined)
  const renderGroup = (route) => (
    <RailSection
      level={2}
      label={route.label}
      count={route.children.length}
      to={route.path ?? getSectionRootPath(route, basePath)}
      collapsed={isFolded(route)}
      onToggle={() => handleSectionClick(route)}
      onNavigate={onNavigate}
      icon={IconLoader}
      glyph={glyphOf(route)}
    >
      <nav className="shell-nav-items pl-6">
        {route.children.map((child) => (child.children?.length ? (
          <div key={child.id}>{renderGroup(child)}</div>
        ) : (
          <RailRow key={child.id} to={getChildPath(child, basePath)} onNavigate={onNavigate}
            icon={glyphOf(child)}
            className={child.icon ? '' : 'pl-3!'}
            active={child.section ? `${location.pathname}${location.hash}` === child.path : undefined}>
            {child.label}
          </RailRow>
        )))}
      </nav>
    </RailSection>
  )
  if (mode === 'icons') {
    const holds = (r) => isHere(r) || (r.children ?? []).some(holds)
    return (
      <nav className="shell-rail-icons" aria-label={label ?? undefined}>
        {routes.map((route) => (
          <Tooltip key={route.id} label={route.label} placement="right">
            <Button variant="nav" size="md" iconOnly={route.icon ?? (route.children?.length ? 'folder' : 'file')}
              aria-label={route.label} aria-current={holds(route) ? 'page' : undefined}
              onClick={(e) => { navigate(getSectionRootPath(route, basePath)); onNavigate?.(e) }} />
          </Tooltip>
        ))}
      </nav>
    )
  }

  const body = (
    <div className="shell-rail-stack-inner">
      {routes.reduce((runs, route) => {
        const last = runs[runs.length - 1]
        if (!route.children?.length && last && !last.group) last.rows.push(route)
        else runs.push(route.children?.length ? { group: route } : { rows: [route] })
        return runs
      }, []).map((run) => (run.group ? (
        <div key={run.group.id} className="shell-nav-group">
          {renderGroup(run.group)}
        </div>
      ) : (
        <nav key={run.rows[0].id} className="shell-nav-items">
          {run.rows.map((route) => (
            <RailRow key={route.id} to={route.path ?? getSectionRootPath(route, basePath)} onNavigate={onNavigate} icon={glyphOf(route)}>
              {route.label}
            </RailRow>
          ))}
        </nav>
      )))}
    </div>
  )
  return (
    <div className="shell-rail-stack-inner">
      {label === null ? body : (
        <RailSection
          level={1}
          label={label}
          to={labelTo}
          count={leafCount}
          collapsed={mode === 'full' ? false : navCollapsed}
          onToggle={handleToggle}
          onNavigate={onNavigate}
          icon={IconLoader}
        >
          {body}
        </RailSection>
      )}
    </div>
  )
}

export default ShellRail
