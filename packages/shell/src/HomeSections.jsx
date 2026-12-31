import { useRef, useState } from 'react'
import { Badge, Button, ButtonBase, Menu, MobileFileRow, Output, Text } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import MobileFileList from './MobileFileList.jsx'
import { PhoneRow } from './PhonePage.jsx'
import { PhonePress, PhoneSection, PhoneStack, PhoneStrip } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, the sections over Recents on a Home, one shape for the desk and the phone */

const own = (s, phone) => (typeof s.content === 'function' ? s.content({ phone }) : s.content)

export function Press({ press: p, phone = false }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  const run = p.menu ? () => setOpen((o) => !o) : p.onClick
  return (
    <span ref={at} className="flex">
      {phone
        ? <PhonePress icon={p.icon} tone={p.accent ? 'accent' : 'plain'} field={!!p.menu} aria-haspopup={p.menu ? 'menu' : undefined} aria-expanded={p.menu ? open : undefined} onClick={run}>{p.label}</PhonePress>
        : <Button variant={p.accent ? 'accent' : 'primary'} size="md" iconLeft={p.icon} iconRight={p.menu ? 'chevron-down' : undefined} aria-haspopup={p.menu ? 'menu' : undefined} aria-expanded={p.menu ? open : undefined} className="w-full" onClick={run}>{p.label}</Button>}
      {p.menu && <Menu aria-label={p.label} anchor={at} open={open} placement="bottom-end" offset={8} size={phone ? 'lg' : 'md'} onClose={() => setOpen(false)} onSelect={(row) => (row.run ?? row.onClick)?.()} groups={p.menu.some((g) => Array.isArray(g) || g.rows) ? p.menu : [p.menu]} />}
    </span>
  )
}

function PhoneHomeSection({ s }) {
  return (
    <PhoneSection title={s.title} count={s.count} more={s.more && (s.more.label ?? 'View all')} onMore={s.more?.onClick}>
      {s.cards?.length > 0 && !s.strip && (
        <div className="flex flex-col px-(--kol-phone-margin)">
          {s.cards.map((c) => (
            <PhoneRow key={c.id} title={c.name} sub={c.sub} onClick={c.onClick} lead={(c.media || c.src || c.icon) && (
              <Output src={c.media ? undefined : c.src} fit="cover" ground="field" radius={8} className="size-11">
                {c.media ? <span className="block w-full">{c.media}</span> : c.src ? null : <IconLoader name={c.icon} size={20} className="text-oq-64" />}
              </Output>
            )} />
          ))}
        </div>
      )}
      {s.cards?.length > 0 && s.strip && (
        <PhoneStrip>
          {s.cards.map((c) => <MobileFileRow key={c.id} variant="card" src={c.src} glyph={c.icon} media={c.media} name={c.name} sub={c.sub} onClick={c.onClick} />)}
        </PhoneStrip>
      )}
      {s.presses?.length > 0 && (
        <PhoneStack>
          {s.presses.map((p) => <Press key={p.label} press={p} phone />)}
        </PhoneStack>
      )}
      {s.files && <MobileFileList files={s.files} onOpen={s.onOpen} menu={s.menu} onMenu={s.onMenu} empty={s.empty} />}
      {own(s, true)}
    </PhoneSection>
  )
}

function DeskHomeSection({ s }) {
  return (
    <section className="flex flex-col gap-4" data-home-section>
      <header className="flex items-center justify-between gap-3">
        <Text as="h2" variant="title" ink="emphasis">{s.title}</Text>
        {s.count != null && <Badge size="sm">{s.count}</Badge>}
      </header>
      {s.cards?.length > 0 && (
        <div className="grid grid-cols-2 gap-4 desk:grid-cols-3">
          {s.cards.map((c) => (
            <ButtonBase key={c.id} hover={false} onClick={c.onClick} className="flex min-w-0 flex-col gap-2 text-left">
              {c.media ? <span className="block w-full">{c.media}</span> : (
                <Output src={c.src} fit="cover" aspect="16 / 9" ground="field" className="w-full">
                  {c.src ? null : c.icon && <IconLoader name={c.icon} size={24} className="text-oq-48" />}
                </Output>
              )}
              <Text variant="row" ink="emphasis" className="w-full truncate">{c.name}</Text>
              {c.sub && <Text variant="meta" ink="body" className="w-full truncate">{c.sub}</Text>}
            </ButtonBase>
          ))}
        </div>
      )}
      {s.presses?.length > 0 && (
        <div className="grid grid-cols-2 gap-2 desk:grid-cols-3">
          {s.presses.map((p) => <Press key={p.label} press={p} />)}
        </div>
      )}
      {own(s, false)}
      {s.more && <Button variant="ghost" size="xs" iconRight="chevron-right" onClick={s.more.onClick}>{s.more.label ?? 'View all'}</Button>}
    </section>
  )
}

/**
 * HomeSections: The named runs a Home draws above Recents. The host passes them once and both Homes draw them: ChassisHome
 * stacked in one column with nothing round them, MobileHome as PhoneSections, its cards as rows down the page.
 *
 * @param {Array}   sections  `[{ id?, title, count?, strip?, more?: { label?, onClick }, cards?: [{ id, name, sub?, src?, media?, icon?, onClick }],
 *                            presses?: [{ label, icon?, accent?, onClick, menu? }], files?, content? }]`; a press's `menu` is rows or groups of `{ label, icon?, run }` it opens; a card's `media` is a node in place of the picture at `src`, as wide as the card and of its own shape, and cut to a 44 square where the card is a row; `files`, on mobile, is MobileFileList's, with the section's `onOpen`, `menu`, `onMenu` and `empty`; `strip` puts its cards in a row that scrolls sideways on mobile, for a Home with several sections; `more`, drawn only when given, says "View all" unless it has a label;
 *                            `content` is a node, or a function of `{ phone }`, for what cards and presses do not cover
 * @param {boolean} [phone=false]
 */
export default function HomeSections({ sections, phone = false }) {
  const One = phone ? PhoneHomeSection : DeskHomeSection
  const drawn = sections.map((s) => <One key={s.id ?? s.title} s={s} />)
  return phone ? drawn : <div className="flex flex-col gap-16 px-[34px] pt-[42px] pb-5 mobile:px-4" data-home-sections>{drawn}</div>
}
