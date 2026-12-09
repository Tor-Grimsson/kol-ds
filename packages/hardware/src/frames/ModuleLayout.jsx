/* THE MODULE BODY'S LAYOUTS, from kol-fxr's `src/monitor/modules/utility/ModuleLayout.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3), unchanged: the stacks a module's controls are laid in inside its `ModuleFrame`. */

const LAYOUT = {
  '3u': { display: 'flex', flexDirection: 'column', height: '100%', gap: 4 },
  '1u': { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 4 },
  '1u-stacked': { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 3 },
}

/**
 * ModuleLayout — The body of a module, laid for its row. 3U stacks its parts top to bottom, 1U sets them in a
 * centred line, 1U stacked centres a column of rows.
 *
 * @param {'3u'|'1u'|'1u-stacked'} variant  the layout (default 3u)
 * @param {ReactNode} children the module's parts
 */
export default function ModuleLayout({ variant = '3u', children }) {
  return <div style={LAYOUT[variant] || LAYOUT['3u']}>{children}</div>
}

/**
 * ModuleControls — A column of controls, left-aligned.
 *
 * @param {ReactNode} children the controls
 */
export function ModuleControls({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
      {children}
    </div>
  )
}

/**
 * ModuleRow — A centred row of controls.
 *
 * @param {ReactNode} children the controls
 */
export function ModuleRow({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
      {children}
    </div>
  )
}

/**
 * ModuleJacks — The module's jacks, in a row or a column, centred and never shrunk.
 *
 * @param {'row'|'column'} variant  the direction (default row)
 * @param {ReactNode} children the jacks
 */
export function ModuleJacks({ variant = 'row', children }) {
  return (
    <div style={{ flexShrink: 0, display: 'flex', flexDirection: variant === 'column' ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
      {children}
    </div>
  )
}
