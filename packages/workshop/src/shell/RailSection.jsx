import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconLoader, NavRow } from '@kolkrabbi/kol-component'

/**
 * RailSection — THE rail ladder. One component owns every rail header, at
 * every step, in both rails.
 *
 * WHY IT EXISTS (user ruling 2026-08-01). The rails already had a class per
 * step — `.shell-sidebar-toggle` (L1), `.shell-nav-group-header` (L2),
 * `.shell-nav-item` (L3) — and drifted anyway, because a class is vocabulary
 * and not grammar. Nothing declared the three a LADDER, and every affordance
 * that hangs off a step (the count, the collapse, the chevron) was hand-typed
 * at each call site. So the right rail put its count on L1 and the left rail
 * put its count on L2, and the user had to catch it in a screenshot.
 *
 * L3 is the proof of the fix: it is the only step a component already owned
 * (`DocsToc`), and it is the only step that never drifted.
 *
 * THE LADDER
 *
 *   L1  section  `.shell-sidebar-toggle` + kol-doc-eyebrow    quiet, state glyph at the end
 *   L2  group    `.shell-nav-group-header` + kol-mono-14      louder, chevron
 *
 * L2 carries NO color class: `.shell-nav-group-header` owns weight 500 and
 * `--kol-fg-shout` itself (user ruling 2026-08-01). It used to carry
 * `text-body` — a utility that resolved to nothing at the time, and would now
 * fight the rule for the same property. One owner.
 *   L3  row      `.shell-nav-item` + kol-mono-14              leaf, DocsToc/links
 *
 * THE RULES THIS COMPONENT ENFORCES BY CONSTRUCTION
 *
 *   - A step's class is chosen here, never at the call site. Same step in
 *     either rail is literally the same string.
 *   - The COUNT is placed by the step, not by the caller. You cannot put it in
 *     the wrong place because you never write the span.
 *   - L1 SAYS WHETHER IT IS FOLDED (2026-09-28, reversing the 2026-08-01 "no
 *     chevron at L1"): a collapsed eyebrow read as an EMPTY category — "it just
 *     has an interaction, but no states or indicator of folded content". The
 *     state glyph sits at the row's END (the eyebrow's text keeps the rail's
 *     left edge), and a collapsed L1 shows how much it is hiding. L2 keeps its
 *     leading chevron: the step where a caret means "there is a subtree here".
 *   - The box (padding + margin) belongs to the step class alone. Nothing here
 *     sets y-spacing inline; see the eyebrow-box law in kol-components-workshop.css.
 *
 * `pnpm validate:rails` R4 asserts that rail headers come from here.
 *
 * @param {1|2}      level        which step. L3 rows are links, not sections.
 * @param {string}   label        header text, rendered verbatim (casing is authored)
 * @param {number}   [count]      leaf rows this section contains — L1 counts the
 *                                whole subtree, L2 counts its own children
 * @param {string}   [to]         L2: make the LABEL a link (the rest of the row
 *                                still toggles). Non-collapsible steps: the whole
 *                                row is the link. Ignored on a collapsible L1 —
 *                                the eyebrow is a pure two-way toggle (2026-08-09)
 * @param {boolean}  [collapsible=true]  false → a static header, no toggle, no aria
 * @param {boolean}  [collapsed]  controlled state; omit for uncontrolled
 * @param {Function} [onToggle]   required when `collapsed` is passed
 * @param {boolean}  [defaultCollapsed=false]  uncontrolled initial state
 * @param {Function} [onNavigate] click hook on the label link (close a drawer, etc.)
 * @param {IconLoader}     [icon]       the chevron renderer, injected — the shell package
 *                                must not reach into kol-component from here
 */
export default function RailSection({
  level = 1,
  label,
  count,
  to,
  collapsible = true,
  collapsed,
  onToggle,
  defaultCollapsed = false,
  onNavigate,
  icon: IconComponent = IconLoader,
  glyph,
  children,
}) {
  const [internal, setInternal] = useState(defaultCollapsed)
  const isControlled = collapsed !== undefined
  const isCollapsed = isControlled ? collapsed : internal
  const toggle = isControlled ? onToggle : () => setInternal((c) => !c)

  const headerClass = 'shell-rail-label kol-ui-label'

  const staticClass = 'shell-rail-label kol-ui-label'

  const chevron = level === 2 && collapsible && IconComponent ? (
    <IconComponent
      name="chevron-right"
      size="var(--kol-app-chev-sm)"
      className={`shrink-0 transition-transform ${isCollapsed ? '' : 'rotate-90'}`}
    />
  ) : null

  const hasCount = count !== undefined && count !== null
  const countNode = level === 2 && hasCount
    ? count
    : level === 1 && collapsible && isCollapsed && hasCount
      ? <span className="text-subtle">({count})</span>
      : null
  const l1State = null

  const labelNode = to ? (
    <Link
      to={to}
      className="truncate"
      onClick={(e) => {
        e.stopPropagation()
        if (onNavigate) onNavigate(e)
      }}
    >
      {label}
    </Link>
  ) : (
    <span className="truncate">{label}</span>
  )

  const inner = (
    <>
      <span className="flex items-center gap-2 min-w-0">
        {glyph}
        {labelNode}
      </span>
      <span className="flex items-center gap-2 shrink-0">
        {countNode}
        {chevron}
        {l1State}
      </span>
    </>
  )

  if (level === 2) {
    if (!collapsible && to) return <NavRow href={to} linkComponent={Link} icon={glyph} label={label} count={hasCount ? count : undefined} onClick={onNavigate} />
    return (
      <div>
        <div className="shell-rail-group">
          <NavRow as="div" role={collapsible ? 'button' : undefined} tabIndex={collapsible ? 0 : undefined} aria-expanded={collapsible ? !isCollapsed : undefined}
            icon={glyph} label={labelNode} count={hasCount ? count : undefined} trailing={chevron} className={collapsible ? 'cursor-pointer' : ''}
            onClick={collapsible ? toggle : undefined}
            onKeyDown={collapsible ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (toggle) toggle() } } : undefined} />
        </div>
        {!isCollapsed && children}
      </div>
    )
  }

  if (!collapsible) {
    if (to) {
      return (
        <Link to={to} className={staticClass} onClick={onNavigate}>
          <span className="flex items-center gap-2">
            {label}
          </span>
          {countNode}
        </Link>
      )
    }
    return (
      <div>
        <div className={staticClass}>{inner}</div>
        {children}
      </div>
    )
  }

  return (
    <div>
      <div
        className={headerClass}
        role="button"
        tabIndex={0}
        aria-expanded={!isCollapsed}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (toggle) toggle() }
        }}
      >
        {inner}
      </div>
      {!isCollapsed && children}
    </div>
  )
}
