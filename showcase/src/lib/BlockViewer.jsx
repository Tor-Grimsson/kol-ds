import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Button } from '@kolkrabbi/kol-component'
import PreviewCard, { ToolbarDivider } from './PreviewCard.jsx'

/**
 * BlockViewer — the stage for a layout-sized preview: device breakpoints, a resizable frame, and an
 * iframe on the preview's bare route, so the part's own viewport breakpoints fire at the frame width.
 * Modules and sets pass their entry and route; a component preview that exports `frame` comes here
 * through PreviewSwitch, with its `frame` as the frame's height and the picked axes in the address.
 */

const DEVICES = [
  { key: 'desktop', icon: 'desktop', width: '100%', label: 'Desktop' },
  { key: 'tablet', icon: 'tablet', width: 768, label: 'Tablet' },
  { key: 'mobile', icon: 'mobile', width: 390, label: 'Mobile' },
]

const MIN_W = 340
const FRAME_H = 800
const DESKTOP_W = 1280
const LG = 1024

const DOT_GRID = {
  backgroundImage: 'radial-gradient(var(--kol-fg-16) 1px, transparent 1px)',
  backgroundSize: '16px 16px',
}

function IconBtn({ icon, label, active, onClick, href }) {
  const btn = { variant: 'ghost', size: 'xs', iconOnly: icon, iconSize: 15, pressed: Boolean(active), 'aria-label': label, title: label }
  if (href) return <Button {...btn} href={href} target="_blank" rel="noreferrer" />
  return <Button {...btn} onClick={onClick} aria-pressed={active} />
}

const frameQuery = (entry, knobs) => {
  if (!entry.frame || !knobs) return ''
  const { variant, tone, size, align, state, look, all, ground } = knobs
  const q = new URLSearchParams()
  for (const [key, value] of Object.entries({ variant, tone, size, align, state, ...look })) if (value != null) q.set(key, value)
  if (all) q.set('all', '1')
  if (ground) q.set('ground', ground)
  const s = q.toString()
  return s ? `?${s}` : ''
}

export default function BlockViewer({ entry, previewBase = '/modules/preview', srcDir = 'blocks', cap = 'shell' }) {
  const [device, setDevice] = useState('desktop')
  const [width, setWidth] = useState('100%')
  const [reloadKey, setReloadKey] = useState(0)
  const [copied, setCopied] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [bodyW, setBodyW] = useState(0)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (!bodyRef.current) return
    const ro = new ResizeObserver(([e]) => setBodyW(e.contentRect.width))
    ro.observe(bodyRef.current)
    return () => ro.disconnect()
  }, [])

  const key = entry.key ?? entry.name
  const frameH = typeof entry.frame === 'number' ? entry.frame : FRAME_H
  const isDesktop = width === '100%'

  const handleW = isDesktop ? 0 : 16
  const availW = Math.max(bodyW - handleW, 0)
  const frameW = isDesktop
    ? (bodyW >= LG ? bodyW : DESKTOP_W)
    : width
  const scale = availW > 0 && frameW > availW ? availW / frameW : 1

  const pickDevice = (d) => {
    setDevice(d.key)
    setWidth(d.width)
  }

  const startDrag = (e) => {
    e.preventDefault()
    setDragging(true)
    setDevice('custom')
    const rect = bodyRef.current.getBoundingClientRect()
    const onMove = (ev) => {
      const max = rect.width - 16
      setWidth(Math.round(Math.min(Math.max(ev.clientX - rect.left, MIN_W), max)))
    }
    const onUp = () => {
      setDragging(false)
      window.removeEventListener('pointermove', onMove)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp, { once: true })
  }

  const copySource = async () => {
    try {
      await navigator.clipboard.writeText(entry.source || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {   }
  }

  const actions = (tab, knobs) => {
    const previewPath = `${previewBase}/${key}${frameQuery(entry, knobs)}`
    return (
    <>
      {tab === 'preview' && (
        <>
          <div className="hidden items-center gap-1 sm:flex">
            {DEVICES.map((d) => (
              <IconBtn key={d.key} icon={d.icon} label={d.label} active={device === d.key} onClick={() => pickDevice(d)} />
            ))}
          </div>
          <ToolbarDivider />
          <IconBtn icon="maximize" label="Open standalone view" href={previewPath} />
          <IconBtn icon="refresh" label="Refresh preview" onClick={() => setReloadKey((k) => k + 1)} />
          <ToolbarDivider />
        </>
      )}
      <Button
        variant="primary"
        size="xs"
        iconLeft={copied ? 'check' : 'terminal'}
        onClick={copySource}
        title="Copy the block source"
      >
        {copied ? 'copied' : `${srcDir}/${key}.jsx`}
      </Button>
    </>
    )
  }

  const renderBody = (knobs) => (
    <div
      ref={bodyRef}
      className="flex items-stretch overflow-hidden"
      style={isDesktop ? undefined : DOT_GRID}
    >
      <div
        className={`overflow-hidden bg-surface-primary ${isDesktop ? '' : 'rounded-r-[var(--kol-radius-sm)] border-r border-oq-08'} ${dragging ? '' : 'transition-[width] duration-200 ease-out'}`}
        style={{
          ...(bodyW
            ? { width: Math.round(frameW * scale), height: Math.round(frameH * scale) }
            : { width: '100%', height: frameH }),
        }}
      >
        <iframe
          key={reloadKey}
          src={`${previewBase}/${key}${frameQuery(entry, knobs)}`}
          title={entry.title ?? entry.name}
          loading="lazy"
          className={`block border-0 ${dragging ? 'pointer-events-none' : ''}`}
          style={{
            width: frameW,
            height: frameH,
            transform: scale === 1 ? undefined : `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      </div>
      {!isDesktop && (
        <div
          className="flex w-4 shrink-0 cursor-ew-resize items-center justify-center"
          onPointerDown={startDrag}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize preview"
        >
          <div className="h-10 w-1.5 rounded-full bg-fg-16" />
        </div>
      )}
    </div>
  )

  return (
    <PreviewCard
      entry={entry}
      cap={cap}
      description={entry.description}
      actions={actions}
      renderBody={renderBody}
    />
  )
}
