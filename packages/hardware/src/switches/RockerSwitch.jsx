/**
 * RockerSwitch — A lit rocker switch. the I/O rocker with a backlit paddle (kol-monitor's
 * `PowerModule`, the switch alone, lifted 2026-09-01). 28 × 38 housing on the
 * hardware cap; the paddle sits top when on (LED red, glowing) and bottom when
 * off; static I / O legends on the housing show whichever half is uncovered.
 *
 * @param {boolean}  on
 * @param {Function} onToggle
 */
export default function RockerSwitch({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: 28,
        height: 38,
        borderRadius: 3,
        backgroundColor: 'var(--kol-ctl-hw-cap)',
        border: 'var(--kol-hw-line-2) solid var(--kol-ctl-hw-cap-edge)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--kol-hw-shadow-rocker-well)',
      }}
    >
      {/* Rocker paddle */}
      <div style={{
        position: 'absolute',
        left: 2,
        right: 2,
        height: '50%',
        top: on ? 0 : '50%',
        borderRadius: 2,
        backgroundColor: on ? 'var(--kol-ctl-led-red)' : 'var(--kol-ctl-hw-cap-edge)',
        boxShadow: on
          ? 'var(--kol-hw-glow-rocker), inset 0 var(--kol-hw-line) 0 var(--kol-ctl-hw-cap-edge)'
          : 'inset 0 var(--kol-hw-line) 0 var(--kol-ctl-hw-cap-edge)',
        transition: 'top 0.1s, background-color 0.15s, box-shadow 0.15s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <span className="kol-hw-label" style={{ color: on ? 'var(--kol-color-ab-white)' : 'var(--kol-ctl-hw-on-cap)', lineHeight: 1 }}>
          {on ? 'I' : 'O'}
        </span>
      </div>

      {/* Static labels on housing: the micro role, fxr's 6px legend (plan-2026-12-09-fxr-forks-home 4.3) */}
      <span className="kol-hw-micro" style={{ position: 'absolute', top: 3, left: 0, right: 0, textAlign: 'center', color: on ? 'transparent' : 'var(--kol-ctl-hw-cap-edge)', pointerEvents: 'none' }}>I</span>
      <span className="kol-hw-micro" style={{ position: 'absolute', bottom: 3, left: 0, right: 0, textAlign: 'center', color: on ? 'var(--kol-ctl-hw-cap-edge)' : 'transparent', pointerEvents: 'none' }}>O</span>
    </div>
  )
}
