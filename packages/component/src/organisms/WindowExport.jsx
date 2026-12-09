import { useEffect, useMemo, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import Slider from '../molecules/Slider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import ColorPickerPopover from './ColorPickerPopover.jsx'
import WindowFrame from './WindowFrame.jsx'

/* WindowExport — the Export window, lifted from kol-fxr (editor/shell/export/WindowExport.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2), on the window frame. What is exported (the frame, the selection, every frame, a
   Line Swell mark), the format (PNG, JPG, SVG, PDF, and Video when something in it moves and the browser can encode
   one), the scale with the size it gives, the frame's fill, the file's name, and a preview of the result. Video: Length,
   Rate, Warm up; in the Mac app also Codec, Folder and a Renders list. A mark: Ratio, Fit, Foreground, Surface,
   Transparent. The settings are remembered while the app is open. A choice that does not apply is not drawn.
   engine (the app's, by the names fxr imports them under):
     state                 the compose state (palette, aspect, layers, pages, selectedIds, currentPresetName)
     render.js             FORMATS, LENGTH_MAX, LENGTH_MIN, moves, RATES, regionFile, regionsOf, regionSvg, render,
                           renderFrames, safeName, SCALES, targetsOf, webmSink, writeFiles
     previewScale.js       atFullRes
     nativeSink.js         hasFfmpeg, isMacApp, pickFolder, showInFinder
     renderQueue.jsx       cancelRender, leftLabel, queueRender, and `renders` (the value of useRenders())
     lineSwellMarks.js     MARK_RATIOS, drawnMark, framedMark, markFile, marksOf
     the folder's storage  storedFolder() → path or null, storeFolder(path)
   `picker` the colour rows' picker (ColorPickerPopover unset). */
const last = { target: 'frame', format: 'png', scale: 1, fill: true, pages: 'all', length: '', rate: 30, warm: '0', codec: 'png', ratio: '1:1', fit: 0.7, foreground: null, surface: null, transparent: false }
const MARK_FORMATS = [{ value: 'png', label: 'PNG' }, { value: 'svg', label: 'SVG' }]
/* a typed number held to its range; empty or not a number is `empty` */
const held = (v, lo, hi, empty) => { const n = Number(v); return v === '' || !Number.isFinite(n) ? empty : Math.min(hi, Math.max(lo, n)) }
const VIDEO_SCALES = [1, 2, 3]
const canVideo = () => typeof VideoEncoder !== 'undefined'
/* the Mac app's: what a render is written as, and the scales a render may take */
const CODECS = [{ value: 'png', label: 'PNG sequence' }, { value: 'prores', label: 'ProRes 4444', film: true }, { value: 'h264', label: 'H.264', film: true }, { value: 'webm', label: 'WebM' }]
const MAC_SCALES = [1, 2, 3, 4, 5, 6, 7, 8]
/* a long path cut in the middle, so its start and its last folders both show */
const middle = (p, n = 34) => (p.length <= n ? p : `${p.slice(0, Math.floor(n * 0.4))}…${p.slice(p.length - Math.ceil(n * 0.6) + 1)}`)
/* the transparency checker behind the preview */
const CHECKER = '[background:repeating-conic-gradient(var(--kol-ui-line)_0_25%,var(--kol-ui-field)_0_50%)_0_0/8px_8px]'

function Group({ title, children }) {
  return (
    <section className="mb-5 flex flex-col gap-4 border-b border-ui-line pb-6 last:mb-0 last:border-b-0 last:pb-0" data-group={title}>
      <h3 className="kol-ui-section text-surface-on-primary">{title}</h3>
      {children}
    </section>
  )
}

export default function WindowExport({ onClose, engine, picker = ColorPickerPopover }) {
  const {
    state, FORMATS, LENGTH_MAX, LENGTH_MIN, moves, RATES, regionFile, regionsOf, regionSvg, render, renderFrames, safeName, SCALES,
    targetsOf, webmSink, writeFiles, atFullRes, hasFfmpeg, isMacApp, pickFolder, showInFinder, cancelRender, leftLabel, queueRender,
    renders, MARK_RATIOS, drawnMark, framedMark, markFile, marksOf, storedFolder, storeFolder,
  } = engine
  const { palette, aspect, layers, currentPresetName } = state
  const marks = useMemo(() => marksOf(state), [state.layers, state.selectedIds]) // eslint-disable-line react-hooks/exhaustive-deps
  const targets = [...targetsOf(state), ...marks.map(({ value, label }) => ({ value, label }))]
  const [target, setTarget] = useState(targets.some((t) => t.value === last.target) ? last.target : 'frame')
  const mark = marks.find((m) => m.value === target) ?? null
  /* every frame: this page's or every page's, asked only when the file has more than one page */
  const [pages, setPages] = useState(last.pages)
  const manyPages = (state.pages?.length ?? 1) > 1
  const scoped = (t) => (t === 'frames' && (!manyPages || pages === 'all') ? 'frames:all' : t)
  const regions = mark ? [] : regionsOf(state, scoped(target))
  const video = canVideo() && regions.some((r) => moves(r.layers))
  const formats = mark ? MARK_FORMATS : FORMATS.filter((f) => f.value !== 'webm' || video)
  const [format, setFormat] = useState(formats.some((f) => f.value === last.format) ? last.format : 'png')
  const [scale, setScale] = useState(last.scale)
  const [fill, setFill] = useState(last.fill)
  const first = regions[0]
  const many = regions.length > 1
  const [name, setName] = useState(() => (mark ? mark.label.replace(/^Mark: /, '') : many ? currentPresetName || 'Frames' : first?.name ?? 'Untitled'))
  /* the mark's frame; its colours start as the mark's own */
  const [ratio, setRatio] = useState(last.ratio)
  const [fit, setFit] = useState(last.fit)
  const [drawn, setDrawn] = useState(null)
  const [foreground, setForeground] = useState(last.foreground)
  const [surface, setSurface] = useState(last.surface)
  const [transparent, setTransparent] = useState(last.transparent)
  useEffect(() => { let live = true; setDrawn(null); if (mark) drawnMark(mark).then((m) => live && setDrawn(m)); return () => { live = false } }, [mark?.value, mark?.values]) // eslint-disable-line react-hooks/exhaustive-deps
  const frameOpts = { ratio, fit, foreground: foreground ?? drawn?.ink, surface: surface ?? drawn?.ground, transparent }
  const framed = mark && drawn ? framedMark(drawn, frameOpts) : null
  const [length, setLength] = useState(last.length)
  const [rate, setRate] = useState(last.rate)
  const [warm, setWarm] = useState(last.warm)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(null)
  const stop = useRef(null)
  /* the Mac app's: the codec, the folder, the ffmpeg the films need (undefined while asked, null when there is none) */
  const app = isMacApp()
  const [codecPick, setCodec] = useState(last.codec)
  const [folder, setFolder] = useState(storedFolder)
  const [ffmpeg, setFfmpeg] = useState(undefined)
  useEffect(() => { if (app) hasFfmpeg().then(setFfmpeg, () => setFfmpeg(null)) }, [app]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { Object.assign(last, { target, format, scale, fill, pages, length, rate, warm, codec: codecPick, ratio, fit, foreground, surface, transparent }) }, [target, format, scale, fill, pages, length, rate, warm, codecPick, ratio, fit, foreground, surface, transparent])
  /* a format the target no longer offers falls back to PNG; video scales are 1 to 3 (to 8 in the app) */
  const fmt = formats.some((f) => f.value === format) ? format : 'png'
  const codec = !app ? 'webm' : CODECS.find((c) => c.value === codecPick)?.film && !ffmpeg ? 'png' : codecPick
  const native = fmt === 'webm' && codec !== 'webm'
  const videoScales = native ? MAC_SCALES : VIDEO_SCALES
  const k = fmt === 'webm' ? (videoScales.includes(scale) ? scale : 1) : scale
  const scales = (fmt === 'webm' ? videoScales : SCALES).map((s) => ({ value: s, label: first ? `@${s}x / ${Math.round(first.w * s)} × ${Math.round(first.h * s)}` : `@${s}x` }))
  const fillShown = (fmt !== 'webm' || native) && regions.some((r) => r.framed)
  /* H.264 takes even sides only: the frame is written one pixel short where a side is odd */
  const outW = first ? Math.round(first.w * k) : 0, outH = first ? Math.round(first.h * k) : 0
  const even = (n) => n - (n % 2)
  const evened = native && codec === 'h264' && first && (outW % 2 || outH % 2)

  /* the preview: the first file's SVG, as it will be written */
  const [preview, setPreview] = useState(null)
  const key = useMemo(() => JSON.stringify([target, pages, fill, fmt, native, regions.length, first?.w, first?.h]), [target, pages, fill, fmt, native, regions.length, first?.w, first?.h])
  const markSvg = framed?.ok ? framed.svg : null
  useEffect(() => {
    if (mark) {
      if (!markSvg) { setPreview(null); return undefined }
      const url = URL.createObjectURL(new Blob([markSvg], { type: 'image/svg+xml' }))
      setPreview(url)
      return () => URL.revokeObjectURL(url)
    }
    if (!first) { setPreview(null); return undefined }
    let url = null, alive = true
    regionSvg(first, { palette, aspect, fill: (fmt === 'webm' && !native) || fill }).then((svg) => {
      if (!alive) return
      url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
      setPreview(url)
    }).catch(() => alive && setPreview(null))
    return () => { alive = false; if (url) URL.revokeObjectURL(url) }
  }, [key, layers, mark, markSvg]) // eslint-disable-line react-hooks/exhaustive-deps

  /* what a video writes, said from the settings: one loop, or the seconds typed at the rate */
  const seconds = held(length, LENGTH_MIN, LENGTH_MAX, 'loop')
  const videoLine = seconds === 'loop' ? 'One loop of the timeline, rendered frame by frame.'
    : `${seconds} s at ${rate} fps, ${renderFrames(seconds, rate).toLocaleString('en-US')} frames, rendered frame by frame.`
  const ext = mark ? fmt : native ? (codec === 'png' ? 'png' : codec === 'prores' ? 'mov' : 'mp4') : many ? 'zip' : fmt
  const run = async () => {
    if (mark) {
      if (!drawn || busy) return
      setBusy(true)
      try { const file = await markFile(drawn, frameOpts, { format: fmt, name }); if (file) { await writeFiles([file], name); onClose() } } finally { setBusy(false) }
      return
    }
    if (!regions.length || busy) return
    /* the app: one line per file on the queue, the window stays open on it */
    if (native) {
      if (!folder) return
      regions.forEach((region, i) => queueRender({
        name: many ? `${safeName(name)} ${String(i + 1).padStart(2, '0')} ${region.name}` : safeName(name), region, fps: rate, seconds,
        warmUp: held(warm, 0, LENGTH_MAX, 0), scale: k, fill: fillShown ? fill : true, palette, aspect, dir: folder, format: codec,
      }))
      return
    }
    setBusy(true)
    stop.current = new AbortController()
    try {
      const names = regions.map((r, i) => (many ? `${safeName(name)} ${String(i + 1).padStart(2, '0')} ${r.name}` : name))
      const files = fmt === 'webm'
        ? await render({
          regions, fps: rate, seconds, warmUp: held(warm, 0, LENGTH_MAX, 0), scale: k,
          palette, aspect, names, sink: webmSink(), signal: stop.current.signal, onProgress: (done, total) => setProgress({ done, total }),
        })
        /* stills at full resolution too, as video is: the live canvases they read are lifted first */
        : await atFullRes(() => Promise.all(regions.map((r, i) => regionFile(r, { format: fmt, scale: k, fill, palette, aspect, name: names[i] }))))
      await writeFiles(files ?? [], name)
      onClose()
    } catch (e) {
      if (e?.name !== 'AbortError') throw e
    } finally { stop.current = null; setBusy(false); setProgress(null) }
  }
  const reset = () => { setTarget('frame'); setFormat('png'); setScale(1); setFill(true); setName(regionsOf(state, 'frame')[0]?.name ?? 'Untitled') }
  const choose = async () => {
    const dir = await pickFolder()
    if (!dir) return
    setFolder(dir)
    storeFolder(dir)
  }
  const live = renders.find((j) => j.state === 'running')
  const shown = [...renders].reverse().find((j) => j.state === 'done' && j.path)

  return (
    <WindowFrame
      movable="export"
      onClose={onClose}
      title="Export"
      kind={targets.find((t) => t.value === target)?.label}
      dataWindow="export"
      bodyKey="export"
      aside={(
        <div className="flex flex-col" data-preview-column>
          <header className="flex items-baseline justify-between pb-4">
            <h3 className="kol-ui-section text-surface-on-primary">Preview</h3>
            <span className="kol-ui-help text-oq-64">{many ? `1 of ${regions.length}` : fmt === 'webm' ? 'First frame' : '●  Live'}</span>
          </header>
          <div className={`flex aspect-square w-full items-center justify-center overflow-hidden ${CHECKER} rounded-[var(--kol-radius-4)] p-4`} data-export-preview>
            {preview
              ? <img src={preview} alt={`Preview of ${mark ? name : first.name}`} className="max-h-full max-w-full object-contain" />
              : <span className="kol-ui-help text-oq-64">Nothing to export: draw a frame or add a layer first.</span>}
          </div>
          <div className="flex justify-between border-b border-ui-line pt-3 pb-5">
            <span className="kol-ui-help text-oq-64">{mark || regions.length === 1 ? '1 file' : `${regions.length} files in one .zip`}</span>
            {framed?.ok && <span className="kol-ui-meta text-oq-64" data-export-size>{`${framed.W} × ${framed.H}`} px</span>}
            {first && <span className="kol-ui-meta text-oq-64" data-export-size>{fmt === 'svg' ? `${first.w} × ${first.h}` : evened ? `${even(outW)} × ${even(outH)}` : `${outW} × ${outH}`} px</span>}
          </div>
          {!mark && <p className="kol-ui-help pt-6 text-oq-64">{fmt === 'svg' ? 'Vector: text as outlines, photos written into the file.' : fmt === 'webm' ? videoLine : fmt === 'pdf' ? 'One page the frame\'s size, its picture at the scale you pick.' : 'Pixels at the scale you pick.'}</p>}
          {app && renders.length > 0 && (
            <section className="mt-6 flex flex-col gap-3 border-t border-ui-line pt-5" data-renders>
              <h3 className="kol-ui-section text-surface-on-primary">Renders</h3>
              {renders.map((j) => (
                <div key={j.id} className="flex flex-col gap-1" data-render-line={j.id} data-state={j.state} data-done={j.done} data-total={j.total} data-path={j.path ?? undefined} data-seconds={j.seconds ?? undefined}>
                  <div className="flex items-center gap-2">
                    <span className="kol-ui-help min-w-0 flex-1 truncate text-surface-on-primary">{j.name}</span>
                    {(j.state === 'queued' || j.state === 'running') && <Button data-control="Cancel render" onClick={() => cancelRender(j.id)}>Cancel</Button>}
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="kol-ui-meta text-oq-64">{`${j.done} / ${j.total}`}</span>
                    <span className="kol-ui-help text-oq-64">{j.state === 'running' ? leftLabel(j.left) : j.state === 'queued' ? 'Waiting' : j.state === 'done' ? 'Done' : j.state === 'cancelled' ? 'Cancelled' : 'Failed'}</span>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      )}
      footer={(
        <>
          <Button onClick={reset}>Reset</Button>
          <span className="kol-ui-help flex-1 text-oq-64" data-export-progress>{progress ? `Baking ${progress.done} / ${progress.total}` : live?.total ? `Rendering ${live.done} / ${live.total}${live.left != null ? `, ${leftLabel(live.left)}` : ''}` : null}</span>
          {app && shown && <Button data-control="Show in Finder" onClick={() => showInFinder(shown.path)}>Show in Finder</Button>}
          <Button data-control="Cancel" onClick={() => (stop.current ? stop.current.abort() : onClose())}>Cancel</Button>
          <Tooltip label={regions.length ? (native && !folder ? 'Choose a folder first.' : null) : 'Nothing to export: draw a frame or add a layer first.'}>
            <Button tone="primary" iconLeft="download" disabled={mark ? !framed?.ok || busy : !regions.length || busy || (native && !folder)} onClick={run}>Export</Button>
          </Tooltip>
        </>
      )}
    >
      <Group title="What">
        <LabeledControl label="Content">
          <Dropdown ariaLabel="Content" data-control="Content" options={targets} value={target} onChange={(v) => { setTarget(v); const m = marks.find((x) => x.value === v); const r = m ? [] : regionsOf(state, scoped(v)); setName(m ? m.label.replace(/^Mark: /, '') : r.length > 1 ? currentPresetName || 'Frames' : r[0]?.name ?? 'Untitled') }} className="w-full" />
        </LabeledControl>
        {target === 'frames' && manyPages && (
          <LabeledControl label="Pages">
            <TabsRow tabs={[{ value: 'page', label: 'This page' }, { value: 'all', label: 'All pages' }]} value={pages} onChange={setPages} className="w-full" data-control="Pages" />
          </LabeledControl>
        )}
        <LabeledControl label="Name">
          <div className="flex w-full items-center gap-2">
            <Input size="sm" aria-label="File name" data-control="Name" value={name} onChange={(e) => setName(e.target.value)} className="min-w-0 flex-1" />
            <span className="kol-ui-meta shrink-0 text-oq-64">.{ext}</span>
          </div>
        </LabeledControl>
      </Group>
      <Group title="Format">
        <TabsRow tabs={formats.map((f) => ({ value: f.value, label: f.value === 'webm' ? 'Video' : f.label }))} value={fmt} onChange={setFormat} className="w-full" data-control="Format" />
        {app && fmt === 'webm' && (
          <LabeledControl label="Codec">
            <div className="flex w-full flex-col gap-2">
              <TabsRow tabs={CODECS.map((c) => ({ value: c.value, label: c.label, disabled: c.film && !ffmpeg }))} value={codec} onChange={setCodec} className="w-full" data-control="Codec" />
              {ffmpeg === null && <p className="kol-ui-help text-oq-64">Needs ffmpeg. See the Mac app's doc.</p>}
              {codec === 'h264' && !fill && fillShown && <p className="kol-ui-help text-oq-64">H.264 has no transparency. Clear areas come out black.</p>}
              {evened && <p className="kol-ui-help text-oq-64">{`H.264 needs an even width and height, so it is written at ${even(outW)} × ${even(outH)}.`}</p>}
            </div>
          </LabeledControl>
        )}
        {native && (
          <LabeledControl label="Folder">
            <div className="flex w-full items-center gap-2">
              <Tooltip label={folder}><span className="kol-ui-meta min-w-0 flex-1 truncate text-oq-64" data-export-folder>{folder ? middle(folder) : 'No folder chosen'}</span></Tooltip>
              <Button data-control="Choose folder" onClick={choose}>Choose…</Button>
            </div>
          </LabeledControl>
        )}
        {!mark && fmt !== 'svg' && (
          <LabeledControl label="Scale">
            <Dropdown ariaLabel="Scale" data-control="Scale" options={scales} value={k} onChange={(v) => setScale(Number(v))} className="w-full" />
          </LabeledControl>
        )}
        {fmt === 'webm' && (
          <>
            <LabeledControl label="Length">
              <div className="flex w-full items-center gap-2">
                <Input size="sm" aria-label="Length" data-control="Length" type="number" min={LENGTH_MIN} max={LENGTH_MAX} placeholder="One loop" value={length} onChange={(e) => setLength(e.target.value)} className="min-w-0 flex-1" />
                <span className="kol-ui-meta shrink-0 text-oq-64">s</span>
              </div>
            </LabeledControl>
            <LabeledControl label="Rate">
              <TabsRow tabs={RATES.map((r) => ({ value: r, label: String(r) }))} value={rate} onChange={(v) => setRate(Number(v))} className="w-full" data-control="Rate" />
            </LabeledControl>
            <LabeledControl label="Warm up">
              <div className="flex w-full items-center gap-2">
                <Input size="sm" aria-label="Warm up" data-control="Warm up" type="number" min={0} max={LENGTH_MAX} value={warm} onChange={(e) => setWarm(e.target.value)} className="min-w-0 flex-1" />
                <span className="kol-ui-meta shrink-0 text-oq-64">s</span>
              </div>
            </LabeledControl>
          </>
        )}
        {fillShown && (
          <LabeledControl horizontal labelWidth={160} label="Frame fill">
            <ToggleSwitch aria-label="Frame fill" checked={fill} onChange={setFill} />
          </LabeledControl>
        )}
      </Group>
      {mark && (
        <Group title="Frame">
          <LabeledControl label="Ratio">
            <Dropdown ariaLabel="Ratio" data-control="Ratio" options={MARK_RATIOS} value={ratio} onChange={setRatio} className="w-full" />
          </LabeledControl>
          <LabeledControl label="Fit">
            <Slider readout="input" className="w-full" aria-label="Fit" data-control="Fit" value={fit} min={0.2} max={1} step={0.01} formatValue={(v) => Number(v).toFixed(2)} onChange={setFit} />
          </LabeledControl>
          <LabeledControl label="Foreground">
            <ColorInputRow joined picker={picker} label="Foreground" value={frameOpts.foreground ?? '#1e1e1e'} onChange={setForeground} />
          </LabeledControl>
          {!transparent && (
            <LabeledControl label="Surface">
              <ColorInputRow joined picker={picker} label="Surface" value={frameOpts.surface ?? '#fafafa'} onChange={setSurface} />
            </LabeledControl>
          )}
          <LabeledControl horizontal labelWidth={160} label="Transparent">
            <ToggleSwitch aria-label="Transparent" checked={transparent} onChange={setTransparent} />
          </LabeledControl>
        </Group>
      )}
    </WindowFrame>
  )
}
