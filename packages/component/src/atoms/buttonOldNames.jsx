import ButtonBase from './ButtonBase.jsx'
import RailFieldButton from './RailFieldButton.jsx'

const warned = new Set()
export const warnOnce = (key, text) => {
  if (!import.meta.env.DEV || warned.has(key)) return
  warned.add(key)
  console.warn(text)
}

const LOOKS = { link: 'text', disclosure: 'text', destructive: 'danger', nav: 'ghost', control: 'ghost' }
const TONES = { primary: 'primary', grey: 'primary', faint: 'primary', secondary: 'primary', sunken: 'primary', inverse: 'primary', inverted: 'inverse', outline: 'outline', ghost: 'ghost', danger: 'danger', accent: 'accent' }
const TABS = { tab: 'kol-btn-tab', 'tab-filled': 'kol-btn-tab-filled' }
const PARTS = { field: 'RailFieldButton', bare: 'ButtonBase', plain: 'ButtonBase' }

/** The look an old `tone` is now. */
export const lookOfTone = (part, tone) => {
  if (tone == null || tone === 'default') return undefined
  warnOnce(`${part}:tone:${tone}`, TONES[tone] ? `${part}: tone="${tone}" is now variant="${TONES[tone]}"` : `${part}: unknown tone "${tone}"`)
  return TONES[tone]
}

/** What an old name asks for: the look and classes of today's Button, and what is left of the props. */
export function fromOldNames({ variant, className, rest }) {
  const { kind, tone, muted, selected, pressed, quiet, narrow, ...props } = rest
  const asked = kind ?? variant
  const now = { variant: LOOKS[asked] ?? (TABS[asked] || PARTS[asked] ? undefined : variant), pressed, className, props, part: PARTS[asked], muted }
  const add = (cls) => { now.className = `${cls} ${now.className}`.trim() }
  if (LOOKS[asked]) warnOnce(`Button:${asked}`, `Button: "${asked}" is now variant="${LOOKS[asked]}"`)
  if (TABS[asked]) warnOnce(`Button:${asked}`, `Button: "${asked}" is the look of Toggle, ToggleGroup, TabsRow and MenuTrigger; use one of those`)
  if (PARTS[asked]) warnOnce(`Button:${asked}`, `Button: "${asked}" is now ${PARTS[asked]}`)
  if (asked === 'nav') add('kol-btn-nav')
  if (asked === 'bare') add('kol-menu-btn kol-menu-btn--bare')
  if (TABS[asked]) add(TABS[asked])
  const toned = lookOfTone('Button', tone)
  if (toned && !now.variant) now.variant = toned
  if (selected != null) {
    warnOnce('Button:selected', 'Button: selected is now a Toggle, or aria-expanded on a button that opens something')
    if (selected && pressed === undefined) now.pressed = true
  }
  if (pressed !== undefined && !now.part) warnOnce('Button:pressed', 'Button: pressed is now a Toggle, or aria-expanded on a button that opens something')
  if (now.pressed && !now.part) add('kol-btn-pressed')
  if (quiet) {
    warnOnce('Button:quiet', 'Button: quiet is now variant="ghost"')
    now.variant ??= 'ghost'
  }
  if (narrow) {
    warnOnce('Button:narrow', 'Button: narrow goes; the size sets the space at the sides')
    add('kol-btn-narrow')
  }
  return now
}

/** The part that took over an old kind of Button. */
export function OldPart({ part, muted, icon, iconSize, size, ...rest }) {
  return part === 'RailFieldButton'
    ? <RailFieldButton size={size} icon={icon} muted={muted} {...rest} />
    : <ButtonBase hover={false} icon={icon} iconSize={iconSize} aria-pressed={rest.pressed} {...rest} pressed={undefined} />
}
