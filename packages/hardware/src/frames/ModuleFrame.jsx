import ModuleHeader from '../panel/ModuleHeader.jsx'

/**
 * ModuleFrame — The front panel of a module. the front panel a module is built in: the header pinned at the top, the body
 * below it (frames group, 2026-09-27). Lifted from kol-monitor's `modules/utility/Module.jsx`,
 * where every rack module sits in it; kol-mirror's modules and the controls reference compose
 * the same shape. Presentational — the rack's edit context, power and routing stay in the
 * consumer and arrive as props.
 *
 * @param {string}   label        module name — omit for a headerless frame
 * @param {boolean}  enabled · onToggle   the header's power toggle
 * @param {boolean}  powered      the case's power (default true)
 * @param {boolean}  editMode · onRemove  edit-mode remove dot
 * @param {boolean}  bypass · onBypass    bypass dot
 * @param {number}   u            rack height in U — a 1U module tightens its padding
 * @param {string}   className    the plate (default bg-surface-secondary)
 */
const PAD = 12

export default function ModuleFrame({
  label, enabled, onToggle, powered = true, editMode, onRemove, bypass, onBypass,
  u = 3, className = 'bg-surface-secondary', style, children,
}) {
  return (
    <div
      /* `kol-hw-panel`: the plate keeps its desk control sizes on touch (kol-components-controls.css) */
      className={`kol-hw-panel ${className}`}
      style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        paddingTop: PAD, paddingBottom: u === 1 ? 8 : PAD, userSelect: 'none', ...style,
      }}
    >
      {label && (
        <div className="px-1" style={{ flexShrink: 0, paddingBottom: u === 1 ? 8 : 16 }}>
          <ModuleHeader label={label} enabled={enabled} onToggle={onToggle} powered={powered}
            editMode={editMode} onRemove={onRemove} bypass={bypass} onBypass={onBypass} />
        </div>
      )}
      <div className="px-1" style={{ flex: 1, overflow: 'hidden', minHeight: 0 }}>
        {children}
      </div>
    </div>
  )
}
