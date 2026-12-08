import React from 'react'

/**
 * Divider - Horizontal or vertical divider line
 *
 * Simple atom for creating separator lines
 * Uses bg-ui-field for consistent 8% opacity across themes by default
 * Vertical variant includes wrapper div for proper flex behavior
 *
 * @param {Object} props
 * @param {string} props.variant - 'horizontal' or 'vertical' (default: 'horizontal')
 * @param {string} props.className - Additional classes
 * @param {number|'fill'} props.height - vertical variant only: the rule's height in px
 *   (default 16 — sized to the type it separates, not to the row), or `'fill'` — the rule
 *   stretches to the row (DividerHeightFill, kol-monitor 2026-10-18: eurorack panels separate
 *   jack and knob groups with full-height rules); `className` padding insets it
 * @param {string} props.opacity - Opacity level (01, 02, 04, 08, 12, 16, 24, 32, 48, 64, 80, 88, 96) (default: '08')
 * @param {'fg'|'oq'} props.ink - the ramp the rule is drawn on (default 'fg'); 'oq' the opaque ramp — a menu's rule
 *   (MenuDivider, plan-2026-11-07-menu-system W1.2), whose translucent fg would show through a filled panel
 * @param {string} props.color - a CSS colour for the rule in place of the ramp class, so a theme can set it by variable
 *   (the Rail's rule, plan-2026-12-06-media-kolbox 5.3: `var(--kol-rail-rule, var(--kol-fg-08))`)
 */
const Divider = ({ variant = 'horizontal', className = '', opacity = '08', inverse = false, height = 16, ink = 'fg', color }) => {
  const isVertical = variant === 'vertical'
  const opacityClass = color ? '' : inverse ? `bg-${ink}-inverse-${opacity}` : `bg-${ink}-${opacity}`
  const fill = color ? { backgroundColor: color } : undefined

  if (isVertical) {
    /* THE RULE IS CENTRED ON WHAT IT SEPARATES, not stretched to the row.
     *
     * This hardcoded `self-stretch` AHEAD of `className`, so the wrapper always
     * filled the flex line — a row whose height comes from 32px icon buttons
     * gave a rule taller than the 18px type beside it, and any `self-*` passed
     * from a call site lost to the hardcoded one. `align-self: center` with an
     * explicit height puts it back on the type; `height` stays overridable. */
    if (height === 'fill') {
      return (
        <div className={`flex self-stretch ${className}`.trim()}>
          <div className={opacityClass} style={{ width: '1px', ...fill }} />
        </div>
      )
    }
    return (
      <div className={`flex self-center items-center justify-center ${className}`.trim()} style={{ height }}>
        <div className={opacityClass} style={{ width: '1px', height: '100%', ...fill }} />
      </div>
    )
  }

  return (
    <div className={className}>
      <div className={`${opacityClass} h-px w-full`.trim()} style={fill} />
    </div>
  )
}

export default Divider
