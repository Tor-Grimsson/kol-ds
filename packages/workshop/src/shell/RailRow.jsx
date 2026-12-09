import { Link, useLocation } from 'react-router-dom'
import { NavRow } from '@kolkrabbi/kol-component'

/**
 * RailRow — THE L3 rail row. The ladder's bottom step, owned like the other two.
 *
 * WHY IT EXISTS (user ruling 2026-08-01). `.shell-nav-item` was a shared class
 * name and nothing more: every call site hand-wrote its own utility stack
 * around it, so ONE row idiom shipped as NINE different strings across five
 * files —
 *
 *   left tree      `shell-nav-item kol-mono-14 ${active ? … }`
 *   toc rows       `shell-nav-item block kol-mono-14 text-body transition-colors
 *                   focus-visible:ring-focus hover:text-emphasis`
 *   related rows   the same minus the focus ring
 *   quick actions  `shell-nav-item flex items-center gap-2 …`
 *
 * — and their containers disagreed too (`space-y-0` against `space-y-4` for the
 * same list). R1/R2 lock the TYPE class; nothing locked the stack. That is the
 * eyebrow-box failure exactly, one step further down, which is why the rails
 * kept drifting after RailSection fixed L1 and L2.
 *
 * The look now lives in `.shell-nav-item` (layout, color, hover, focus,
 * active); this component owns the markup. `validate:rails` R4 fails a
 * hand-written `shell-nav-item` anywhere but here.
 *
 * ACTIVE IS BOTH RAILS' (user ruling 2026-08-01). The left tree highlighted the
 * current page and the right rail highlighted nothing — same step, one state.
 * `NavLink` drives it for routes; `active` drives it for hash links and
 * buttons, which react-router cannot resolve.
 *
 * @param {string}   [to]       route → NavLink, active resolved by the router. A `to` carrying a `#` is a
 *                              SECTION of a page (2026-10-01): the router would light every section of
 *                              the open page at once, so it is a plain Link and `active` decides
 * @param {string}   [href]     plain anchor (hash links: on-this-page); an `http(s)` href opens a new tab
 * @param {Function} [onClick]  no `to`/`href` → a <button>
 * @param {boolean}  [active]   forced active state (hash links, buttons)
 * @param {node}     [icon]     leading glyph
 * @param {node}     [trailing] pushed right — a count, a doc number
 * @param {boolean}  [sub]      nested depth (h3 under h2)
 */

/* THE ROW IS KOL'S NavRow (plan-2026-12-08-ds-owns-the-ui 5.2, 2026-12-09). It used to assemble its own class string
 * (`shell-nav-item kol-mono-14`), so the rail's look was painted on per skin. This part keeps what is its own: which
 * element the row is, and which row is the open page (`NavLink`'s exact match, read here from the location). */
export default function RailRow({ to, href, onClick, active = false, icon, trailing, sub = false, onNavigate, children, className = '' }) {
  const { pathname } = useLocation()
  const clean = (p) => p.replace(/\/$/, '') || '/'
  const selected = active || (!!to && !to.includes('#') && clean(pathname) === clean(to.split('?')[0]))
  const cls = `shell-rail-row ${sub ? 'pl-6!' : ''} ${className}`.trim()
  if (to) return <NavRow href={to} linkComponent={Link} icon={icon} label={children} count={trailing} selected={selected} onClick={onNavigate} className={cls} />
  if (href) {
    /* a link that leaves the site opens a new tab, as the body's do (render-tokens, 2026-10-02);
       hash and same-site links stay in it (2026-10-05, kol-website) */
    const external = /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noreferrer' } : null
    return <NavRow href={href} icon={icon} label={children} count={trailing} selected={active} onClick={onNavigate} className={cls} {...external} />
  }
  return <NavRow icon={icon} label={children} count={trailing} selected={active} onClick={onClick} className={cls} />
}
