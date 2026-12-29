import { useState } from 'react'
import { Button, EmptyState, Menu, MobileFileRow, fileAgo } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, a mobile screen's files with the menu each one opens */

/** what a desktop card and a mobile file call the same things, as one record */
const asFile = (f) => ({
  cover: f.cover ?? (f.coverSvg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.coverSvg)}` : f.thumb),
  glyph: f.glyph ?? (typeof f.icon === 'string' ? f.icon : undefined),
  tile: f.glyph == null && f.icon != null && typeof f.icon !== 'string' ? f.icon : null,
  sub: f.sub ?? (f.modified != null ? fileAgo(f.modified) : undefined),
})

/**
 * MobileFileList: Files on mobile, as rows down the page. Each has its picture with its kind's badge, its name over its place, and its dots, which a long
 * press opens too. Home, Files and Preview start draw it.
 *
 * @param {Array}    files     `[{ id, name, sub, cover, glyph, folder, starred }]`; a card's `thumb`, `icon` and `modified` are read in their place
 * @param {Function} [onOpen]  `(file)`
 * @param {Function} [menu]    `(file) => groups` of `{ label, icon?, run }`, what a file's dots open; unset, no dots
 * @param {Function} [onMenu]  `(file, event)` on the dots, for an app that draws its own menu
 * @param {ReactNode} [empty]  in place of the rows when there are none
 */
export default function MobileFileList({ files = [], onOpen, menu, onMenu, empty }) {
  const [at, setAt] = useState(null)
  if (!files.length) return empty ?? <EmptyState size="phone-sm" icon="folder" title="No files found" description={['Could not find any files associated', 'with this project.']} className="mx-auto mt-8 w-fit" />
  const dots = menu || onMenu
  return (
    <div className="flex flex-col gap-4 px-(--kol-phone-margin)" data-mobile-files>
      {files.map((f) => {
        const { cover, glyph, tile, sub } = asFile(f)
        return (
          <div key={f.id} className="flex items-center gap-2" data-file-id={f.id}>
            <span className="relative min-w-0 flex-1">
              <MobileFileRow src={cover} glyph={glyph} folder={f.folder} name={f.name || '–'} sub={sub} starred={f.starred} onClick={() => onOpen?.(f)}
                onLongPress={menu && ((r) => setAt({ file: f, anchor: { x: r.left + 24, y: r.bottom } }))} />
              {tile && <span className="pointer-events-none absolute top-[10px] left-[10px] flex">{tile}</span>}
            </span>
            {dots && <Button variant="ghost" iconOnly="more" aria-label={`More for ${f.name}`} aria-haspopup="menu" className="-mr-2" data-file-more
              onClick={(e) => { if (menu) setAt({ file: f, anchor: e.currentTarget }); else onMenu(f, e) }} />}
          </div>
        )
      })}
      {at && menu && <Menu key={at.file.id} aria-label="File" anchor={at.anchor} open placement="bottom-end" size="lg" onClose={() => setAt(null)} onSelect={(row) => row.run?.()} groups={menu(at.file)} />}
    </div>
  )
}
