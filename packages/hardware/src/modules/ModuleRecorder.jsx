import { Input, Stepper, Button } from '@kolkrabbi/kol-component'
import FlipToggle from '../switches/FlipToggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE RECORDER MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/RecorderModule.jsx` (`RecorderPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame`, records or
 * renders, draws the screen through `canvasRef` and hands in the file. Its keys are KOL's `Button` at the panel step
 * (REC on `danger`, SAVE a download link). */

const CHANNELS = ['a', 'b', 'c', 'd']

/**
 * ModuleRecorder — The body of the Recorder module. The screen, the file name, the resolution, framerate and aspect
 * steppers, duration and trails, live or render, REC, STOP or CLR, SAVE and the file size, the progress bar while
 * recording, then the background CV, the four layer inputs and the pen input.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {string[]} resOptions, fpsOptions, aspectOptions   what each stepper steps through
 * @param {string}   resolution, fps, aspect   with `setResolution`, `setFps`, `setAspect`
 * @param {'rt'|'offline'} mode, {Function} setMode   live or render
 * @param {number}   duration, trails   with `setDuration`, `setTrails`
 * @param {string}   fileName, {Function} setFileName
 * @param {'idle'|'recording'|'rendering'|'done'} status
 * @param {number}   progress   0 to 1
 * @param {string}   blobUrl    the finished file, for SAVE
 * @param {number}   fileSize   in bytes
 * @param {Function} onRecord, onStop, onClear
 * @param {Object<string, boolean>} connected   the layer inputs patched, by `a` to `d`
 * @param {{current: Object<string, *>}} inputRefs   the layer inputs' signals, by `a` to `d`
 * @param {boolean}  penConnected, bgConnected   which other inputs are patched
 * @param {{current:*}} penRef, bgInRef   their signals
 */
export default function ModuleRecorder({
  jack, id, canvasRef, connected,
  inputRefs, penConnected, penRef, bgConnected, bgInRef,
  resOptions, fpsOptions, aspectOptions,
  resolution, setResolution, fps, setFps, aspect, setAspect,
  mode, setMode, duration, setDuration,
  trails, setTrails,
  fileName, setFileName,
  status, progress, blobUrl, fileSize,
  onRecord, onStop, onClear,
}) {
  const isActive = status === 'recording' || status === 'rendering'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      {/* 1. Canvas — fills available space */}
      <canvas
        ref={canvasRef}
        width={240}
        height={140}
        style={{
          flex: 1,
          width: '100%',
          minHeight: 0,
          borderRadius: 2,
          border: 'var(--kol-hw-line) solid var(--kol-fg-08)',
        }}
      />

      {/* 2. Settings — fixed middle section, overflow hidden */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '4px 0', overflow: 'hidden' }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <Input size="xs" variant="outline" value={fileName} onChange={(e) => setFileName(e.target.value)} placeholder="filename" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Stepper size="xs" layout="inline" className="uppercase" options={resOptions} value={resolution} onChange={(e) => setResolution(e.target.value)} />
          <Stepper size="xs" layout="inline" className="uppercase" options={fpsOptions} value={fps} onChange={(e) => setFps(e.target.value)} />
          <Stepper size="xs" layout="inline" className="uppercase" options={aspectOptions} value={aspect} onChange={(e) => setAspect(e.target.value)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <ModuleKnob value={duration} onChange={setDuration} min={1} max={60} label="dur" size="sm" variant="row" />
          <ModuleKnob value={trails} onChange={setTrails} label="trails" size="sm" variant="row" />
          <FlipToggle
            value={mode === 'offline'}
            onChange={(v) => setMode(v ? 'offline' : 'rt')}
            labelA="live"
            labelB="rndr"
            variant="horizontal"
          />
          <Button variant="danger" size="xs" onClick={onRecord} disabled={isActive}>
            {status === 'rendering' ? 'RENDER' : 'REC'}
          </Button>
          <Button tone="grey" size="xs" onClick={isActive ? onStop : onClear} disabled={!(isActive || status === 'done')}>
            {isActive ? 'STOP' : status === 'done' ? 'CLR' : 'STOP'}
          </Button>
          {blobUrl && (
            <Button tone="outline" size="xs" href={blobUrl} download={`${fileName || 'kol'}-${mode === 'offline' ? 'render' : 'realtime'}.webm`}>
              SAVE
            </Button>
          )}
          {status === 'done' && fileSize != null && (
            <span className="kol-hw-label text-fg-40">
              {(fileSize / 1024 / 1024).toFixed(1)}MB
            </span>
          )}
        </div>

        {isActive && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div className="bg-fg-04" style={{ flex: 1, height: 4, borderRadius: 2, overflow: 'hidden' }}>
              <div style={{
                width: `${Math.round(progress * 100)}%`, height: '100%',
                background: status === 'rendering' ? 'var(--kol-ctl-led-red)' : 'var(--kol-ctl-led-green)',
                transition: 'width 0.1s',
              }} />
            </div>
            <span className="kol-hw-label text-fg-48" style={{ minWidth: 28, textAlign: 'right' }}>
              {Math.round(progress * 100)}%
            </span>
          </div>
        )}

      </div>

      {/* 3. Jacks — pinned to bottom */}
      <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 6, padding: '4px 0' }}>
        <LabeledJack jackComponent={jack} type="in" port="bg" moduleId={id} active={bgConnected} signalRef={bgInRef} label="cv" size="sm" />
        {CHANNELS.map(ch => (
          <LabeledJack
            key={ch} jackComponent={jack} type="in" port={ch} moduleId={id}
            active={connected[ch]}
            signalRef={{ get current() { return inputRefs.current[ch] } }}
            label={ch}
          />
        ))}
        <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} label="pen" size="sm" />
      </div>

    </div>
  )
}
