import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import Rail from './Rail.jsx'
import ModalRollScopes from './ModalRollScopes.jsx'
import { CategoryScreen, EffectScreen, ScreenRow } from './RandomiserScreens.jsx'

/**
 * RailRandomiser — the randomiser's control panel (from kol-fxr's `randomiser/RailRandomiser.jsx`,
 * plan-2026-12-08-ds-owns-the-ui 3.2). Its parts and order:
 *   header    the title (and the preset under it) is the collapse control; Start over at its right
 *   tabs      Generate, Effects, Transport, Output (media has no Generate; no Effects unless `effectable`; no Transport
 *             unless `motion`)
 *   Generate  loop: Preset (shuffles), Generator (the generator list); Randomize all, What Randomize all rolls (the
 *             ModalRollScopes window), Reset to defaults (R); the scopes as strips, then Re-trigger. generate: Preset,
 *             Style; Randomize all, Generator, Reset to defaults
 *   Effects   Add effect (the effect list), Randomize (while there is a chain); the chain, a row removes its effect, its
 *             scopes under it
 *   Transport Play and Pause, the loop length, Stop and Rewind; the 2, 4, 8 and 16 s loop chips
 *   Output    the aspects 9:16, 3:5, 4:5, 1:1 and 5:4, 5:3, 16:9, Fill; Save…, Download, Hide UI, Start over
 * Collapsed: the preset name to open it again, then Randomize all, Download, Hide UI and Fill as icons. Hide UI: nothing
 * but the stage, a tap anywhere brings it back. With `rail` it is the right Rail; else a sheet along the bottom, as tall
 * as its content (at most `engine.cap`), tall on the grab, which also drags; the stage stands on it (`onSheet`).
 *
 * `engine` (null draws nothing): kind 'loop' | 'generate' | 'media', title, subtitle, scopes `[{ id, label }]`,
 * rollScope(scope), rollAll(), shufflePreset(), genPreset(), genStyle(), reset(), retrigger(), chain `[{ key, label,
 * scopes }]`, removeEffect(i), rollStage(i, scope), rollFilters(), effectable, motion, clock `{ playing, loopSeconds,
 * play, pause, stop, rewind, setLoopSeconds }`, save(), download(), aspect (the frame's, for Fill's way back), rollScopes
 * (ModalRollScopes' `{ scopes, onScope, effects, onEffects }`), generators and iconOf (CategoryScreen's),
 * effectCategories (EffectScreen's), addEffect(id), transport, cap.
 * The other props are fxr's own: onSwitchCategory(entry), onInsert(), onRestart(), aspectValue, onAspect(value),
 * openEffects, rail, onRail(shown), onSheet(height).
 */
const TABS_LOOP = [{ value: 'generate', label: 'Generate' }, { value: 'effects', label: 'Effects' }, { value: 'transport', label: 'Transport' }, { value: 'output', label: 'Output' }]
const TABS_MEDIA = TABS_LOOP.filter((t) => t.value !== 'generate')
const ASPECT_ROW_1 = ['9:16', '3:5', '4:5', '1:1'].map((v) => ({ value: v, label: v }))
const ASPECT_ROW_2 = [...['5:4', '5:3', '16:9'].map((v) => ({ value: v, label: v })), { value: 'fill', label: 'Fill' }]
const LOOP_CHIPS = [2, 4, 8, 16].map((s) => ({ value: String(s), label: `${s}s` }))
const SHEET_H = { tall: '85dvh' }
const SHEET_MIN = 96

/* a strip holds cells while (cells × the widest label) fits the panel; the labels stay whole and the rows bend.
   ponytail: 7px a character is Inter 12's advance, estimated; 24 is a tab's padding. */
const CH = 7
const CELL_PAD = 24
function packRows(cells, budget) {
  const rows = []
  let row = [], maxW = 0
  for (const c of cells) {
    const w = c.label.length * CH + CELL_PAD
    const m = Math.max(maxW, w)
    if (row.length && (row.length + 1) * m > budget) { rows.push(row); row = [c]; maxW = w } else { row.push(c); maxW = m }
  }
  if (row.length) rows.push(row)
  return rows
}
/* the strips: each cell a one-shot action, so a Button, never a tab */
function ScopeStrips({ cells, budget }) {
  return packRows(cells, budget).map((row, i) => (
    <div key={i} className="flex gap-2">
      {row.map((c) => <Button key={c.value} className="min-w-0 flex-1" onClick={c.run}>{c.label}</Button>)}
    </div>
  ))
}

/* Play and Pause with the state lit, the loop field filling the row, Stop and Rewind */
function TransportRow({ clock: c }) {
  const length = `${Math.round(c.loopSeconds * 100) / 100} s`
  const commit = (e) => { const n = parseFloat(e.target.value); if (n > 0) c.setLoopSeconds(n); else e.target.value = length }
  return (
    <div className="flex items-center gap-2">
      <ButtonGroup layout="joined" variant="icons" options={[
        { icon: 'play', ariaLabel: 'Play', pressed: c.playing, onPress: c.play },
        { icon: 'pause', ariaLabel: 'Pause', pressed: !c.playing, onPress: c.pause },
      ]} />
      <Input size="sm" key={length} prefix="Loop /" aria-label="Loop length in seconds" defaultValue={length} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} className="flex-1" />
      <ButtonGroup layout="joined" variant="icons" options={[
        { icon: 'stop', ariaLabel: 'Stop', onPress: c.stop },
        { icon: 'rewind', ariaLabel: 'Rewind', onPress: c.rewind },
      ]} />
    </div>
  )
}

const Tip = ({ label, children }) => <Tooltip label={label}>{children}</Tooltip>

export default function RailRandomiser({ engine: e, onSwitchCategory, onInsert, onRestart, aspectValue, onAspect, openEffects = false, rail = false, onRail, onSheet }) {
  const [uiHidden, setUiHidden] = useState(false)
  const [open, setOpen] = useState(true)
  const [showCats, setShowCats] = useState(false)
  const [showFx, setShowFx] = useState(false)
  const [tab, setTab] = useState('generate')
  const [tall, setTall] = useState(false)
  const [sheetPx, setSheetPx] = useState(null)
  const [scopesOpen, setScopesOpen] = useState(false)
  useEffect(() => { if (openEffects) { setOpen(true); setShowFx(true) } }, [openEffects])

  const railShown = rail && !!e && open && !uiHidden
  useEffect(() => { onRail?.(railShown); return () => onRail?.(false) }, [railShown]) // eslint-disable-line react-hooks/exhaustive-deps
  const sheetShown = !rail && !!e && open && !uiHidden
  /* the sheet fits its content, at most `cap`, then it scrolls; the stage stands on its measured height (onSheet) */
  const sheetRef = useRef(null)
  useEffect(() => {
    const el = sheetRef.current
    if (!sheetShown || !el) { onSheet?.(null); return undefined }
    const ro = new ResizeObserver(() => onSheet?.(`${Math.round(el.getBoundingClientRect().height)}px`))
    ro.observe(el)
    return () => { ro.disconnect(); onSheet?.(null) }
  }, [sheetShown]) // eslint-disable-line react-hooks/exhaustive-deps

  /* the sheet's grab: a tap swaps half and tall, a drag follows the finger and, let go under 96, collapses */
  const drag = useRef({ y: null, h0: 0, moved: false, swallow: false })
  if (!e) return null
  if (uiHidden) return <button type="button" aria-label="Show controls" className="fixed inset-0 z-20" onClick={() => setUiHidden(false)} />

  const isLoop = e.kind === 'loop'
  const isGen = e.kind === 'generate'
  const { title, subtitle, scopes = [], chain = [] } = e
  const budget = rail ? 208 : Math.min(window.innerWidth, 480) - 32
  const fill = aspectValue === 'fill'

  const sheets = (
    <>
      <ModalRollScopes open={scopesOpen} onClose={() => setScopesOpen(false)} {...e.rollScopes} />
      {showCats && (
        <CategoryScreen
          generators={e.generators} iconOf={e.iconOf} transport={e.transport} cap={e.cap}
          onPick={(entry) => { onSwitchCategory?.(entry); setShowCats(false) }}
          onInsert={() => { setShowCats(false); onInsert?.() }}
          onBack={() => { setShowCats(false); onRestart?.() }}
          onDismiss={() => setShowCats(false)}
        />
      )}
      {showFx && <EffectScreen categories={e.effectCategories} transport={e.transport} cap={e.cap} onPick={(id) => { e.addEffect?.(id); setShowFx(false) }} onBack={() => setShowFx(false)} />}
    </>
  )

  if (!open) {
    return (
      <>
        {sheets}
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-10 flex items-center gap-2 px-4 *:pointer-events-auto" data-randomiser-pills>
          <Button onClick={() => setOpen(true)} className="min-w-0 shrink">
            <span className="truncate">{subtitle ?? 'Media'}</span>
            <IconGlyph name="chevron-down" className="rotate-180" />
          </Button>
          {(isLoop || isGen || chain.length > 0) && <Tip label="Randomize all"><Button iconLeft="bolt" aria-label="Randomize all" onClick={e.rollAll} /></Tip>}
          <Tip label="Download"><Button iconLeft="download" aria-label="Download" onClick={e.download} /></Tip>
          <Tip label="Hide UI"><Button iconLeft="eye-off" aria-label="Hide UI" onClick={() => setUiHidden(true)} /></Tip>
          <Tip label={fill ? 'Back to the frame' : 'Fill the screen'}>
            <Button iconLeft="maximize" aria-label={fill ? 'Back to the frame' : 'Fill the screen'} aria-pressed={fill} onClick={() => onAspect?.(fill ? e.aspect : 'fill')} />
          </Tip>
        </div>
      </>
    )
  }

  const tabs = (isLoop || isGen ? TABS_LOOP : TABS_MEDIA).filter((t) => (t.value !== 'effects' || e.effectable) && (t.value !== 'transport' || e.motion))
  const activeTab = tabs.some((t) => t.value === tab) ? tab : tabs[0].value
  const resetTip = <>Reset to defaults<span className="kol-ui-meta ml-2 font-mono text-oq-64">R</span></>

  const header = (
    <div className="flex h-12 items-center gap-2 px-4" data-rail-header>
      <button type="button" onClick={() => setOpen(false)} aria-label="Collapse" className="flex min-w-0 flex-1 items-center self-stretch gap-2 rounded-(--kol-radius-4) text-left outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-(--kol-focus-ring)">
        {/* the two names on two lines, no separator */}
        <span className="flex min-w-0 flex-col">
          <span className="kol-ui-section truncate text-surface-on-primary">{title}</span>
          {subtitle && <span className="kol-ui-meta truncate font-mono text-oq-64">{subtitle}</span>}
        </span>
        <IconGlyph name="chevron-down" className="text-oq-64" />
      </button>
      <Button tone="ghost" onClick={onRestart}>Start over</Button>
    </div>
  )

  const body = (
    <div className="flex flex-col gap-2 px-4 pb-4" data-randomiser-body>
      <TabsRow variant="track" fill tabs={tabs} value={activeTab} onChange={setTab} className="mb-1 w-full" />
      {activeTab === 'generate' && isGen && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={e.genPreset}>Preset<IconGlyph name="refresh" /></Button>
            <Button onClick={e.genStyle}>Style<IconGlyph name="refresh" /></Button>
          </div>
          <div className="flex gap-2">
            <Button className="min-w-0 flex-1" onClick={e.rollAll}>Randomize all</Button>
            <Button onClick={() => setShowCats(true)}>Generator</Button>
            <Tip label={resetTip}><Button iconOnly="refresh" aria-label="Reset to defaults" className="bg-ui-field" onClick={e.reset} /></Tip>
          </div>
        </>
      )}
      {activeTab === 'generate' && isLoop && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={e.shufflePreset}>Preset<IconGlyph name="refresh" /></Button>
            <Button onClick={() => setShowCats(true)}>Generator</Button>
          </div>
          <div className="flex gap-2">
            <Button className="min-w-0 flex-1" onClick={e.rollAll}>Randomize all</Button>
            <Tip label="What Randomize all rolls"><Button iconOnly="nav-settings" aria-label="What Randomize all rolls" className="bg-ui-field" onClick={() => setScopesOpen(true)} /></Tip>
            <Tip label={resetTip}><Button iconOnly="refresh" aria-label="Reset to defaults" className="bg-ui-field" onClick={e.reset} /></Tip>
          </div>
          {scopes.length > 0 && (
            <ScopeStrips budget={budget} cells={[
              ...scopes.map((s) => ({ value: s.id, label: s.label, run: () => e.rollScope?.(s) })),
              { value: '__retrigger', label: 'Re-trigger', run: () => e.retrigger?.() },
            ]} />
          )}
        </>
      )}
      {activeTab === 'effects' && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={() => setShowFx(true)}>Add effect</Button>
            {chain.length > 0 && <Button onClick={e.rollFilters}>Randomize</Button>}
          </div>
          {chain.map((stage, i) => (
            <div key={stage.key ?? i} className="flex flex-col gap-2">
              <ScreenRow icon="trash" label={`${i + 1}. ${stage.label}`} onClick={() => e.removeEffect?.(i)} />
              {stage.scopes?.length > 0 && <ScopeStrips budget={budget} cells={stage.scopes.map((sc) => ({ value: sc.id, label: sc.label, run: () => e.rollStage?.(i, sc) }))} />}
            </div>
          ))}
        </>
      )}
      {activeTab === 'transport' && e.clock && (
        <>
          <TransportRow clock={e.clock} />
          <TabsRow variant="track" choice tabs={LOOP_CHIPS} value={String(e.clock.loopSeconds)} onChange={(v) => e.clock.setLoopSeconds(Number(v))} className="w-full" />
        </>
      )}
      {activeTab === 'output' && (
        <>
          <TabsRow variant="track" choice tabs={ASPECT_ROW_1} value={aspectValue} onChange={onAspect} className="w-full" />
          <TabsRow variant="track" choice tabs={ASPECT_ROW_2} value={aspectValue} onChange={onAspect} className="w-full" />
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={e.save}>Save…</Button>
            <Button onClick={e.download}>Download</Button>
            <Button onClick={() => setUiHidden(true)}>Hide UI</Button>
            <Button onClick={onRestart}>Start over</Button>
          </div>
        </>
      )}
    </div>
  )

  if (rail) {
    return (
      <>
        {sheets}
        <div className="fixed inset-y-0 right-0 z-10" data-randomiser-rail>
          <Rail mode="docked" side="right" aria-label="Randomiser" header={header}>{body}</Rail>
        </div>
      </>
    )
  }

  const d = drag.current
  const grab = {
    onPointerDown: (ev) => { d.y = ev.clientY; d.moved = false; d.h0 = window.innerHeight - ev.currentTarget.getBoundingClientRect().top; ev.currentTarget.setPointerCapture?.(ev.pointerId) },
    onPointerMove: (ev) => {
      if (d.y === null) return
      const dy = ev.clientY - d.y
      if (Math.abs(dy) > 4) d.moved = true
      if (d.moved) setSheetPx(Math.max(SHEET_MIN, Math.min(window.innerHeight * 0.92, d.h0 - dy)))
    },
    onPointerUp: (ev) => {
      if (d.y === null) return
      const px = d.h0 - (ev.clientY - d.y); d.y = null
      if (!d.moved) return
      d.swallow = true
      if (px < SHEET_MIN) { setSheetPx(null); setOpen(false) }
    },
    onPointerCancel: () => { d.y = null },
    onClick: () => { if (d.swallow) { d.swallow = false; return } setSheetPx(null); setTall((v) => !v) },
  }
  return (
    <>
      {sheets}
      <section
        aria-label="Randomiser"
        data-randomiser-sheet
        className="fixed inset-x-0 bottom-(--kol-phone-nav-clear,0px) z-10 flex flex-col bg-surface-secondary pb-[env(safe-area-inset-bottom)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-(--kol-ui-line)"
        ref={sheetRef}
        style={sheetPx ? { height: `${sheetPx}px` } : tall ? { height: SHEET_H.tall } : { maxHeight: e.cap }}
      >
        <button type="button" aria-label={tall ? 'Lower the sheet' : 'Raise the sheet'} aria-pressed={tall} className="relative flex h-5 w-full shrink-0 touch-none items-center justify-center after:absolute after:inset-x-0 after:-top-3 after:-bottom-3" style={{ minHeight: 0 }} {...grab}>
          <span className="h-1 w-9 rounded-full bg-(--kol-ui-line)" />
        </button>
        {header}
        <div className="min-h-0 flex-1 overflow-y-auto">{body}</div>
      </section>
    </>
  )
}
