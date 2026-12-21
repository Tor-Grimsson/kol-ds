import LedToggle from '../switches/LedToggle.jsx'
import RockerSwitch from '../switches/RockerSwitch.jsx'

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
      <LedToggle value={allEnabled} onChange={onToggleAll} label={muteLabel} size="sm" horizontal />
      <RockerSwitch on={on} onToggle={onToggle} />
    </div>
  )
}
