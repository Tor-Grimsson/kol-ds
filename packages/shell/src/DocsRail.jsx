import { useEffect, useRef, useState } from 'react'
import { Input, Kbd, NavRow, Rail } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: organism — a docs site's left rail: a filter over sections of counted, folding groups of pages */

/**
 * DocsRail — A docs site's left rail. The `left` of `ReaderPage` for a docs site (plan-2026-12-08-ds-owns-the-ui 3.1),
 * lifted from kol-fxr's (`src/docs/Rails.jsx` LeftRail, read 2026-12-09): a filter on top (focused by "/" or ⌘K), then
 * each section's groups as a row with an icon, a count and a chevron, folded but for the open page's. Typing in the
 * filter opens every group that still has a page. The open page's row is scrolled into view when it changes and when the
 * rail comes into sight (ReaderPage's Overlay under 1024 opening). A group's first page with `isIndex` reads Overview.
 *
 * @param {Array}    sections   `[{ label, groups: [{ slug, title, icon, pages: [{ href, title, description, isIndex }] }] }]`
 * @param {string}   [current]  the open page's `href`
 * @param {Function} [linkComponent]  a router's Link (NavRow's)
 * @param {Function} [onPick]   a page row was pressed (close an Overlay the rail sits in)
 * @param {Object}   [filterRef]  a ref onto the filter field, for a host that focuses it (its own search key)
 * @param {string}   [className]
 */
export default function DocsRail({ sections = [], current, linkComponent, onPick, filterRef, className = '' }) {
  const [q, setQ] = useState('')
  const [shut, setShut] = useState({})
  const own = useRef(null)
  const filter = filterRef ?? own
  const list = useRef(null)
  const term = q.trim().toLowerCase()
  /* the open page's row into view (fxr's LeftRail 49-54): on a new page, and when the rail goes from hidden to seen */
  useEffect(() => {
    const box = list.current?.closest('[data-rail-body]')
    if (!box) return
    const reveal = () => {
      const el = box.querySelector('[aria-current="page"]')
      if (!el || !box.clientHeight) return
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop, view = box.scrollTop
      if (top < view + 64 || top > view + box.clientHeight - 64) box.scrollTop = top - box.clientHeight / 3
    }
    reveal()
    let h = box.clientHeight
    const ro = new ResizeObserver(() => { if (!h && box.clientHeight) reveal(); h = box.clientHeight })
    ro.observe(box)
    return () => ro.disconnect()
  }, [current])
  useEffect(() => {
    const f = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); filter.current?.focus() }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [])
  const shown = (g) => (term ? g.pages.filter((p) => `${p.title} ${p.description ?? ''}`.toLowerCase().includes(term)) : g.pages)
  const any = sections.some((s) => s.groups.some((g) => shown(g).length))
  return (
    <Rail mode="docked" side="left" aria-label="Docs" className={`[--kol-rail-docked-w:var(--kol-docs-rail-w)] ${className}`.trim()}>
      <div className="sticky top-0 z-10 px-2 pb-2 pt-3">
        <Input ref={filter} size="md" iconLeft="filter" aria-label="Filter" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && (setQ(''), e.currentTarget.blur())} slotRight={<Kbd size="sm">/</Kbd>} className="w-full" />
      </div>
      {!any && <p className="kol-ui-help px-4 text-oq-64">Nothing matches.</p>}
      <div ref={list} className="flex flex-col gap-1 px-2 pb-3">
        {sections.map((s) => (
          <div key={s.label} className="flex flex-col">
            <p className="kol-ui-help px-2 pb-1 pt-4 text-oq-64">{s.label}</p>
            {s.groups.map((g) => {
              const pages = shown(g)
              if (term && !pages.length) return null
              const open = term ? true : shut[g.slug] === undefined ? g.pages.some((p) => p.href === current) : !shut[g.slug]
              return (
                <div key={g.slug}>
                  <NavRow icon={g.icon} label={g.title} count={pages.length} aria-expanded={open} onClick={() => setShut({ ...shut, [g.slug]: open })}
                    trailing={<IconLoader name={open ? 'chevron-down' : 'chevron-right'} size={16} />} />
                  {open && (
                    <ul className="m-0 flex list-none flex-col p-0 pl-6">
                      {pages.map((p) => (
                        <li key={p.href}><NavRow href={p.href} linkComponent={linkComponent} label={p.isIndex && p === g.pages[0] ? 'Overview' : p.title} selected={p.href === current} onClick={onPick} /></li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </Rail>
  )
}
