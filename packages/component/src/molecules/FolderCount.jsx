import formatSize from '../utilities/formatSize.js'

const counted = (n, one, many) => `${n} ${n === 1 ? one : many}`
const tally = (folders, files, bytes) => [folders ? counted(folders, 'folder', 'folders') : null, counted(files ?? 0, 'file', 'files'), bytes != null ? formatSize(bytes) : null].filter(Boolean).join(', ')

/**
 * FolderCount — Where you are and what is there, in two lines: the folders, files and size here, then the whole of the place you are in.
 *
 * @param {number}    [folders]   the folders here; none writes no folder count
 * @param {number}    files       the files here
 * @param {number}    [bytes]     their size in bytes
 * @param {Object}    [scope]     `{ label, files, bytes }`, the whole of where you are, written "label: 447 files, 74.9 MB"
 * @param {ReactNode} [note]      the last thing on the second line, such as "3 system files hidden"
 * @param {string}    [className] extra classes
 */
export default function FolderCount({ folders, files, bytes, scope, note, className = '' }) {
  const where = [scope ? `${scope.label}: ${tally(0, scope.files, scope.bytes)}` : null, note].filter((x) => x != null && x !== '')
  return (
    <div className={`kol-folder-count flex min-w-0 flex-col ${className}`.trim()}>
      <span className="truncate text-body">{tally(folders, files, bytes)}</span>
      {where.length > 0 && <span className="truncate text-meta">{where.map((w, i) => <span key={i}>{i > 0 && ', '}{w}</span>)}</span>}
    </div>
  )
}
