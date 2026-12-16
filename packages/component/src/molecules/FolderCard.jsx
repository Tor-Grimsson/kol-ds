import { IconLoader } from '@kolkrabbi/kol-icons'
import IconToggle from '../atoms/IconToggle.jsx'
import { fileAgo } from './ContentCard.jsx'

/**
 * FolderCard — A folder with three covers. kol-fxr's folder card (its plan 94 1.2), lifted 2026-12-09
 * (plan-2026-12-08-ds-owns-the-ui 3.2). A folder in a file browser's grid: a card 124 high, corners 13, one
 * line round it; three covers 16 in from the top and the sides, 10 apart, 16:9, corners 8, an empty one in the field
 * fill; under them a foot 12 down and 16 in: the folder's glyph at 24, 12 to the name at 550 with "Updated N ago" under
 * it, muted, and the star at the right end. The classes are the record card's (`.kol-content-card--record`), so the line
 * and the corners are the theme's; `data-file-card` keeps a host's selection, menu and drop.
 *
 * @param {object}   folder   { id, name, icon, iconColor, modified, trashed, starred, covers: up to three image sources }
 * @param {Function} [onOpen] (folder) on a double click or Enter
 * @param {Function} [onStar] (folder) the star; absent, not drawn
 * @param {Function} [onMenu] (folder, event) right click
 */
export default function FolderCard({ folder, onOpen, onStar, onMenu }) {
  return (
    <div
      role="listitem"
      tabIndex={0}
      aria-label={folder.name}
      onDoubleClick={() => onOpen?.(folder)}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(folder) }}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(folder, e) } : undefined}
      className="kol-content-card--record group flex cursor-default flex-col overflow-hidden border outline-none"
      data-file-card={folder.id}
      data-folder-card
    >
      <div className="grid shrink-0 grid-cols-3 gap-2.5 px-4 pt-4" data-folder-covers>
        {[0, 1, 2].map((i) => (
          <span key={i} className="aspect-video overflow-hidden rounded-[var(--kol-radius-8)] bg-ui-field" data-folder-cover>
            {folder.covers?.[i] && <img src={folder.covers[i]} alt="" className="size-full object-cover" />}
          </span>
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-3 px-4 py-3">
        <span className="contents" style={{ '--folder-ink': folder.iconColor }}><IconLoader name={folder.icon ?? 'folder'} size={24} className={folder.iconColor ? 'shrink-0 text-(--folder-ink)!' : 'shrink-0 text-oq-64'} /></span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="kol-content-card-name truncate">{folder.name}</span>
          <span className="kol-content-card-edited truncate">{folder.trashed ? `Trashed ${fileAgo(folder.trashed)}` : `Updated ${fileAgo(folder.modified)}`}</span>
        </div>
        {onStar && <IconToggle size="xs" icon="star" iconOn="star-solid" label="Star" title={folder.starred ? 'Unstar' : 'Star'} tone="accent" accent="secondary" pressed={!!folder.starred} onChange={() => onStar(folder)} onDoubleClick={(e) => e.stopPropagation()} className={folder.starred ? '' : 'invisible group-hover:visible group-focus-within:visible [@media(hover:none)]:visible'} />}
      </div>
    </div>
  )
}
