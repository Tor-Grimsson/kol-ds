import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { NavGroup, NavRow, Rail, RailAct, RailFind, RailHeader } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, a docs site's left rail: sections of counted, folding groups of pages, and find */

/**
 * DocsRail: A docs site's left rail. The `left` of `ReaderPage` for a docs site (plan-2026-12-08-ds-owns-the-ui 3.1),
 * lifted from kol-fxr's (`src/docs/Rails.jsx` LeftRail, read 2026-12-09): each section's groups as a `NavGroup` with an
 * icon and a count, folded but for the open page's. The search icon in its head, ⌘F, "/" and ⌘K open `RailFind` in the
 * place of the sections, over every page's title and description; Enter goes to the lit page, Escape puts the sections
 * back. The open page's row is scrolled into view when it changes and when the rail comes into sight (ReaderPage's
 * Overlay under 1024 opening). A group's first page with `isIndex` reads Overview.
 *
 * @param {Array}    sections   `[{ label, groups: [{ slug, title, icon, pages: [{ href, title, description, isIndex }] }] }]`
 * @param {string}   [current]  the open page's `href`
 * @param {Function} [linkComponent]  a router's Link (NavRow's)
 * @param {Function} [onPick]   a page row was pressed (close an Overlay the rail sits in)
 * @param {Object}   [filterRef]  a ref given `{ focus() }`, which opens find, for a host with its own search key
 * @param {boolean}  [commandKey=true]  ⌘K opens find as `/` does; false in an app whose ⌘K is its own search
 * @param {string}   [className]
 */
const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export default function DocsRail({ sections = [], current, linkComponent, onPick, filterRef, commandKey = true, className = '' }) {
  const [finding, setFinding] = useState(false)
  const [q, setQ] = useState('')
  const [lit, setLit] = useState(0)
  const [going, setGoing] = useState(null)
  const [shut, setShut] = useState({})
  const list = useRef(null)
  const term = q.trim()
  useImperativeHandle(filterRef, () => ({ focus: () => setFinding(true) }), [])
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
      const mod = e.metaKey || e.ctrlKey
      const key = e.key.toLowerCase()
      const find = mod ? (key === 'f' && !!list.current?.offsetParent) || (commandKey && key === 'k') : key === '/' && !typing
      if (find) { e.preventDefault(); setFinding(true); list.current?.querySelector('input')?.focus() }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [commandKey])
  useEffect(() => {
    if (!going) return
    setGoing(null)
    ;[...list.current.querySelectorAll('[data-doc-href]')].find((el) => el.dataset.docHref === going)?.click()
  }, [going])
  const has = (p) => `${p.title} ${p.description ?? ''}`.toLowerCase().includes(term.toLowerCase())
  const hits = term ? sections.flatMap((s) => s.groups.flatMap((g) => g.pages.filter(has).map((p) => ({ key: p.href, pageId: g.slug, icon: g.icon, label: p.title })))) : []
  const step = (by) => setLit((i) => (i + by + hits.length) % hits.length)
  const close = () => { setFinding(false); setQ(''); setLit(0) }
  const go = (i) => {
    const hit = hits[i]
    if (!hit) return
    close()
    setShut({ ...shut, [hit.pageId]: false })
    setGoing(hit.key)
  }
  return (
    <Rail mode="docked" side="left" aria-label="Docs" className={`[--kol-rail-docked-w:var(--kol-docs-rail-w)] ${className}`.trim()}
      header={<RailHeader docked title="Docs" actions={<RailAct icon="search" label="Find" onClick={() => setFinding(true)} />} />}>
      <div ref={list}>
        {finding ? (
          <RailFind query={q} hits={hits} lit={lit} mark={term ? new RegExp(escaped(term), 'i') : undefined}
            onChange={(patch) => { if (patch.query !== undefined) { setQ(patch.query); setLit(0) } }}
            onKeyDown={(e) => { if (e.key === 'Enter') go(lit); else if (e.key === 'Escape') close() }}
            onGo={go} onPrevious={() => step(-1)} onNext={() => step(1)} onClose={close} />
        ) : (
          <div className="flex flex-col gap-1 px-2 pb-3">
            {sections.map((s) => (
              <div key={s.label} className="flex flex-col">
                <p className="kol-ui-help px-2 pb-1 pt-4 text-oq-64">{s.label}</p>
                {s.groups.map((g) => (
                  <NavGroup key={g.slug} icon={g.icon} label={g.title} count={g.pages.length}
                    open={shut[g.slug] === undefined ? g.pages.some((p) => p.href === current) : !shut[g.slug]} onOpenChange={(open) => setShut({ ...shut, [g.slug]: !open })}>
                    {g.pages.map((p) => (
                      <NavRow key={p.href} href={p.href} linkComponent={linkComponent} label={p.isIndex && p === g.pages[0] ? 'Overview' : p.title} selected={p.href === current} onClick={onPick} data-doc-href={p.href} />
                    ))}
                  </NavGroup>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </Rail>
  )
}
