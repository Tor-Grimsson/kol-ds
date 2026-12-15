import Tag from './Tag.jsx'

/**
 * Pill — A static label chip. the STATIC chip: a label, category, or status word. Not clickable.
 *
 * The chip family, so the right one gets reached for (documented at source,
 * 2026-07-30):
 *   Pill  — static label. No states, no handlers. THIS component.
 *   Tag   — interactive/filterable. Its active/onClick/onRemove states are the
 *           whole point; a Tag with no handler is a Pill wearing the wrong name.
 *   Badge — system status or a count.
 *
 * ONE BUILD (plan-2026-12-13-pill-on-the-system): a Pill is a Tag with no handler and no `#`, so its face, fill,
 * corner and height are Tag's, and a Style reaches them through Tag's variables. Its label is drawn as typed
 * (`--kol-tag-case: none`): Tag uppercases on Default, a Pill's label is authored. The old `pill-*` build is in
 * _local/retired/202-pill-own-build/.
 *
 * Defaults follow the standing laws: `primary` (the grey fill; nothing defaults
 * to outline — outline needs a stated reason) and `sm` (chip law).
 *
 * @param {Object} props
 * @param {string} props.children - Text content of the pill
 * @param {string} props.variant - Visual variant: 'primary' | 'secondary' | 'inverse' (deprecated aliases: 'subtle' → primary, 'outline' → secondary) (default: 'primary')
 * @param {string} props.size - Size variant: 'sm' | 'md' | 'lg' (default: 'sm')
 * @param {string} props.className - Additional classes for customization
 */
const ALIASES = { subtle: 'primary', outline: 'secondary' }

const Pill = ({ children, variant = 'primary', size = 'sm', className = '' }) => (
  <Tag variant={ALIASES[variant] ?? variant} size={size} hash={false} className={className} style={{ '--kol-tag-case': 'none' }}>
    {children}
  </Tag>
)

export default Pill
