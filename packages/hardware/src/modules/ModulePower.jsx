import Toggle from '../switches/Toggle.jsx'
import RockerSwitch from '../switches/RockerSwitch.jsx'

/* THE POWER MODULE'S FACE, from kol-fxr's `src/monitor/modules/utility/PowerModule.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3). The body only: the mute toggle over the case's rocker, which is KOL's
 * `RockerSwitch` (the same drawing, lifted from this module 2026-09-01). The case's power stays the consumer's. */

/**
 * ModulePower — The body of the Power module. A mute toggle over the I/O rocker that powers the case.
 *
 * @param {boolean}  on            the case's power
 * @param {Function} onToggle      flip the power
 * @param {boolean}  allEnabled    the mute toggle's state
 * @param {Function} onToggleAll   flip it
 * @param {string}   muteLabel     the toggle's label
 */
export default function ModulePower({ on, onToggle, allEnabled, onToggleAll, muteLabel }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12 }}>
      <Toggle value={allEnabled} onChange={onToggleAll} label={muteLabel} size="sm" horizontal />
      <RockerSwitch on={on} onToggle={onToggle} />
    </div>
  )
}
