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
 * @param {'accent'|'danger'|'nav'|'tab'|'tab-filled'|'bare'|'field'} props.variant - `field` (kol-fxr's paint, effect and style rows, 2026-12-03) is a button that looks like a field and opens a popover: left-aligned, fills its cell, the label truncates, an `iconComponent` node is its leading swatch; `pressed` (or `aria-expanded`) draws a 1px accent line inside. `bare` is a pressable surface with no button chrome (a tile, a bar row — the caller draws it). The intent; the GROUND is `tone`. `tab` is the tab chip (2026-10-02): quiet text at rest, a soft filled chip while `pressed`. `tab-filled` (2026-10-29) shows its chip at rest (oq-04), brighter on hover (oq-08) and brightest selected (oq-16). `primary · secondary · outline · ghost · grey · control` are deprecated aliases of tones (2026-10-01, on the retirement ledger): pass `tone` — `secondary` is `tone="inverted"`, `control` is `tone="ghost"`, the rest keep their name. Visual variant. UNSET (the default) inherits the tone of the nearest `kol-tone-*` wrapper, else renders primary; the five ground variants are aliases of `tone`. `danger` is the destructive treatment (--ui-error fill); `nav` is the chrome rung — transparent, oq-64 ink, one step brighter than `ghost`; `control` is an alias for `ghost` (legacy call-sites).
 * @param {'xs'|'sm'|'md'|'lg'} props.size - Button size (default: 'md'); xs is the panel rung (ControlsXsRung, 2026-09-01) — kol-mono-8 in a 22px shell (20 icon-only), opt-in by prop
 * @param {string} props.iconLeft - Icon name to display on the left
 * @param {string} props.iconRight - Icon name to display on the right
 * @param {string} props.iconLeftHover - Icon to show on hover (left position)
 * @param {string} props.iconRightHover - Icon to show on hover (right position)
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'grey'|'sunken'} props.tone - the ground (`secondary` = the page surface, `inverted` = the text color as fill — what `variant="secondary"` paints) (tone-is-the-ground-axis, 2026-09-03) — wins over `variant` on the same element; unset = inherit the wrapper's. `sunken` = the control set's dark well + fg-96 ink (ControlToneSunken); `inverse` aliased
 * @param {string} props.iconOnly - Icon name for icon-only button
 * @param {string} props.iconOnlyHover - Icon to show on hover (icon-only)
 * @param {boolean} props.animateIcon - Disable default hover states to focus on icon animation
 * @param {boolean} props.quiet - Dimmed at rest, brightens on hover; stays dimmed when disabled. For secondary icon-only chrome.
 * @param {number} props.iconSize - Size of the icon in pixels (default: auto by size — SOLO when iconOnly, ADJACENT otherwise)
 * @param {boolean} props.narrow - a labelled button 8 in at the sides (`--kol-btn-px-narrow`) instead of its rung's padding: Figma's file browser at lg, 32 tall and 8 in (ButtonIconOnlyOutlineKolbox follow-up, kol-fxr 2026-12-03); folio's lg keeps 12, so both ship.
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
 * kolbox's (one size, 24 high, 12 in, radius 4, 11 / 16). `variant="kolbox"` and `variant="folio"` are accepted and do
 * nothing (their branches went to `_tmp/2026-11-29-one-set-fold/`). An icon-only button with an `aria-label` names itself
 * in a Tooltip unless it already sits in one, and carries a hover layer (`::before`) that a theme may draw bigger than
 * its box (kolbox: a 24 fill around a caller's 16 box); `children` stand in for a glyph that is not an icon.
 * @param {'kolbox'|'folio'} props.variant - also `kolbox` and `folio`: accepted and nothing (1.4; on the retirement ledger), the theme draws the look
 * @param {ReactNode} props.glyph - a character after the label (`+`, `⌄`, `→`), `.kol-btn-glyph` (Folio's page actions)
 * @param {boolean} props.keepFocus - a press does not take the focus (`mousedown` is prevented), so an editor's selection stays (Folio's tools)
 * @param {'primary'|'secondary'} [props.accent='primary'] - which of the theme's two accents the part draws (KolboxAccentBlueAndSecondary, 2026-11-28): `secondary` stamps `data-accent="secondary"`, which points every primary accent token at the secondary's on the part and inside it (kol-theme kol-color.css). A theme with no secondary draws its primary.
 * @param {boolean} [props.muted=false] - `variant="field"`'s off look (a hidden paint): the label in oq-64
 * @param {string} props.kbd - a key cap after the label, inside the button (float-everything W2 row 12, 2026-11-04): `Kbd size="sm"`, a leading ⌘ drawn as the `command` icon.
 */
const warned = new Set()
/* the old theme words in `variant`: accepted, nothing (1.4, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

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
  /* an icon-only button names itself in a tooltip unless it already sits in one */
  const inTip = useContext(InTooltip)
  /* `variant="bare"` (MetricRebuild, 2026-10-31): a pressable SURFACE — a stat tile, a bar row, a column head — that
   * draws itself. No kol-btn chrome (ground, size, type, radius); the button keeps its type, the KOL focus ring
   * (`kol-menu-btn`, as MenuItem's rows) and `disabled`;
   * `kol-menu-btn--bare` keeps it out of the touch rung, so its type holds on every pointer. For a control that looks like a button, use any other variant. */
  if (variant === 'bare') {
    return <button type={type} onClick={onClick} disabled={disabled} className={`kol-menu-btn kol-menu-btn--bare ${className}`.trim()} style={style} {...props}>{children}</button>
  }
  // Two ladders, split on whether a label sits beside the glyph. An icon-only
  // button is a solo glyph in a pinned square, so it takes SOLO (16/20/24) —
  // it took the text-adjacent ladder until component 0.20.0, which put a 14px
  // glyph in a 28px square at `sm`. `iconSize` still overrides either; unset, the
  // theme may set one size for every rung (`--kol-btn-icon`, kolbox 16).
  const resolvedIconSize = iconSize ?? glyphSize(size, Boolean(iconOnly))
  /* a theme may give the lg icon-only glyph its own size (`--kol-btn-icon-solo-lg`, kolbox 20 in its 32 square) */
  const themeIcon = iconOnly && size === 'lg' ? `var(--kol-btn-icon-solo-lg, var(--kol-btn-icon, ${resolvedIconSize}px))` : `var(--kol-btn-icon, ${resolvedIconSize}px)`
  const glyphBox = iconSize != null ? iconSize : themeIcon

  // `control` is a legacy alias for `ghost` (kept so web call-sites passing
  // variant="control" keep working post-migration). The theme words are nothing.
  const resolvedVariant = variant === 'control' ? 'ghost' : THEME_WORDS.includes(variant) ? undefined : variant

  /* THE GROUND IS A TONE (tone-is-the-ground-axis, 2026-09-03). No variant →
   * NO class: the button paints from the `--kol-tone-*` properties it inherits
   * from a toned wrapper, else the theme's primary fallback — that is how a
   * set gets its tone "already set". An explicit variant stamps its class,
   * which is an alias of the tone (primary · secondary · outline · ghost ·
   * grey) or its own bundle (nav · danger · accent); `nav` is ghost's chrome
   * rung, oq-80 ink + aria-current — it had lived in the theme with no
   * component able to emit it, the direct cause of the four-container header. */
  /* An UNKNOWN variant is a typo, not a request for the inverted fill — it fell back to
   * `kol-btn-secondary` (the text color as fill) until 2026-09-29, so a misspelt variant
   * shipped inverted. It now stamps nothing, like an unset variant: the wrapper's tone,
   * else primary — and says so in dev. */
  /* the six tone-duplicates still render exactly as they did — an alias gains nothing and loses
   * nothing — and say once in dev what replaces them */
  if (import.meta.env.DEV && VARIANT_TONE[variant] && !warned.has(variant)) {
    warned.add(variant)
    console.warn(`Button: variant="${variant}" is deprecated — use tone="${VARIANT_TONE[variant]}"`)
  }
  const KNOWN = ['primary', 'secondary', 'accent', 'outline', 'ghost', 'nav', 'tab', 'tab-filled', 'danger', 'grey', 'field']
  const known = !resolvedVariant || KNOWN.includes(resolvedVariant)
  if (!known && import.meta.env.DEV) console.warn(`Button: unknown variant "${resolvedVariant}" — rendering the inherited tone (primary)`)
  const variantClass = resolvedVariant && known ? `kol-btn-${resolvedVariant}` : ''

  // Size class — the padding AND the type live in its own rule (ARCHITECTURE §5; the `kol-mono-*` utility it carried
  // until 1.4 could not be themed): xs mono 8, sm 12, md 14, lg 16 unless the theme sets `--kol-btn-*`.
  const sizeClass = size === 'sm' ? 'kol-btn-sm' : size === 'xs' ? 'kol-btn-xs' : size === 'lg' ? 'kol-btn-lg' : 'kol-btn-md'

  // Add kol-btn-animate class if animateIcon is true to disable default hover states
  const animateClass = animateIcon ? 'kol-btn-animate' : ''
  // `selected` is a legacy alias of `pressed` — both express the aria-pressed
  // toggle-on state and render through .kol-btn-pressed. (The old
  // .kol-btn-selected class never had a CSS rule, so `selected` was a no-op.)
  // Resolve to one flag so the quiet-drop and the pressed fill agree.
  const isPressed     = pressed !== undefined ? pressed : selected
  const quietClass    = quiet && !isPressed ? 'kol-btn-quiet' : ''
  const pressedClass  = isPressed ? 'kol-btn-pressed' : ''

  // .kol-btn-icon replaces the old iconOnly INLINE style — inline display
  // beat every consumer utility (lg:hidden could never hide the button).
  const iconOnlyClass = iconOnly ? 'kol-btn-icon' : ''

  // `sm` is the default and carries no class — it's on .kol-btn itself.
  // The rule for `full` is shared with .kol-icon-frame-radius-full, one
  // selector, so the two controls can never disagree on the value.
  const radiusClass   = radius === 'full' ? 'kol-btn-radius-full' : ''
  /* `tone="sunken"` (ControlToneSunken, 2026-08-28): the dark well + fg-96 ink of the control set, so an
   * icon-only button beside a sunken Dropdown is declared, not painted (kol-website hand-wrote the fill
   * AND guessed the ink — the secondary's dark ink vanished on the forced dark fill). Theme rules. */
  const toneCls       = tone === 'danger' ? 'kol-btn-danger' : toneClass(tone)
  const isField = resolvedVariant === 'field'
  const mutedClass = isField && muted ? 'kol-btn-muted' : ''
  const combinedClass = `kol-btn ${variantClass} ${mutedClass} ${sizeClass} ${animateClass} ${quietClass} ${pressedClass} ${iconOnlyClass} ${radiusClass} ${narrow ? 'kol-btn-narrow' : ''} ${toneCls} ${className}`.trim().replace(/\s+/g, ' ')

  // Render icon with optional hover state
  const renderIcon = (iconName, iconHoverName) => {
    if (!iconName && !iconHoverName) return null

    // Icon injection seam — a component type resolves names against a custom
    // registry (EditorIcon etc.); a pre-rendered node drops in verbatim.
    if (isValidElement(iconComponent)) return iconComponent
    const IconCmp = iconComponent || IconLoader
    /* your icons take the theme's size and line (`.kol-btn-svg`); a custom registry keeps the number it always got */
    const own = !iconComponent
    /* a chevron's box is the theme's own (`--kol-btn-chevron`, kolbox 12); unset, any glyph's */
    const chev = own && iconSize == null && iconName?.startsWith('chevron-')
    const s = !own ? resolvedIconSize : chev ? `var(--kol-btn-chevron, ${glyphBox})` : glyphBox
    const cls = own ? `kol-btn-svg${chev ? ' kol-btn-chevron' : ''}` : undefined

    // If no hover icon, render single icon
    if (!iconHoverName) {
      return <IconCmp name={iconName} size={s} className={cls} />
    }

    // Render both default and hover icons with positioning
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

  /* the key cap after the label (row 12): ⌘ is drawn, never typed — the Kbd's `command` glyph */
  const cap = kbd != null && (
    typeof kbd === 'string' && kbd.startsWith('⌘')
      ? <Kbd size="sm" icon="command" className="kol-btn-kbd">{kbd.slice(1)}</Kbd>
      : <Kbd size="sm" className="kol-btn-kbd">{kbd}</Kbd>
  )

  // Render content with icons
  const renderContent = () => {
    // Icon-only button
    if (iconOnly) {
      return children ?? renderIcon(iconOnly, iconOnlyHover)
    }

    /* the trailing glyph (Folio's page actions): a character after the label */
    const tail = glyph != null && <span className="kol-btn-glyph">{glyph}</span>

    // Button with icon(s) and text. Icons render directly as flex items —
    // wrapper spans (with the old -2px optical margins) sat the glyphs on
    // the span's text baseline instead of letting align-items center them
    // against the label.
    /* a field's leading node (a swatch) needs no icon name */
    const fieldLead = isField && !iconLeft && !iconLeftHover && isValidElement(iconComponent)
    if (iconLeft || iconRight || iconLeftHover || iconRightHover || tail || fieldLead) {
      return (
        /* min-w-0: a label that truncates can shrink inside a button its caller sizes; the glyphs never do (.kol-btn-svg) */
        <span className="flex min-w-0 items-center" style={{ gap: iconGap ?? 'var(--kol-btn-gap, 8px)' }}>
          {fieldLead ? <span className="inline-flex shrink-0">{iconComponent}</span> : (iconLeft || iconLeftHover) && renderIcon(iconLeft, iconLeftHover)}
          {isField ? <span className="min-w-0 truncate">{children}</span> : children}
          {(iconRight || iconRightHover) && renderIcon(iconRight, iconRightHover)}
          {tail}
          {cap}
        </span>
      )
    }

    // Text-only button
    if (isField) return <span className="min-w-0 truncate">{children}</span>
    return cap ? <>{children}{cap}</> : children
  }

  const mergedStyle = style
  /* `keepFocus`: the press keeps the focus where it was (the caller's own onMouseDown still runs) */
  const onMouseDown = keepFocus ? (e) => { e.preventDefault(); props.onMouseDown?.(e) } : props.onMouseDown
  /* the auto tooltip: an icon-only button with an `aria-label`, not already in a Tooltip, not hidden */
  const tip = iconOnly && !inTip && props['aria-label'] && props['aria-hidden'] == null ? props['aria-label'] : null

  // Render as button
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
    // Render as link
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
