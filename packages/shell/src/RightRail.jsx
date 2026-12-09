import { createContext, useContext } from 'react'
import { Button, ButtonSplit, MenuTrigger, Rail, RailHeader, TabsRow, useMediaQuery } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — kol-component's Rail with RailHeader, TabsRow, MenuTrigger, ButtonSplit and Button */
/**
 * EditorRightRail — an editor's right rail, from kol-fxr's `editor/ui/RightRail.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home
 * 3.4): the Rail shell with content in its slots.
 * variant editor: with a selection, the header (a line, then the title row 48 high, the control row centred in it): the
 * selection's name (13 at the title weight; `titleMenu` makes it a MenuTrigger with its chevron, a function its click),
 * the `actions` at the right 8 apart. Nothing selected: no header, the sections from the rail's top.
 * variant labs: the RailHeader with `title`, `meta` (the quiet line at its right) and `actions`; a phone draws no empty one.
 * `tabs` (TabsRow, `tab`, `onTab`) show in either variant when given.
 * THE RAIL'S TOP: whatever the screen provides through `RailTop` sits over the header, so every RightRail on that screen
 * carries it without each caller passing it (kol-fxr: its `RightRailTop`).
 */
export const RailTop = (globalThis[Symbol.for('@kolkrabbi/kol-shell/RailTop')] ??= createContext(null))

export default function RightRail({ variant = 'editor', title, titleMenu, meta, actions, tabs, tab, onTab, children }) {
  const top = useContext(RailTop)
  const phone = useMediaQuery('(max-width: 767px)')
  const editorHead = variant === 'editor' && (title || actions) && (
    <div className="border-t border-(--kol-ui-line) px-4 py-3 font-normal" data-rail-header data-rail-head>
      <div className="flex h-(--kol-kolbox-ctl) items-center">
        {/* -ml-2 keeps the title's text on the rail's 16 line (the sections' titles), the trigger's box in the padding */}
        {title && (titleMenu
          ? <MenuTrigger chevron aria-haspopup="menu" onClick={typeof titleMenu === 'function' ? titleMenu : undefined}
              className="-ml-2" data-rail-title><span className="text-[13px] leading-5 font-(--kol-ui-title-weight) text-surface-on-primary">{title}</span></MenuTrigger>
          : <span className="min-w-0 truncate text-[13px] leading-5 font-(--kol-ui-title-weight) text-surface-on-primary" data-rail-title>{title}</span>)}
        {actions && <span className="ml-auto flex shrink-0 items-center gap-2">{actions}</span>}
      </div>
    </div>
  )
  return (
    <Rail mode="docked"
      side="right"
      aria-label="Properties"
      header={(top || editorHead || variant !== 'editor' || tabs) && (
        <>
          {top}
          {variant === 'editor' ? editorHead : (!phone || title || meta || actions) && <RailHeader docked title={title} subtitle={meta} actions={actions} />}
          {tabs && (
            <div className="flex px-4 pb-3">
              <TabsRow variant="kolbox" tabs={tabs} value={tab} onChange={onTab} className="w-full" />
            </div>
          )}
        </>
      )}
    >
      {/* overflow-x clip: an absolute child wider than the rail (a row's hidden tooltip) never widens the body; the
          editor's rows at the label weight */}
      <div className={`overflow-x-clip ${variant === 'editor' ? 'font-(--kol-ui-label-weight)' : ''}`}>{children}</div>
    </Rail>
  )
}

/* the rail top's second row: Design and Prototype at the left, Prototype greyed (its place, not yet a mode) */
const RAIL_MODES = [{ value: 'design', label: 'Design' }, { value: 'prototype', label: 'Prototype', disabled: true }]
/* the zoom's look in that row: plain text and its chevron in the ink, the field fill on hover or while open */
export const RAIL_ZOOM = 'font-sans bg-transparent hover:bg-ui-field aria-expanded:bg-ui-field [&_.kol-dd-caret--kolbox]:text-surface-on-primary'

/**
 * RightRailTop — the rail's top: row one, 48 high, the `account` at the left 12 in, the play split and Export (primary,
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
    /* every tab row in the rail's top hugs its labels and stands 6 from the next */
    <div className={`${zoom || row ? 'pb-2' : ''} [&_.kol-tabs-track]:gap-1.5 [&_.kol-tabs-track]:bg-transparent! [&_.kol-tabs-tab]:flex-none [&_.kol-tabs-tab]:px-2`} data-rail-top data-rail-head>
      <div className="flex h-12 items-center gap-1 pr-2 pl-3">
        {account}
        <span className="ml-auto flex items-center gap-1">
          <span className="contents" data-rail-preview>
            <ButtonSplit variant="action" iconOnly="play" aria-label={preview} tooltip={preview} onClick={onPreview} menuLabel={`${preview} options`}
              onSelect={(r) => r.run?.()} groups={[[{ label: preview, icon: 'play', check: true, run: onPreview }]]}
              {...(play && { 'aria-label': play.label, tooltip: play.label, menuLabel: 'Play options', onClick: play.onClick, onSelect: play.onSelect, groups: play.groups })} />
          </span>
          <Button variant="kolbox" tone="primary" size="lg" narrow onClick={onExport}>Export</Button>
        </span>
      </div>
      {zoom && <div className="flex h-6 items-center pr-2 pl-1"><TabsRow variant="kolbox" size="md" tabs={RAIL_MODES} value="design" /><span className="flex-1" />{zoom}</div>}
      {row && <div className="flex h-8 items-center pr-2 pl-1">{row}</div>}
    </div>
  )
}

/* RailPillRight — the undocked state's second pill, at the right: the `account`, the `zoom` and Preview; `children` the
   floating pieces under it */
export function RailPillRight({ account, zoom, onPreview, children }) {
  return (
    <div className="pointer-events-none absolute top-3 right-3 bottom-3 z-10 flex flex-col items-end gap-2 *:pointer-events-auto" data-rail-pill-stack="right">
      <div className="kol-kolbox-surface flex h-8 shrink-0 items-center gap-2 rounded-[var(--kol-radius-12)] bg-surface-secondary pr-1 pl-2" data-rail-pill="right">
        {account}
        {zoom}
        <Button variant="kolbox" tone="ghost" onClick={onPreview}>Preview</Button>
      </div>
      {children}
    </div>
  )
}
