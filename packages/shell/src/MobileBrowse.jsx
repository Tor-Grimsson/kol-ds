import { useRef, useState } from 'react'
import { Button, ButtonSplit, Input, Menu } from '@kolkrabbi/kol-component'
import PhonePage from './PhonePage.jsx'

/* taxonomy-ok: organism, a whole page on mobile that looks through one place's content */

function Pick({ value, label, options, onChange, name = 'Places' }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  const toggle = () => setOpen((o) => !o)
  return (
    <span ref={at} className="inline-flex max-w-[50%] shrink-0">
      <ButtonSplit onClick={toggle} onMenu={toggle} menuOpen={open} menuLabel={name}>{label ?? options.find((o) => o.value === value)?.label}</ButtonSplit>
      <Menu aria-label={name} anchor={at} open={open} placement="bottom-end" size="lg" onClose={() => setOpen(false)} onSelect={(row) => onChange(row.value)} groups={[options.map((o) => ({ checked: value == null ? undefined : o.value === value, ...o }))]} />
    </span>
  )
}

function Dots({ label, menu, onPress }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={at} className="inline-flex shrink-0">
      <Button variant="primary" iconOnly="more" className="text-(--kol-oq-64)!" aria-label={label} aria-expanded={menu ? open : undefined} onClick={menu ? () => setOpen((o) => !o) : onPress} />
      {menu && <Menu aria-label={label} anchor={at} open={open} placement="bottom-end" size="lg" onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} groups={menu} />}
    </span>
  )
}

/**
 * MobileBrowse: A page on mobile that looks through one place's content: a bucket's files, a site's numbers. One row with the app's name in the
 * condensed type, the place as a split button, and Settings; the search under it, full width; then a row of the app's own buttons, or the list's
 * own row with its dots at the right; then the content.
 *
 * @param {ReactNode} title        the app's name
 * @param {Object}    [pick]       the place: `{ value, label?, options: [{ value, label, icon? }], onChange, name? }`, `name` says what the list is, such as Buckets; unset, none
 * @param {Function}  [onSettings] draws the Settings button
 * @param {ReactNode} [end]        in the first row, before Settings
 * @param {Object}    [search]     the search field: Input's props, `{ value, onChange, placeholder }`; or a node of the app's own
 * @param {ReactNode} [row]        the row of buttons
 * @param {Object}    [list]       the list's own row: `{ title, onBack?, menu?, onMore?, moreLabel? }`; with `onBack`, `title` is the place it goes back to; `menu` is groups of `{ label, icon?, run }` for its dots, `onMore` is the dots' press in its place
 * @param {boolean}   [bleed=false] the content runs edge to edge
 * @param {boolean}   [nav=false]  leave room for the places bar at the foot
 * @param {ReactNode} children     the content
 */
export default function MobileBrowse({ title, pick, onSettings, end = null, search, row = null, list, bleed = false, nav = false, children, ...rest }) {
  const field = search && (search.$$typeof ? search : <Input type="search" aria-label={search.placeholder} {...search} className="w-full" />)
  return (
    <PhonePage bleed bar={nav} data-mobile-browse {...rest} head={(
      <div className={`flex flex-col gap-3 px-(--kol-phone-margin) pt-4 ${list ? '' : 'pb-3'}`} data-phone-page-head>
        <div className="flex h-9 items-center gap-2">
          <h1 className="kol-media-library-title kol-sans-display-03 m-0 min-w-0 flex-1 truncate text-surface-on-primary">{title}</h1>
          {pick && <Pick {...pick} />}
          {end}
          {onSettings && <Button variant="primary" iconOnly="settings-01" aria-label="Settings" onClick={onSettings} />}
        </div>
        {field}
        {row && <div className="flex min-h-8 items-center gap-2" data-mobile-browse-row>{row}</div>}
        {list && (
          <div className="flex h-11 items-center gap-2" data-mobile-browse-list>
            {list.onBack && <Button variant="ghost" iconOnly="chevron-left" aria-label={`Back to ${list.title}`} onClick={list.onBack} className="-mr-2 -ml-2" />}
            <span className="min-w-0 truncate text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight-strong)]">{list.title}</span>
            <span className="flex-1" />
            {(list.menu || list.onMore) && <Dots label={list.moreLabel ?? 'More'} menu={list.menu} onPress={list.onMore} />}
          </div>
        )}
      </div>
    )}>
      <div className={bleed ? '' : 'px-(--kol-phone-margin)'}>{children}</div>
    </PhonePage>
  )
}
