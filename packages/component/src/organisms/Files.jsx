import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Tree from '../molecules/Tree.jsx'
import FileRow from '../molecules/FileRow.jsx'
import MediaTile from '../molecules/MediaTile.jsx'
import KindPreview from '../molecules/KindPreview.jsx'
import Breadcrumb from '../molecules/Breadcrumb.jsx'
import ColumnBrowser from './ColumnBrowser.jsx'
import formatSize from '../utilities/formatSize.js'

const nest = (objects) => {
  const root = []
  const dirs = new Map()
  for (const o of objects) {
    const parts = o.key.split('/')
    let list = root
    let path = ''
    for (const part of parts.slice(0, -1)) {
      path += `${part}/`
      if (!dirs.has(path)) { dirs.set(path, { id: path, label: part, children: [] }); list.push(dirs.get(path)) }
      list = dirs.get(path).children
    }
    if (parts.at(-1)) list.push({ id: o.key, label: parts.at(-1), o })
  }
  const order = (list) => list.sort((a, b) => (!a.children - !b.children) || a.label.localeCompare(b.label)).forEach((i) => i.children && order(i.children))
  order(root)
  return root
}
const level = (objects, prefix) => {
  const folders = new Set()
  const files = []
  for (const o of objects) {
    if (!o.key.startsWith(prefix)) continue
    const rest = o.key.slice(prefix.length)
    const slash = rest.indexOf('/')
    if (slash !== -1) folders.add(rest.slice(0, slash + 1))
    else if (rest) files.push(o)
  }
  return { folders: [...folders].sort(), files }
}
const date = (v) => (v ? String(v).slice(0, 10) : '')

/**
 * Files — Files and folders in three layouts. Files and folders as columns, rows or a grid, from one flat list of keys.
 *
 * Every folder is solid. The rows are Tree's rows with a date and a size; the grid is MediaTile; the columns are ColumnBrowser.
 *
 * @param {Array}                       objects          `[{ key, size, uploaded, contentType }]`, a key's slashes are its folders
 * @param {'columns'|'rows'|'grid'}     [view='rows']    how the files are drawn
 * @param {Function}                    [urlOf]          `(o) => string`, a file's address, for its picture
 * @param {Function}                    [onOpen]         `(o) => void`, a file opened with a double click
 * @param {'sm'|'md'}                   [size='sm']      the text: the app's, or the control text of `md` with nothing under 12
 * @param {number|string}               [height=360]     the columns' height
 * @param {string}                      [className]      on the view
 */
export default function Files({ objects = [], view = 'rows', urlOf = (o) => o.url, onOpen, size = 'sm', height = 360, className: extra = '' }) {
  const className = `${size === 'md' ? 'kol-files--md ' : ''}${extra}`.trim()
  const [prefix, setPrefix] = useState('')
  const [picked, setPicked] = useState(null)

  if (view === 'columns') {
    return <ColumnBrowser objects={objects} prefix={prefix} onPrefix={setPrefix} urlOf={urlOf} height={height} className={`kol-media-library kol-files [--kol-column-browser-edge-w:0px] ${className}`.trim()} />
  }

  if (view === 'grid') {
    const { folders, files } = level(objects, prefix)
    const steps = prefix.split('/').filter(Boolean)
    const crumbs = [{ label: 'Files', onPress: steps.length ? () => setPrefix('') : undefined }, ...steps.map((s, i) => ({ label: s, onPress: i < steps.length - 1 ? () => setPrefix(`${steps.slice(0, i + 1).join('/')}/`) : undefined }))]
    return (
      <div className={`kol-files flex min-w-0 flex-col gap-4 ${className}`.trim()}>
        <Breadcrumb items={crumbs} size={size === 'md' ? 'md' : 'sm'} />
        <div className="grid gap-x-3 gap-y-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))' }}>
          {folders.map((f) => (
            <MediaTile key={f} name={f.replace(/\/$/, '')} selected={picked === prefix + f}
              preview={<IconLoader name="folder-solid" size="100%" className="text-oq-48" />}
              onClick={() => setPicked(prefix + f)} onDoubleClick={() => { setPrefix(prefix + f); setPicked(null) }} />
          ))}
          {files.map((o) => (
            <MediaTile key={o.key} name={o.key.slice(prefix.length)} selected={picked === o.key}
              preview={urlOf(o) ? <KindPreview o={o} urlOf={urlOf} fit="tile" /> : <IconLoader name="file-solid" size="100%" className="text-oq-48" />}
              onClick={() => setPicked(o.key)} onDoubleClick={() => onOpen?.(o)} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <Tree
      as="ul"
      items={nest(objects)}
      selected={picked}
      onSelect={(item) => setPicked(item.id)}
      className={className}
      renderRow={(item, row) => (
        <FileRow
          folder={!!item.children}
          name={item.label}
          depth={row.depth}
          expanded={row.expanded}
          onToggle={row.onToggle}
          selected={row.active}
          onClick={row.onClick}
          onDoubleClick={item.o ? () => onOpen?.(item.o) : row.onToggle}
          columns={[{ text: item.o ? date(item.o.uploaded) : '', width: 72 }, { text: item.o ? formatSize(item.o.size) : '—', width: 56 }]}
        />
      )}
    />
  )
}
