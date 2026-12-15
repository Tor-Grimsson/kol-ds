import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Button } from '@kolkrabbi/kol-component'
import PreviewCard, { ToolbarDivider } from './PreviewCard.jsx'

/**
 * BlockViewer — the /blocks stage BODY. Device breakpoints, a resizable frame,
 * and a preview iframe pointed at the bare /blocks/preview/:slug route, so the
 * block's OWN responsive breakpoints fire at the frame width.
 *
 * It used to be a second card: its own frame, seam, radius, tab bar and code
 * renderer, all diverging from PreviewCard's. The chrome now comes from
 * PreviewCard and this file keeps only what is genuinely different — the
 * iframe, the device presets and the drag handle. Everything the two cards
 * disagreed about is settled in one place instead of two.
 *
 * Sizing follows shadcn: desktop = the preview fills the card flush, no dot
 * background. Tablet/mobile = the frame anchors LEFT, the dot-grid off-canvas
 * area shows on the right, and a drag handle on the frame's right edge resizes
 * it freely (pointer events; iframe pointer-events are cut while dragging so it
 * can't swallow the drag).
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
  const btn = { variant: 'nav', size: 'sm', iconOnly: icon, iconSize: 15, pressed: Boolean(active), 'aria-label': label, title: label }
  if (href) return <Button {...btn} href={href} target="_blank" rel="noreferrer" />
  return <Button {...btn} onClick={onClick} aria-pressed={active} />
}

export default function BlockViewer({ entry, previewBase = '/modules/preview', srcDir = 'blocks' }) {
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

  const previewPath = `${previewBase}/${entry.key}`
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

  const actions = (tab) => (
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
        tone="primary"
        size="sm"
        iconLeft={copied ? 'check' : 'terminal'}
        onClick={copySource}
        title="Copy the block source"
      >
        {copied ? 'copied' : `${srcDir}/${entry.key}.jsx`}
      </Button>
    </>
  )

  const renderBody = () => (
    <div
      ref={bodyRef}
      className="flex items-stretch overflow-hidden"
      style={isDesktop ? undefined : DOT_GRID}
    >
      <div
        className={`overflow-hidden bg-surface-primary ${isDesktop ? '' : 'rounded-r-[var(--kol-radius-sm)] border-r border-oq-08'} ${dragging ? '' : 'transition-[width] duration-200 ease-out'}`}
        style={{
          ...(bodyW
            ? { width: Math.round(frameW * scale), height: Math.round(FRAME_H * scale) }
            : { width: '100%', height: FRAME_H }),
        }}
      >
        <iframe
          key={reloadKey}
          src={previewPath}
          title={entry.title}
          loading="lazy"
          className={`block border-0 ${dragging ? 'pointer-events-none' : ''}`}
          style={{
            width: frameW,
            height: FRAME_H,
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
      cap="shell"
      description={entry.description}
      actions={actions}
      renderBody={renderBody}
    />
  )
}
