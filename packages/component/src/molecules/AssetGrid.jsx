import { useState } from 'react'
import Input from '../atoms/Input.jsx'
import MediaTile from './MediaTile.jsx'

/**
 * AssetGrid: A responsive grid for asset figures. thin responsive N-column grid for tiling asset figures
 * (swatches, placeholders, spec cards). Fixed 2/3/4-column layout that
 * collapses to 2 columns under the md breakpoint and to 1 column under
 * 480px, all via Tailwind responsive utilities, no CSS of its own.
 *
 * Purely structural: no styling of the cells, no spacing outside itself
 * (the source's `mt-8` was a call-site concern and was dropped). Children
 * just fill the tracks.
 *
 * @param {2|3|4}     cols      column count at full width (unknown values fall back to 3)
 * @param {string}    gap       Tailwind gap utility for both axes
 * @param {ReactNode} children  grid items
 * @param {string}    className extra classes appended
 * @param {Object[]}  tiles     in place of `children`, tiles to pick: `[{ id, label, preview }]`, any other key goes to the MediaTile. The columns
 *                              then stay the same at every width, 8 apart
 * @param {string}    value     with `tiles`: the id of the picked one
 * @param {Function}  onPick    with `tiles`: `(tile) => void`, a tile was pressed
 * @param {string}    aspect    with `tiles`: the pictures' shape as a CSS ratio, `1/1` when unset
 * @param {boolean}   nameWrap  with `tiles`: a name takes up to two lines
 * @param {boolean|string} search  with `tiles`: a search field over them, a string its words; it leaves the tiles whose
 *                              name holds what is typed. In a box with a height the field stays and the tiles scroll
 *
 * A tile's `group` puts a heading over the tiles next to each other that share it. A tile's `before` and `after`, in
 * place of `preview`, split its picture: the left half before, the right half after.
 */

const COLS = {
  2: 'grid-cols-1 min-[480px]:grid-cols-2',
  3: 'grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3',
  4: 'grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4',
}

const TILE_COLS = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }

const HALF = 'absolute inset-0 [&>img]:size-full [&>img]:object-cover'

function Split({ before, after }) {
  return (
    <span className="relative block size-full">
      <span className={HALF}>{before}</span>
      <span className={`${HALF} [clip-path:inset(0_0_0_50%)]`}>{after}</span>
    </span>
  )
}

function Tiles({ tiles, cols, gap, className = '', value, onPick, aspect, nameWrap, ...rest }) {
  return (
    <div {...rest} className={`grid ${TILE_COLS[cols] || TILE_COLS[3]} ${gap ?? 'gap-2'} ${className}`.trim()}>
      {tiles.map((tile) => {
        const { id, label, preview, group, before, after, ...more } = tile
        return <MediaTile key={id} variant="pick" aspect={aspect} nameWrap={nameWrap} name={label} preview={before || after ? <Split before={before} after={after} /> : preview} selected={value != null && value === id} onClick={() => onPick?.(tile)} {...more} />
      })}
    </div>
  )
}

function TileGroups({ tiles, search, className = '', cols, gap, value, onPick, aspect, nameWrap, ...rest }) {
  const [query, setQuery] = useState('')
  const words = typeof search === 'string' ? search : 'Search'
  const typed = search ? query.trim().toLowerCase() : ''
  const groups = []
  for (const tile of tiles) {
    if (typed && !String(tile.label ?? '').toLowerCase().includes(typed)) continue
    const last = groups[groups.length - 1]
    if (last && last.title === tile.group) last.tiles.push(tile)
    else groups.push({ title: tile.group, tiles: [tile] })
  }
  return (
    <div {...rest} className={`flex min-h-0 flex-col gap-3 ${className}`.trim()}>
      {search && <Input type="search" text aria-label={words} placeholder={words} value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} className="w-full shrink-0" />}
      <div className="flex min-h-0 flex-col gap-3 overflow-y-auto">
        {groups.map((g, i) => (
          <div key={`${g.title ?? ''}-${i}`} className="flex flex-col gap-1">
            {g.title && <p className="kol-ui-help text-oq-64">{g.title}</p>}
            <Tiles tiles={g.tiles} cols={cols} gap={gap} value={value} onPick={onPick} aspect={aspect} nameWrap={nameWrap} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AssetGrid({ cols = 3, gap, children, className = '', tiles, value, onPick, aspect, nameWrap, search, ...rest }) {
  if (tiles) {
    const Part = search || tiles.some((t) => t.group) ? TileGroups : Tiles
    return <Part {...rest} {...(Part === TileGroups && { search })} tiles={tiles} cols={cols} gap={gap} className={className} value={value} onPick={onPick} aspect={aspect} nameWrap={nameWrap} />
  }
  return (
    <div {...rest} className={`grid ${COLS[cols] || COLS[3]} ${gap ?? 'gap-4'} ${className}`.trim()}>
      {children}
    </div>
  )
}
