import { createContext, useContext } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Button, MenuTrigger, Rail, RailHeader, TabsRow, ToolSplit, useMobile } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, kol-component's Rail with RailHeader, TabsRow, MenuTrigger, ToolSplit and Button */
/**
 * EditorRightRail: An editor's right rail. an editor's right rail, from kol-fxr's `editor/ui/RightRail.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home
 * 3.4): the Rail shell with content in its slots.
 * variant editor: with a selection, the header (a line, then the title row 48 high, the control row centred in it): the
 * selection's name (13 at the title weight; `titleMenu` makes it a MenuTrigger with its chevron, a function its click),
 * the `actions` at the right 8 apart. Nothing selected: no header, the sections from the rail's top.
 * variant labs: the RailHeader with `title`, `meta` (the quiet line at its right) and `actions`; a phone draws no empty one.
 * `tabs` (TabsRow, `tab`, `onTab`) show in either variant when given.
 * `footer` is pinned under the sections, in view while they scroll; the Rail draws its line and its room.
 * THE RAIL'S TOP: whatever the screen provides through `RailTop` sits over the header, so every RightRail on that screen
 * carries it without each caller passing it (kol-fxr: its `RightRailTop`).
 * FLOATING: inside `RailPillRight` the same rail draws as one floating card (the minimized UI), as tall as its content
 * and no taller than the stack, its body scrolling; nothing for the caller to pass.
 */
export const RailTop = (globalThis[Symbol.for('@kolkrabbi/kol-shell/RailTop')] ??= createContext(null))
const RailFloating = (globalThis[Symbol.for('@kolkrabbi/kol-shell/RailFloating')] ??= createContext(false))

/**
 * RailHeadEditor: The head row of an editor's right rail. 48 high, 16 in: the title at the left, the actions at the right.
 * EditorRightRail draws it. Not exported from the package.
 * @param {ReactNode} [title]      the name, 13 at the title weight
 * @param {boolean|Function} [titleMenu]  the title is a MenuTrigger with its chevron; a function is its click
 * @param {ReactNode} [actions]    at the right, 8 apart
 * @param {string}    [className]  extra classes (EditorRightRail's line over the row)
 */
function RailHeadEditor({ title, titleMenu, actions, className = '' }) {
  return (
    <div className={`${className} px-4 py-3 font-normal`.trim()} data-rail-header data-rail-head>
      <div className="flex h-(--kol-kolbox-ctl) items-center">
        {title && (titleMenu
          ? <MenuTrigger chevron aria-haspopup="menu" onClick={typeof titleMenu === 'function' ? titleMenu : undefined}
              className="-ml-2" data-rail-title><span className="text-[13px] leading-5 font-(--kol-ui-title-weight) text-surface-on-primary">{title}</span></MenuTrigger>
          : <span className="min-w-0 truncate text-[13px] leading-5 font-(--kol-ui-title-weight) text-surface-on-primary" data-rail-title>{title}</span>)}
        {actions && <span className="ml-auto flex shrink-0 items-center gap-2">{actions}</span>}
      </div>
    </div>
  )
}

export default function RightRail({ variant = 'editor', title, titleMenu, meta, actions, tabs, tab, onTab, footer, children }) {
  const top = useContext(RailTop)
  const floating = useContext(RailFloating)
  const phone = useMobile()
  const editorHead = variant === 'editor' && (title || actions) && (
    <RailHeadEditor title={title} titleMenu={titleMenu} actions={actions} className="border-t border-(--kol-ui-line)" />
  )
  return (
    <Rail mode="docked"
      side="right"
      aria-label="Properties"
      className={floating ? 'kol-overlay-surface h-auto! max-h-full rounded-[var(--kol-radius-12)] before:hidden' : ''}
      header={(top || editorHead || variant !== 'editor' || tabs) && (
        <>
          {top}
          {variant === 'editor' ? editorHead : (!phone || title || meta || actions) && <RailHeader docked title={title} subtitle={meta} actions={actions} />}
          {tabs && (
            <div className="flex px-4 pb-3">
              <TabsRow variant="track" fill tabs={tabs} value={tab} onChange={onTab} className="w-full" />
            </div>
          )}
        </>
      )}
      footer={footer}
    >
      <div className={`overflow-x-clip ${variant === 'editor' ? 'font-(--kol-ui-label-weight)' : ''}`}>{children}</div>
    </Rail>
  )
}

const RAIL_MODES = [{ value: 'design', label: 'Design' }, { value: 'prototype', label: 'Prototype', disabled: true }]
export const RAIL_ZOOM = 'font-sans bg-transparent hover:bg-ui-field [&_.kol-dd-caret--kolbox]:text-surface-on-primary'

/**
 * RightRailTop: The right rail's top rows. the rail's top: row one, 48 high and 52 with the touch height, the `account` at the left 12 in, the play split and Export (primary,
 * 32 high) at the right 8 in, 4 apart; then either the `zoom` row (Design and Prototype, the zoom node at the right) or
 * the screen's own `row`.
 * @param {ReactNode} account   the account chip
 * @param {ReactNode|false} [zoom]  the zoom field; given, the Design and Prototype row
 * @param {ReactNode} [row]     a screen's own second row in its place
 * @param {string}   [preview='Preview']  the play button's name (Decks: Present)
 * @param {Object}   [play]     the split's own rows: { label, groups, onClick, onSelect } (absent: one row, `preview`)
 */
export function RightRailTop({ account, zoom, row, onPreview, onExport, preview = 'Preview', play }) {
  return (
    <div className={`${zoom || row ? 'pb-2' : ''} [&_:is(.kol-tabs-track,.kol-toggle-group)]:gap-1.5! [&_:is(.kol-tabs-track,.kol-toggle-group)]:bg-transparent! [&_:is(.kol-tabs-tab,.kol-toggle-group-cell)]:flex-none! [&_:is(.kol-tabs-tab,.kol-toggle-group-cell)]:px-2!`} data-rail-top data-rail-head>
      <div className="flex h-[max(48px,calc(var(--kol-kolbox-ctl)+8px))] items-center gap-1 pr-2 pl-3">
        {account}
        <span className="ml-auto flex items-center gap-1">
          <span className="contents" data-rail-preview>
            <ToolSplit variant="action" icon={<IconLoader name="play" scale="large" />} label={preview} onClick={onPreview} menuLabel={`${preview} options`}
              onSelect={(r) => r.run?.()} groups={[[{ label: preview, icon: <IconLoader name="play" scale="large" />, check: true, run: onPreview }]]}
              {...(play && { label: play.label, menuLabel: 'Play options', onClick: play.onClick, onSelect: play.onSelect, groups: play.groups })} />
          </span>
          <Button variant="accent" size="md" onClick={onExport}>Export</Button>
        </span>
      </div>
      {zoom && <div className="flex h-6 items-center pr-2 pl-1"><TabsRow variant="track" size="md" tabs={RAIL_MODES} value="design" /><span className="flex-1" />{zoom}</div>}
      {row && <div className="flex h-8 items-center pr-2 pl-1">{row}</div>}
    </div>
  )
}

/**
 * RailPillRight: The minimized UI's right stack. Over the canvas at its top right, 12 in, its top 12 inside the top
 * ruler (the host sets `--kol-canvas-ruler`; ChassisEditor `docked rulers` does), its foot 12 above the canvas's. The
 * `children` are the screen's right rail (an `EditorRightRail` under its `RailTop`), drawn whole as one floating card.
 * Given `account`, `zoom` or `onPreview` it draws the old small pill instead, with `children` under it as given, until
 * kol-fxr moves.
 */
export function RailPillRight({ account, zoom, onPreview, children }) {
  const pill = account || zoom || onPreview
  return (
    <div className="pointer-events-none absolute top-[calc(var(--kol-canvas-ruler,0px)+--spacing(3))] right-3 bottom-3 z-10 flex flex-col items-end gap-2 *:pointer-events-auto" data-rail-pill-stack="right">
      {pill ? (
        <>
          <div className="kol-overlay-surface flex h-8 shrink-0 items-center gap-2 rounded-[var(--kol-radius-12)] bg-surface-secondary pr-1 pl-2" data-rail-pill="right">
            {account}
            {zoom}
            <Button variant="ghost" onClick={onPreview}>Preview</Button>
          </div>
          {children}
        </>
      ) : <RailFloating.Provider value>{children}</RailFloating.Provider>}
    </div>
  )
}
