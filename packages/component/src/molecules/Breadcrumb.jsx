/* taxonomy-ok: molecule — a nav of crumbs, each but the last a button */

/**
 * Breadcrumb — The path to the page as crumbs. Where the page is (float-everything W9 row 136, 2026-11-04): the crumbs with a slash between; a crumb with
 * `onPress` is a button, the last is the page (`aria-current="page"`). The root crumb (the app) at the emphasis ink,
 * every crumb after it and the slashes at oq-48 (plan-2026-11-05-float-editor W1.3, his frame 19:10911 "FXR / Editor /
 * Still in motion"; was oq-64 throughout, in the timecode role). The exploration's `Breadcrumb and disclosure` (style-float--kol-ds-ui 9:1579).
 *
 * ITS LOOK A THEME MAY SET (BreadcrumbPart, kol-fxr 2026-12-03: fxr's media picker and Library path): the type, the gap, the
 * inks of the crumbs, the root, the page and the hover are `--kol-breadcrumb-*` (kol-theme `.kol-breadcrumb`), unset the
 * float hint type and the inks above; kolbox sets the UI text, 4 apart, every crumb and slash oq-64, the page and the
 * hover the ink. Crumbs before the page give way first when the row is narrow; the accent's 1px focus line.
 *
 * @param {Array} items  `[{ label, onPress? }]` or strings, root first
 * @param {string} [aria-label='Breadcrumb']  the nav's name
 * @param {'sm'|'lg'} [size='sm']  `lg` the browser top bar's path (BreadcrumbTopBarSize, kol-fxr 2026-12-03): its own type and gap
 *   (`--kol-breadcrumb-lg-*`; kolbox 13 / 22 at 450, 16 apart); `sm` as before (kolbox the UI text, 4 apart)
 * @param {string} className
 *
 * Lives in kol-component since 2026-12-03 (user ruling: a control, not a frame; kol-fxr imports kol-component alone);
 * kol-shell re-exports it.
 */
export default function Breadcrumb({ items = [], size = 'sm', className = '', 'aria-label': ariaLabel = 'Breadcrumb' }) {
  return (
    <nav aria-label={ariaLabel} className={`kol-breadcrumb${size === 'lg' ? ' kol-breadcrumb--lg' : ''} flex min-w-0 items-center ${className}`.trim()}>
      {items.map((raw, i) => {
        const it = typeof raw === 'string' ? { label: raw } : raw
        const last = i === items.length - 1
        const role = `${i === 0 ? ' kol-breadcrumb-root' : ''}${last ? ' kol-breadcrumb-page' : ''}`
        return (
          <span key={i} className={`kol-breadcrumb-crumb inline-flex min-w-0 items-center${last ? ' shrink-0 max-w-full' : ''}`}>
            {it.onPress && !last
              ? <button type="button" onClick={it.onPress} className={`kol-breadcrumb-step${role} min-w-0 truncate bg-transparent border-0 p-0 cursor-pointer font-[inherit] text-[length:inherit] outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-[var(--kol-accent-primary)]`}>{it.label}</button>
              : <span aria-current={last ? 'page' : undefined} className={`min-w-0 truncate${role}`}>{it.label}</span>}
            {!last && <span aria-hidden="true" className="kol-breadcrumb-slash shrink-0">/</span>}
          </span>
        )
      })}
    </nav>
  )
}
