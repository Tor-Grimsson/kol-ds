import { Badge, Button, ButtonBase, CardSection, MobileFileRow, Text } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { PhoneRow } from './PhonePage.jsx'
import { PhonePress, PhoneSection, PhoneStack, PhoneStrip } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, the sections over Recents on a Home, one shape for the desk and the phone */

const own = (s, phone) => (typeof s.content === 'function' ? s.content({ phone }) : s.content)

function PhoneHomeSection({ s }) {
  return (
    <PhoneSection title={s.title} count={s.count} more={s.more && (s.more.label ?? 'View all')} onMore={s.more?.onClick}>
      {s.cards?.length > 0 && !s.strip && (
        <div className="flex flex-col px-(--kol-phone-margin)">
          {s.cards.map((c) => (
            <PhoneRow key={c.id} title={c.name} sub={c.sub} onClick={c.onClick} lead={(c.src || c.icon) && (
              <span className="flex size-11 items-center justify-center overflow-hidden rounded-(--kol-phone-ctl-radius) bg-ui-field text-oq-64">
                {c.src ? <img alt="" src={c.src} className="size-full object-cover" /> : <IconLoader name={c.icon} size={20} />}
              </span>
            )} />
          ))}
        </div>
      )}
      {s.cards?.length > 0 && s.strip && (
        <PhoneStrip>
          {s.cards.map((c) => <MobileFileRow key={c.id} variant="card" src={c.src} glyph={c.icon} name={c.name} sub={c.sub} onClick={c.onClick} />)}
        </PhoneStrip>
      )}
      {s.presses?.length > 0 && (
        <PhoneStack>
          {s.presses.map((p) => <PhonePress key={p.label} icon={p.icon} tone={p.accent ? 'accent' : 'plain'} onClick={p.onClick}>{p.label}</PhonePress>)}
        </PhoneStack>
      )}
      {own(s, true)}
    </PhoneSection>
  )
}

function DeskHomeSection({ s }) {
  return (
    <CardSection title={s.title} action={s.count != null && <Badge size="sm">{s.count}</Badge>} data-home-section>
      {s.cards?.length > 0 && (
        <div className="grid grid-cols-2 gap-4 desk:grid-cols-3">
          {s.cards.map((c) => (
            <ButtonBase key={c.id} hover={false} onClick={c.onClick} className="flex min-w-0 flex-col gap-2 text-left">
              <span className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-(--kol-radius-4) bg-ui-field text-oq-48">
                {c.src ? <img alt="" src={c.src} className="size-full object-cover" /> : c.icon && <IconLoader name={c.icon} size={24} />}
              </span>
              <Text variant="row" ink="emphasis" className="w-full truncate">{c.name}</Text>
              {c.sub && <Text variant="meta" ink="body" className="w-full truncate">{c.sub}</Text>}
            </ButtonBase>
          ))}
        </div>
      )}
      {s.presses?.length > 0 && (
        <div className="grid grid-cols-2 gap-2 desk:grid-cols-3">
          {s.presses.map((p) => <Button key={p.label} variant={p.accent ? 'accent' : 'primary'} size="md" iconLeft={p.icon} className="w-full" onClick={p.onClick}>{p.label}</Button>)}
        </div>
      )}
      {own(s, false)}
      {s.more && <Button variant="ghost" size="xs" iconRight="chevron-right" onClick={s.more.onClick}>{s.more.label ?? 'View all'}</Button>}
    </CardSection>
  )
}

/**
 * HomeSections: The named runs a Home draws above Recents. The host passes them once and both Homes draw them: CatalogHome
 * as boxes on the desk, HomePhone as PhoneSections, its cards as rows down the page.
 *
 * @param {Array}   sections  `[{ id?, title, count?, strip?, more?: { label?, onClick }, cards?: [{ id, name, sub?, src?, icon?, onClick }],
 *                            presses?: [{ label, icon?, accent?, onClick }], content? }]`; `strip` puts its cards in a row that scrolls sideways on mobile, for a Home with several sections; `more`, drawn only when given, says "View all" unless it has a label;
 *                            `content` is a node, or a function of `{ phone }`, for what cards and presses do not cover
 * @param {boolean} [phone=false]
 */
export default function HomeSections({ sections, phone = false }) {
  const One = phone ? PhoneHomeSection : DeskHomeSection
  const drawn = sections.map((s) => <One key={s.id ?? s.title} s={s} />)
  return phone ? drawn : <div className="flex flex-col gap-6 px-[34px] pt-[22px] mobile:px-4" data-home-sections>{drawn}</div>
}
