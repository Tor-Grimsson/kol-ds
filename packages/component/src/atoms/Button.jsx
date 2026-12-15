import { isValidElement, useContext } from 'react'
import { toneClass, VARIANT_TONE } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'
import Kbd from './Kbd.jsx'
import { InTooltip, Tooltip } from '../utilities/Popover.jsx'

/**
 * Button — canonical KOL button. Emits kol-btn* classes (CSS in @kol/theme).
 *
 * Supports link (href) and button (onClick / default) forms with optional
 * icons (left / right / icon-only), per-icon hover swap, and a selected
 * (toggle) state.
 *
 * @param {Object} props
 * @param {ReactNode} props.children - Button content
 * @param {'accent'|'danger'|'nav'|'tab'|'tab-filled'|'bare'|'field'} props.variant - `field` (kol-fxr's paint, effect and style rows, 2026-12-03) is a button that looks like a field and opens a popover: left-aligned, fills its cell, the label truncates, an `iconComponent` node is its leading swatch; `pressed` (or `aria-expanded`) draws a 1px accent line inside. `bare` is a pressable surface with no button chrome (a tile, a bar row — the caller draws it). The intent; the GROUND is `tone`. `tab` is the tab chip (2026-10-02): quiet text at rest, a soft filled chip while `pressed`. `tab-filled` (2026-10-29) shows its chip at rest (oq-04), brighter on hover (oq-08) and brightest selected (oq-16). `primary · secondary · outline · ghost · grey · control` are deprecated aliases of tones (2026-10-01, on the retirement ledger): pass `tone` — `secondary` is `tone="inverted"`, `control` is `tone="ghost"`, the rest keep their name. Visual variant. UNSET (the default) inherits the tone of the nearest `kol-tone-*` wrapper, else renders primary; the five ground variants are aliases of `tone`. `danger` is the destructive treatment (--ui-error fill); `nav` is the chrome step — transparent, oq-64 ink, one step brighter than `ghost`; `control` is an alias for `ghost` (legacy call-sites).
 * @param {'xs'|'sm'|'md'|'lg'} props.size - Button size (default: 'md'); xs is the panel step (ControlsXsStep, 2026-09-01) — kol-mono-8 in a 22px shell (20 icon-only), opt-in by prop
 * @param {string} props.iconLeft - Icon name to display on the left
 * @param {string} props.iconRight - Icon name to display on the right
 * @param {string} props.iconLeftHover - Icon to show on hover (left position)
 * @param {string} props.iconRightHover - Icon to show on hover (right position)
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'sunken'} props.tone - the ground (`secondary` = the page surface, `inverted` = the text color as fill — what `variant="secondary"` paints) (tone-is-the-ground-axis, 2026-09-03) — wins over `variant` on the same element; unset = inherit the wrapper's. `sunken` = the control set's dark well + fg-96 ink (ControlToneSunken); `inverse` aliased
 * @param {string} props.iconOnly - Icon name for icon-only button
 * @param {string} props.iconOnlyHover - Icon to show on hover (icon-only)
 * @param {boolean} props.animateIcon - Disable default hover states to focus on icon animation
 * @param {boolean} props.quiet - Dimmed at rest, brightens on hover; stays dimmed when disabled. For secondary icon-only chrome.
 * @param {number} props.iconSize - Size of the icon in pixels (default: auto by size — SOLO when iconOnly, ADJACENT otherwise)
 * @param {boolean} props.narrow - a labelled button 8 in at the sides (`--kol-btn-px-narrow`) instead of its step's padding: the file browser at lg, 32 tall and 8 in (ButtonIconOnlyOutlineKolbox follow-up, kol-fxr 2026-12-03); folio's lg keeps 12, so both ship.
 * @param {'sm'|'full'} props.radius - sm (default, the system's radius token) | full (a full round). Two values, nothing between — mirrors IconFrame, and a round control is its own chrome idiom (edge-straddling controls, avatars), the only sanctioned exception to the hard radius invariant.
 * @param {number} props.iconGap - Gap between icon and text (default: 8)
 * @param {string} props.href - Link destination (makes it an <a>)
 * @param {Function} props.onClick - Click handler (makes it a <button>)
 * @param {string} props.className - Additional classes
 * @param {Object} props.style - Inline styles
 * @param {string} props.type - Button type attribute (default: 'button')
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.selected - Selected/active state (toggle highlight)
 * @param {ElementType|ReactNode} props.iconComponent - Icon renderer seam — a component that receives `{ name, size, className, style }` in place of the DS Icon (custom icon registries plug in here), or a pre-rendered node dropped in verbatim where the glyph would go. Defaults to DS Icon.
 * @param {boolean} props.pressed - Toggle state — sets `aria-pressed` (true/false) and `kol-btn-pressed`; a `quiet` button drops its dimming while pressed. Leave undefined for non-toggle buttons.
 * ONE BUTTON, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold 1.4): height, padding, radius, type, the glyph's size
 * and line, the focus line and the tone fills are `--kol-btn-*` (kol-theme kol-components-atoms.css, Button); the
 * default theme leaves them unset and draws what the default path always drew, `data-theme-variant="kolbox"` sets
 * kolbox's (one size, 24 high, 12 in, radius 4, 11 / 16).
 * Their old theme branches went to `_tmp/2026-11-29-one-set-fold/`. An icon-only button with an `aria-label` names itself
 * in a Tooltip unless it already sits in one, and carries a hover layer (`::before`) that a theme may draw bigger than
 * its box (kolbox: a 24 fill around a caller's 16 box); `children` stand in for a glyph that is not an icon.
 * @param {ReactNode} props.glyph - a character after the label (`+`, `⌄`, `→`), `.kol-btn-glyph` (Folio's page actions)
 * @param {boolean} props.keepFocus - a press does not take the focus (`mousedown` is prevented), so an editor's selection stays (Folio's tools)
 * @param {'primary'|'secondary'} [props.accent='primary'] - which of the theme's two accents the part draws (KolboxAccentBlueAndSecondary, 2026-11-28): `secondary` stamps `data-accent="secondary"`, which points every primary accent token at the secondary's on the part and inside it (kol-theme kol-color.css). A theme with no secondary draws its primary.
 * @param {boolean} [props.muted=false] - `variant="field"`'s off look (a hidden paint): the label in oq-64
 * @param {string} props.kbd - a key cap after the label, inside the button (float-everything W2 row 12, 2026-11-04): `Kbd size="sm"`, a leading ⌘ drawn as the `command` icon.
 */
const warned = new Set()
const Button = ({
  children,
  variant,
  size = 'md',
  iconLeft,
  iconRight,
  iconLeftHover,
  iconRightHover,
  iconOnly,
  iconOnlyHover,
  radius = 'sm',
  narrow = false,
  animateIcon = false,
  quiet = false,
  iconSize,
  iconGap,
  href,
  onClick,
  className = '',
  style = {},
  type = 'button',
  disabled = false,
  selected = false,
  iconComponent,
  pressed,
  tone = 'default',
  kbd,
  glyph,
  keepFocus = false,
  accent,
  muted = false,
  ...props
}) => {
  if (accent === 'secondary') props['data-accent'] = accent
  const inTip = useContext(InTooltip)
  if (variant === 'bare') {
    return <button type={type} onClick={onClick} disabled={disabled} className={`kol-menu-btn kol-menu-btn--bare ${className}`.trim()} style={style} {...props}>{children}</button>
  }
  const resolvedIconSize = iconSize ?? glyphSize(size, Boolean(iconOnly))
  const themeIcon = `var(--kol-btn-icon, var(--kol-glyph-${iconOnly ? 'solo' : 'adj'}-${size}, ${resolvedIconSize}px))`
  const glyphBox = iconSize != null ? iconSize : themeIcon

  const resolvedVariant = variant === 'control' ? 'ghost' : variant

  if (import.meta.env.DEV && VARIANT_TONE[variant] && !warned.has(variant)) {
    warned.add(variant)
    console.warn(`Button: variant="${variant}" is deprecated — use tone="${VARIANT_TONE[variant]}"`)
  }
  const KNOWN = ['primary', 'secondary', 'accent', 'outline', 'ghost', 'nav', 'tab', 'tab-filled', 'danger', 'grey', 'field']
  const known = !resolvedVariant || KNOWN.includes(resolvedVariant)
  if (!known && import.meta.env.DEV) console.warn(`Button: unknown variant "${resolvedVariant}" — rendering the inherited tone (primary)`)
  const variantClass = resolvedVariant && known ? `kol-btn-${resolvedVariant}` : ''

  const sizeClass = size === 'sm' ? 'kol-btn-sm' : size === 'xs' ? 'kol-btn-xs' : size === 'lg' ? 'kol-btn-lg' : 'kol-btn-md'

  const animateClass = animateIcon ? 'kol-btn-animate' : ''
  const isPressed     = pressed !== undefined ? pressed : selected
  const quietClass    = quiet && !isPressed ? 'kol-btn-quiet' : ''
  const pressedClass  = isPressed ? 'kol-btn-pressed' : ''

  const iconOnlyClass = iconOnly ? 'kol-btn-icon' : ''

  const radiusClass   = radius === 'full' ? 'kol-btn-radius-full' : ''
  const toneCls       = tone === 'danger' || tone === 'accent' ? `kol-btn-${tone}` : toneClass(tone)
  const isField = resolvedVariant === 'field'
  const mutedClass = isField && muted ? 'kol-btn-muted' : ''
  const combinedClass = `kol-btn ${variantClass} ${mutedClass} ${sizeClass} ${animateClass} ${quietClass} ${pressedClass} ${iconOnlyClass} ${radiusClass} ${narrow ? 'kol-btn-narrow' : ''} ${toneCls} ${className}`.trim().replace(/\s+/g, ' ')

  const renderIcon = (iconName, iconHoverName) => {
    if (!iconName && !iconHoverName) return null

    if (isValidElement(iconComponent)) return iconComponent
    const IconCmp = iconComponent || IconLoader
    const own = !iconComponent
    const chev = own && iconSize == null && iconName?.startsWith('chevron-')
    const s = !own ? resolvedIconSize : chev ? 'var(--kol-btn-chevron, 12px)' : glyphBox
    const cls = own ? `kol-btn-svg${chev ? ' kol-btn-chevron' : ''}` : undefined

    if (!iconHoverName) {
      return <IconCmp name={iconName} size={s} className={cls} />
    }

    return (
      <span className="kol-icon-swap-container" style={{ position: 'relative', display: 'inline-flex', width: s, height: s, overflow: 'hidden' }}>
        <IconCmp
          name={iconName}
          size={s}
          className={`kol-icon-default ${cls ?? ''}`.trim()}
          style={{ position: 'absolute' }}
        />
        <IconCmp
          name={iconHoverName}
          size={s}
          className={`kol-icon-hover ${cls ?? ''}`.trim()}
          style={{ position: 'absolute' }}
        />
      </span>
    )
  }

  const cap = kbd != null && (
    typeof kbd === 'string' && kbd.startsWith('⌘')
      ? <Kbd size="sm" icon="command" className="kol-btn-kbd">{kbd.slice(1)}</Kbd>
      : <Kbd size="sm" className="kol-btn-kbd">{kbd}</Kbd>
  )

  const renderContent = () => {
    if (iconOnly) {
      return children ?? renderIcon(iconOnly, iconOnlyHover)
    }

    const tail = glyph != null && <span className="kol-btn-glyph">{glyph}</span>

    const fieldLead = isField && !iconLeft && !iconLeftHover && isValidElement(iconComponent)
    if (iconLeft || iconRight || iconLeftHover || iconRightHover || tail || fieldLead) {
      return (
        <span className="flex min-w-0 items-center" style={{ gap: iconGap ?? 'var(--kol-btn-gap, 8px)' }}>
          {fieldLead ? <span className="inline-flex shrink-0">{iconComponent}</span> : (iconLeft || iconLeftHover) && renderIcon(iconLeft, iconLeftHover)}
          {isField ? <span className="min-w-0 truncate">{children}</span> : children}
          {(iconRight || iconRightHover) && renderIcon(iconRight, iconRightHover)}
          {tail}
          {cap}
        </span>
      )
    }

    if (isField) return <span className="min-w-0 truncate">{children}</span>
    return cap ? <>{children}{cap}</> : children
  }

  const mergedStyle = style
  const onMouseDown = keepFocus ? (e) => { e.preventDefault(); props.onMouseDown?.(e) } : props.onMouseDown
  const tip = iconOnly && !inTip && props['aria-label'] && props['aria-hidden'] == null ? props['aria-label'] : null

  const el = onClick || !href ? (
    <button
      onClick={onClick}
      type={type}
      className={combinedClass}
      style={mergedStyle}
      disabled={disabled}
      aria-pressed={pressed !== undefined ? pressed : (selected ? true : undefined)}
      aria-label={iconOnly ? (props['aria-label'] || 'Button') : undefined}
      {...props}
      onMouseDown={onMouseDown}
    >
      {renderContent()}
    </button>
  ) : (
    <a
      href={href}
      className={combinedClass}
      style={mergedStyle}
      aria-label={iconOnly ? (props['aria-label'] || 'Link') : undefined}
      {...props}
      onMouseDown={onMouseDown}
    >
      {renderContent()}
    </a>
  )
  return tip ? <Tooltip asChild label={tip}>{el}</Tooltip> : el
}

export default Button
