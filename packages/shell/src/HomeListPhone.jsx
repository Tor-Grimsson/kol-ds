import { Button } from '@kolkrabbi/kol-component'
import MobileFileList from './MobileFileList.jsx'
import MobileFilterPress from './MobileFilterPress.jsx'
import MobileHome from './MobileHome.jsx'

/* taxonomy-ok: organism, a file browser's whole page on a phone */

const crumbOf = (topBar) => { const last = topBar?.props?.crumbs?.at?.(-1); return last?.label ?? last }

/**
 * HomeListPhone: ChassisHome's page on mobile. `MobileHome` from the props ChassisHome has: the title, its sections, then its files as rows,
 * the filters and the order behind one press that opens a rail from the foot, and room for the places bar.
 */
export default function HomeListPhone({ topBar, menu, lead, controls, filters, title, titleMenu, cards, cardProps = {}, list, scope, sections }) {
  const name = title ?? crumbOf(topBar)
  const actions = topBar?.props?.actions
  const { onOpen, onMenu, onSettings } = cardProps
  const sectioned = sections?.length > 0
  const files = cards && { files: cards, onOpen, onMenu: onMenu ?? onSettings }
  const own = !cards && (typeof list === 'function' ? list(cardProps) : list)
  return (
    <MobileHome key={scope} title={sectioned ? 'Home' : name} data-home-phone
      end={(
        <>
          {titleMenu}
          <MobileFilterPress filters={controls?.filters} sort={controls?.sort} />
          {menu && <Button variant="ghost" iconOnly="hamburger" aria-label="Menu" aria-expanded={menu.open} onClick={menu.onOpen} />}
        </>
      )}
      under={(actions || lead || filters) && <div className="flex flex-wrap items-center gap-2 px-(--kol-phone-margin) pb-3">{actions}{lead}{filters}</div>}
      sections={sectioned ? [...sections, { id: 'files', title: name, ...files, content: own || undefined }] : []}>
      {!sectioned && (files ? <MobileFileList {...files} /> : own)}
    </MobileHome>
  )
}
