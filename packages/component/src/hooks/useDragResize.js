import { useEffect, useMemo, useRef, useState } from 'react'
import useGrabEdge from './useGrabEdge.js'

const CLICK_SLOP_PX = 3

const root = () => document.documentElement

export function buildNames(token) {
  const base = token.replace(/^kol-/, '')
  return {
    stateKey: token,
    widthKey: `${token}-w`,
    collapsedAttr: `data-${base}`,
    draggingAttr: `data-${base}-dragging`,
    wVar: `--${token}-w`,
    collapsedVar: `--${token}-w-collapsed`,
    snapVar: `--${token}-snap`,
    stepVar: `--${token}-step`,
    snapDefaultVar: `--${token}-snap-default`,
  }
}

function readVarPx(name) {
  const raw = getComputedStyle(root()).getPropertyValue(name).trim()
  const n = parseFloat(raw)
  if (!raw || Number.isNaN(n)) return null
  return raw.endsWith('rem') ? n * parseFloat(getComputedStyle(root()).fontSize) : n
}

const stampCollapsed = (n, on) => {
  if (on) root().setAttribute(n.collapsedAttr, 'collapsed')
  else root().removeAttribute(n.collapsedAttr)
}
const writeWidth = (n, px) => {
  if (px == null) root().style.removeProperty(n.wVar)
  else root().style.setProperty(n.wVar, `${px}px`)
}
const readBack = (n) => {
  const inline = parseFloat(root().style.getPropertyValue(n.wVar))
  return {
    collapsed: root().getAttribute(n.collapsedAttr) === 'collapsed',
    widthPx: Number.isNaN(inline) ? null : inline,
  }
}

export default function useDragResize(ref, options = {}) {
  const { token = 'kol-sidenav', side = 'left', defaultCollapsed = false, persistWidth = false, variant = 'pill' } = options
  const line = variant === 'line'
  const lineRef = useRef(line)
  lineRef.current = line
  const vertical = side === 'top' || side === 'bottom'
  const dir = side === 'right' || side === 'bottom' ? -1 : 1
  const names = useMemo(() => {
    const n = buildNames(token)
    return vertical ? { ...n, widthKey: `${token}-h`, wVar: `--${token}-h`, collapsedVar: `--${token}-h-collapsed` } : n
  }, [token, vertical])

  const grabRef = useRef(null)
  useGrabEdge(grabRef, { axis: vertical ? 'x' : 'y' })
  const drag = useRef(null)
  const defaultPx = useRef(null)
  const collapsedPx = useRef(null)
  const [collapsed, setCollapsed] = useState(false)
  const [widthPx, setWidthPx] = useState(null)

  const syncAndPersist = () => {
    const { collapsed: c, widthPx: w } = readBack(names)
    setCollapsed(c)
    setWidthPx(w)
    try {
      localStorage.setItem(names.stateKey, c ? 'collapsed' : 'expanded')
      if (!persistWidth || w == null) localStorage.removeItem(names.widthKey)
      else localStorage.setItem(names.widthKey, String(Math.round(w)))
    } catch {   }
  }

  const toggleCollapsed = () => {
    const { collapsed: c } = readBack(names)
    stampCollapsed(names, !c)
    if (c) writeWidth(names, null)
    syncAndPersist()
  }

  useEffect(() => {
    defaultPx.current = readVarPx(names.wVar)
    collapsedPx.current = readVarPx(names.collapsedVar)
    let w = null
    let stored = null
    try {
      if (persistWidth) w = parseFloat(localStorage.getItem(names.widthKey)) || null
      else localStorage.removeItem(names.widthKey)
      stored = localStorage.getItem(names.stateKey)
    } catch {   }
    const c = stored ? stored === 'collapsed' : !!defaultCollapsed
    if (w) { writeWidth(names, w); setWidthPx(w) }
    if (c) { stampCollapsed(names, true); setCollapsed(true) }
  }, [names, defaultCollapsed, persistWidth])

  useEffect(() => {
    const onMove = (e) => {
      if (!drag.current) return
      const d = drag.current
      const dx = (vertical ? e.clientY : e.clientX) - d.startX
      if (!d.moved) {
        if (Math.abs(dx) < CLICK_SLOP_PX) return
        d.moved = true
      }
      const next = d.startW + dx * dir
      if (next < d.snapPx) {
        stampCollapsed(names, true)
      } else {
        stampCollapsed(names, false)
        writeWidth(names, Math.min(next, d.maxPx))
      }
    }
    const onUp = () => {
      if (!drag.current) return
      const { moved } = drag.current
      drag.current = null
      root().removeAttribute(names.draggingAttr)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      if (!moved) { if (!lineRef.current) toggleCollapsed(); return }
      const { collapsed: c, widthPx: w } = readBack(names)
      const band = readVarPx(names.snapDefaultVar) ?? readVarPx(names.stepVar) ?? 16
      if (!c && w != null && defaultPx.current != null && Math.abs(w - defaultPx.current) <= band) {
        writeWidth(names, null)
      }
      syncAndPersist()
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [names, dir, vertical])

  const onPointerDown = (e) => {
    const snapPx = readVarPx(names.snapVar)
    if (defaultPx.current == null || snapPx == null) return
    e.preventDefault()
    drag.current = {
      startX: vertical ? e.clientY : e.clientX,
      startW: (vertical ? ref.current?.getBoundingClientRect().height : ref.current?.getBoundingClientRect().width) ?? defaultPx.current,
      snapPx,
      maxPx: defaultPx.current * 3,
      moved: false,
    }
    root().setAttribute(names.draggingAttr, '')
    document.body.style.cursor = vertical ? 'row-resize' : 'col-resize'
    document.body.style.userSelect = 'none'
  }

  const resetToDefault = () => {
    stampCollapsed(names, false)
    writeWidth(names, null)
    syncAndPersist()
  }

  const onKeyDown = (e) => {
    const snapPx = readVarPx(names.snapVar)
    const stepPx = readVarPx(names.stepVar)
    if (defaultPx.current == null || snapPx == null || stepPx == null) return
    const { collapsed: c, widthPx: w } = readBack(names)
    const current = w ?? defaultPx.current
    const growKey = vertical ? (dir === 1 ? 'ArrowDown' : 'ArrowUp') : (dir === 1 ? 'ArrowRight' : 'ArrowLeft')
    const shrinkKey = vertical ? (dir === 1 ? 'ArrowUp' : 'ArrowDown') : (dir === 1 ? 'ArrowLeft' : 'ArrowRight')
    if (e.key === growKey) {
      e.preventDefault()
      if (c) stampCollapsed(names, false)
      else writeWidth(names, Math.min(current + stepPx, defaultPx.current * 3))
      syncAndPersist()
    } else if (e.key === shrinkKey) {
      e.preventDefault()
      if (c) return
      const next = current - stepPx
      if (next < snapPx) stampCollapsed(names, true)
      else writeWidth(names, next)
      syncAndPersist()
    } else if (e.key === 'Home') {
      e.preventDefault()
      resetToDefault()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleCollapsed()
    }
  }

  return {
    collapsed,
    toggleCollapsed,
    grabProps: {
      ref: grabRef,
      className: line ? 'kol-rail-grab kol-rail-grab--line' : 'kol-rail-grab',
      ...(line ? { onDoubleClick: toggleCollapsed } : {}),
      role: 'separator',
      'aria-orientation': vertical ? 'horizontal' : 'vertical',
      'aria-label': 'Resize navigation',
      'aria-valuenow': Math.round(collapsed ? collapsedPx.current : (widthPx ?? defaultPx.current)) || undefined,
      'aria-valuemin': collapsedPx.current == null ? undefined : Math.round(collapsedPx.current),
      'aria-valuemax': defaultPx.current == null ? undefined : Math.round(defaultPx.current * 3),
      tabIndex: 0,
      onPointerDown,
      onKeyDown,
    },
  }
}
