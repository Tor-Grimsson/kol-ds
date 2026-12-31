import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Input, Kbd, NavGroup, NavRow, Rail } from '@kolkrabbi/kol-component'
import { sectionsWith } from './DocsPlaces.jsx'

/* taxonomy-ok: organism, a docs site's left rail: a filter over sections of counted, folding groups of pages */

/**
 * DocsRail: A docs site's left rail. The filter stands at its head and stays while the pages scroll: it leaves the pages
 * whose title or description holds the text, their groups open. "/" and ⌘K go to it, Enter opens the first page left,
 * Escape clears it. Under it each section's groups are a `NavGroup` with an icon and a count, shut but for the open
 * page's. The open page's row is scrolled into view when it changes and when the rail comes into sight. A group's first
 * page with `isIndex` reads Overview. `DocsSite` draws it.
 *
 * @param {Array}    sections   `[{ label, groups: [{ slug, title, icon, pages: [{ href, title, description, isIndex }] }] }]`
 * @param {string}   [current]  the open page's `href`
 * @param {Function} [linkComponent]  a router's Link (NavRow's)
 * @param {Function} [onPick]   a page row was pressed (close an Overlay the rail sits in)
 * @param {Object}   [filterRef]  a ref given `{ focus() }`, which goes to the filter, for a host with its own search field
 * @param {boolean}  [commandKey=true]  ⌘K goes to the filter as `/` does; false in an app whose ⌘K is its own search
 * @param {ReactNode} [footer]  a row that stays at the rail's foot; the Rail draws its line and its room
 * @param {string}   [className]
 */
export default function DocsRail({ sections = [], current, linkComponent, onPick, filterRef, commandKey = true, footer, className = '' }) {
  const [q, setQ] = useState('')
  const [shut, setShut] = useState({})
  const list = useRef(null)
  const term = q.trim().toLowerCase()
  const focus = () => list.current?.querySelector('input')?.focus()
  useImperativeHandle(filterRef, () => ({ focus }), [])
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
      const command = (e.metaKey || e.ctrlKey) && commandKey && e.key.toLowerCase() === 'k'
      if (command || (e.key === '/' && !e.metaKey && !e.ctrlKey && !typing)) { e.preventDefault(); focus() }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [commandKey])
  const shown = sectionsWith(sections, term)
  const pick = () => { setQ(''); onPick?.() }
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && term) list.current.querySelector('[data-doc-href]')?.click()
    else if (e.key === 'Escape') { setQ(''); e.currentTarget.blur() }
  }
  const isOpen = (g) => !!term || (shut[g.slug] === undefined ? g.pages.some((p) => p.href === current) : !shut[g.slug])
  return (
    <Rail mode="docked" side="left" aria-label="Docs" footer={footer} className={`bg-surface-primary! mobile:before:hidden [--kol-rail-docked-w:var(--kol-docs-rail-w)] ${className}`.trim()}>
      <div ref={list}>
        <div className="sticky top-0 z-1 bg-surface-primary p-4">
          <Input size="sm" iconLeft="filter" aria-label="Filter" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKeyDown} slotRight={<Kbd size="sm">/</Kbd>} className="w-full" />
        </div>
        <div className="flex flex-col gap-6 px-4 pb-10">
          {shown.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <p className="kol-ui-help flex h-8 items-center px-2 text-oq-64">{s.label}</p>
              {s.groups.map((g) => (
                <NavGroup key={g.slug} icon={g.icon} label={g.title} count={g.pages.length} open={isOpen(g)} onOpenChange={(open) => setShut({ ...shut, [g.slug]: !open })}>
                  {g.pages.map((p) => (
                    <NavRow key={p.href} href={p.href} linkComponent={linkComponent} label={p.isIndex && p === g.pages[0] ? 'Overview' : p.title} selected={p.href === current} onClick={pick} data-doc-href={p.href} className="[&.is-selected]:bg-(--kol-ui-field)!" />
                  ))}
                </NavGroup>
              ))}
            </div>
          ))}
          {!shown.length && <p className="kol-ui-help px-2 text-oq-64">No pages match</p>}
        </div>
      </div>
    </Rail>
  )
}
