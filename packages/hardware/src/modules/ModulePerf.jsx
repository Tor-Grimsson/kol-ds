/* THE PERF MODULE'S FACE, from kol-fxr's `src/monitor/modules/utility/PerfModule.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3). The body only: a budget bar and three readouts. The consumer writes them
 * through the refs, straight to the DOM, so a zoomed rack does not re-render four times a second. */

/**
 * ModulePerf — The body of the Perf module. The budget bar fills from the bottom; beside it the frame time, the
 * framerate and the module count. Each ref's element is the consumer's to write (text, height, colour).
 *
 * @param {object} barRef  the bar's fill
 * @param {object} msRef   the frame time readout
 * @param {object} fpsRef  the framerate readout
 * @param {object} modRef  the module count readout
 * @param {string} ms      the frame time's first reading
 * @param {string} fps     the framerate's first reading
 * @param {string} mods    the module count's first reading
 */
export default function ModulePerf({ barRef, msRef, fpsRef, modRef, ms, fps, mods }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 8 }}>
      {/* Budget bar */}
      <div style={{
        width: 6, height: 48, borderRadius: 2,
        backgroundColor: 'var(--kol-ctl-hw-well)', border: 'var(--kol-hw-line) solid var(--kol-ctl-hw-cap-edge)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div ref={barRef} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '0%', backgroundColor: 'var(--kol-ctl-led-green)' }} />
      </div>

      {/* Stats readout */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 48 }}>
        <span ref={msRef} className="kol-hw-label" style={{ color: 'var(--kol-ctl-led-green)', lineHeight: 1.2 }}>{ms}</span>
        <span ref={fpsRef} className="kol-hw-label text-fg-48" style={{ lineHeight: 1.2 }}>{fps}</span>
        <span ref={modRef} className="kol-hw-label text-fg-48" style={{ lineHeight: 1.2 }}>{mods}</span>
      </div>
    </div>
  )
}
