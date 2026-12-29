import { FloatingGrip, Tooltip } from '@kolkrabbi/kol-component'
import LedToggle from '../switches/LedToggle.jsx'
import ModuleHeader from '../panel/ModuleHeader.jsx'

/**
 * ModuleFrame: The front panel of a module. the front panel a module is built in: the header pinned at the top, the body
 * below it (frames group, 2026-09-27). Lifted from kol-monitor's `modules/utility/Module.jsx`,
 * where every rack module sits in it; kol-mirror's modules and the controls reference compose
 * the same shape. Presentational: the rack's edit context, power and routing stay in the
 * consumer and arrive as props.
 *
 * `variant="outline"` is the module with no plate, for a module that stands free on a canvas (kol-monitor's open field):
 * the name above a 1px outline, and every hardware control inside drawn as an outline, the LEDs as they are.
 *
 * It carries `data-density="desk"`: a phone's touch sizes leave the panel and everything on it alone.
 *
 * @param {'plate'|'outline'} variant  the plate of a rack (default), or the outline
 * @param {Function} onGrab       outline: `(event) => void`, a press on the name, which is what the module is dragged by
 * @param {Function} onResize     `(event) => void`, a press on the grip it then draws at its bottom right (`useFloating`)
 * @param {boolean}  compact      outline: the name and the body alone, for a module inside a closed `ModuleUnit`
 * @param {string}   label        module name: omit for a headerless frame
 * @param {boolean}  enabled · onToggle   the header's power toggle
 * @param {boolean}  powered      the case's power (default true)
 * @param {boolean}  editMode · onRemove  edit-mode remove dot
 * @param {boolean}  bypass · onBypass    bypass dot
 * @param {number}   u            rack height in U: a 1U module tightens its padding
 * @param {string}   className    the plate (default bg-surface-secondary)
 */
const PAD = 12

function ModuleFrameOutline({ label, enabled, onToggle, powered, bypass, onBypass, onGrab, onResize, compact, style, children }) {
  return (
    <div data-module-frame="outline" data-density="desk" className="kol-hw-panel kol-hw-panel--outline flex h-full w-full select-none flex-col gap-1.5" style={onResize ? { position: 'relative', ...style } : style}>
      {label && (
        <div className="flex shrink-0 items-center gap-1.5 px-0.5">
          <span onClick={() => onToggle?.()} className={compact ? 'hidden' : 'inline-flex cursor-pointer'}>
            <LedToggle value={powered && enabled} size="sm" onChange={() => {}} padding={0} />
          </span>
          <span data-module-handle onPointerDown={onGrab} className={`kol-hw-name flex-1 ${onGrab ? 'cursor-grab touch-none' : ''}`}>{label}</span>
          {onBypass && (
            <Tooltip label={bypass ? 'Bypassed, click to re-engage' : 'Bypass'} asChild>
              <div onClick={onBypass} className={`kol-hw-bypass size-2 shrink-0 cursor-pointer ${bypass ? 'opacity-25' : ''}`} />
            </Tooltip>
          )}
        </div>
      )}
      <div data-module-body className={compact ? 'min-h-0 flex-1' : 'kol-hw-outline min-h-0 flex-1 overflow-hidden p-1.5'}>
        {children}
      </div>
      {onResize && <FloatingGrip onResize={onResize} />}
    </div>
  )
}

export default function ModuleFrame({
  variant = 'plate', onGrab, onResize, compact = false,
  label, enabled, onToggle, powered = true, editMode, onRemove, bypass, onBypass,
  u = 3, className = 'bg-surface-secondary', style, children,
}) {
  if (variant === 'outline') return <ModuleFrameOutline {...{ label, enabled, onToggle, powered, bypass, onBypass, onGrab, onResize, compact, style }}>{children}</ModuleFrameOutline>
  return (
    <div
      data-density="desk"
      className={`kol-hw-panel ${className}`}
      style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        paddingTop: PAD, paddingBottom: u === 1 ? 8 : PAD, userSelect: 'none', ...(onResize ? { position: 'relative' } : null), ...style,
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
      {onResize && <FloatingGrip onResize={onResize} />}
    </div>
  )
}
