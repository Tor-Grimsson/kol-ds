import { useState } from 'react'
import FloatActionMenu from './FloatActionMenu.jsx'
import { Button, TabsRow, usePopover, PopoverPanel } from '@kolkrabbi/kol-component'
import DocumentCapsule from './DocumentCapsule.jsx'
import { MenuFloatRows, MenuFloat } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — the top bar: DocumentCapsule · TabsRow · Buttons · PanelsRestore */

/**
 * PanelsRestore — The Panels control that opens the panels menu. The Panels ▾ control (float-everything W5 row 79, 2026-11-04): a Button that opens the
 * workspace's panels menu — `children` when the consumer brings one (kol-component's PanelsMenu), else `items` as the
 * menu's rows, on a card of the secondary surface at radius 4 with its line. The exploration's `Panels restore control`
 * (style-float--kol-ds-ui 9:15406). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1.
 *
 * @param {string}    label     the capsule's word (default "Panels")
 * @param {ReactNode} children  the menu's body, drawn in the card
 * @param {Array}     items     `[{ label, icon?, onPress }]` — rows when there is no `children`
 * @param {'solid'|'glass-dark'|'glass-light'} surface  accepted and nothing since 2026-12-13 (6.1): the card is the secondary surface
 * @param {string}    className
 */
export function PanelsRestore({ label = 'Panels', children, items, surface = 'solid', className = '' }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-end', offset: 8 })
  const card = 'flex flex-col gap-0.5 p-2 bg-surface-secondary border border-ui-line rounded-(--kol-radius-4)'
  return (
    <>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex">
        <Button size="md" iconRight="chevron-down" aria-haspopup="menu" aria-expanded={open} className={className || undefined}>{label}</Button>
      </span>
      <PopoverPanel popover={popover} panel={false} focus={false} className={card} style={{ minWidth: 220, maxWidth: 'calc(100vw - 24px)' }}>
        {children ?? (
          <MenuFloat beside cardClass={card} onLeaf={() => setOpen(false)} title={label}>
            <MenuFloatRows actions={items ?? []} onPick={() => setOpen(false)} />
          </MenuFloat>
        )}
      </PopoverPanel>
    </>
  )
}

/**
 * TopControlsBar — The one bar of controls over a workspace. The one 64 bar over a workspace (float-everything W5 row 77, 2026-11-04): the document capsule at
 * the start, the section tabs (TabsRow, its underline look) in the middle with the search
 * glyph, Panels ▾ and the primary action at the end, 16 between, nothing behind them. `start` · `center` · `end` replace
 * any of the three. The exploration's `Floating application controls` (style-float--kol-ds-ui 9:14341). Redrawn on
 * KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1.
 *
 * @param {Object}    document   DocumentCapsule's props (`name`, `status`, `onBack`, `menuItems`)
 * @param {Array}     tabs       TabsRow tabs `[{ value, label, icon? }]`; `tab` the current value · `onTab` `(value) => void`
 * @param {Function}  onSearch   the search glyph's press; unset, no glyph
 * @param {Object}    panels     PanelsRestore's props (`items` or `children`); unset, no Panels
 * @param {Object}    action     `{ label, icon?, onPress }` — the primary action (New task), the default Button
 * @param {Array}     menu       `[{ label, icon?, onPress }]` — FloatActionMenu at the very end, the + and its float sheet (fxr's Home corner)
 * @param {ReactNode} start · {ReactNode} center · {ReactNode} end  the three regions, when the props above are not the bar
 * @param {'solid'|'glass-dark'|'glass-light'} surface  passed on to DocumentCapsule and FloatActionMenu, which keep their own look; the bar's own pieces ignore it since 2026-12-13 (6.1)
 * @param {boolean|Object} [motion=true]  FloatActionMenu's (`menu`): `true` the motion tokens (kol-component `floatMotion`) · `false` none ·
 *                                `{ duration, ease }` per app (FloatActionStatesAndMotion, 2026-11-04)
 * @param {string}    className
 */
export default function TopControlsBar({ document, tabs, tab, onTab, onSearch, panels, action, menu, start, center, end, surface = 'solid', motion = true, className = '' }) {
  return (
    <div className={`kol-top-controls flex items-center gap-4 h-16 ${className}`.trim()}>
      <div className="flex items-center gap-4">
        {start ?? (document && <DocumentCapsule {...document} surface={surface} />)}
      </div>
      <div className="flex-1 flex items-center justify-center gap-4 min-w-0">
        {center ?? (
          <>
            {tabs?.length > 0 && <TabsRow tabs={tabs} value={tab} onChange={onTab} />}
            {onSearch && <Button variant="ghost" size="md" iconOnly="search" aria-label="Search" onClick={onSearch} />}
          </>
        )}
      </div>
      <div className="flex items-center gap-4">
        {end ?? (
          <>
            {panels && <PanelsRestore {...panels} surface={surface} />}
            {action && <Button size="md" iconLeft={action.icon ?? 'plus'} onClick={action.onPress}>{action.label}</Button>}
            {menu?.length > 0 && <FloatActionMenu actions={menu} icon="plus" surface={surface} motion={motion} />}
          </>
        )}
      </div>
    </div>
  )
}
