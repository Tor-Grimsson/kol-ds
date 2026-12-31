import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import ButtonSplit from './ButtonSplit.jsx'

/**
 * RailHeader: A rail's title row. With a line under the title and its actions.
 *
 * @param {ReactNode} [title]           the title
 * @param {ReactNode} [subtitle]        under the title, or at its right on a docked `md` header
 * @param {ReactNode} [actions]         buttons before the close
 * @param {boolean}   [docked=false]    the header of a docked rail
 * @param {ReactNode} [leading]         a docked header: before the title
 * @param {'md'|'sm'} [size='md']       a docked header: one row 48 high, or the title over the subtitle
 * @param {Object}    [file]            an open file's head in place of the title and the line: `{ name, onRename, onMenu, menuOpen, menuRef, menuLabel,
 *                                      place, onPlace, savedAgo, failed }`. The name is a field with `onRename`; `place` is the line under it, a small
 *                                      chip that is pressed with `onPlace` (the folder the file is in), else
 *                                      the line reads Saved with `savedAgo` ("2 min ago"), Not saved with `failed`, or Not saved yet
 * @param {string}    [className]       extra classes
 */
function FileName({ name, onRename, onMenu, menuOpen = false, menuRef, menuLabel = 'File menu' }) {
  return (
    <span ref={menuRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
      <ButtonSplit variant="ghost" menuLabel={menuLabel} aria-expanded={menuOpen} onClick={onMenu} onMenu={onMenu} onRename={onRename} renameValue={onRename && name}
        className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${menuOpen ? 'is-open' : ''}`}>
        <span className="truncate">{name}</span>
      </ButtonSplit>
    </span>
  )
}

/** FilePlace: The folder a file is in, as a small chip that opens it. Its words stand under the title's. */
export function FilePlace({ children, onPress }) {
  return <ButtonBase data-file-place onClick={onPress} className="kol-rail-header-place inline-flex h-4 max-w-full items-center rounded-[4px] px-1"><span className="truncate">{children}</span></ButtonBase>
}

function FileSaved({ place, onPlace, savedAgo, failed = false }) {
  if (place != null && onPlace) return <FilePlace onPress={onPlace}>{place}</FilePlace>
  if (place != null) return <span data-file-place>{place}</span>
  return <span role="status" className="flex items-center gap-1">{failed ? 'Not saved' : savedAgo != null ? <><IconLoader name="check" size={14} />Saved {savedAgo}</> : 'Not saved yet'}</span>
}

export default function RailHeader({ file, ...props }) {
  return <Header {...(file && { docked: true, size: 'sm', title: <FileName {...file} />, subtitle: <FileSaved {...file} /> })} {...props} />
}

function Header({ docked, title, subtitle, actions, leading, size = 'md', className = '' }) {
  if (docked) {
    const sm = size === 'sm'
    return (
      <div className={`kol-rail-header--docked flex items-center ${sm ? 'items-start! gap-2 pt-[13px] pb-2 pr-2 pl-4' : 'h-12 gap-2 px-4'} ${className}`.trim()} data-rail-header data-rail-head>
        {leading}
        {sm ? (
          <span className="flex! h-auto! min-w-0 flex-1 flex-col">
            <span className="kol-rail-header-title--sm flex h-5.5 min-w-0 items-center">{title}</span>
            {subtitle && <span className="kol-rail-header-sub truncate has-[.kol-rail-header-place]:flex has-[.kol-rail-header-place]:overflow-visible has-[.kol-rail-header-place]:p-0!">{subtitle}</span>}
          </span>
        ) : (
          <>
            <span className="kol-rail-header-title--md min-w-0 truncate">{title}</span>
            <span className="kol-rail-header-meta min-w-0 flex-1 truncate text-right">{subtitle}</span>
          </>
        )}
        {actions && <span className={`flex shrink-0 items-center ${sm ? '-mt-[5px]' : '-mr-1'}`}>{actions}</span>}
      </div>
    )
  }
  return (
    <div className={`flex min-w-0 items-center gap-2 ${className}`.trim()} data-rail-head>
      <div className="flex min-w-0 flex-1 flex-col">
        {title && <span className="kol-rail-head-title kol-helper-14">{title}</span>}
        {subtitle && <span className="kol-mono-12 text-meta">{subtitle}</span>}
      </div>
      {actions}
    </div>
  )
}
