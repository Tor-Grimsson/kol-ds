import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, Input, LabeledControlSection, PopoverPanel, Checkbox, useMobile, usePopover } from '@kolkrabbi/kol-component'
import { PhoneWindowRail } from '@kolkrabbi/kol-shell'
import { KIT_PAGES, KIT_PAGE_IDS, readKitOptions } from '../lib/kitOptions.js'
import LangToggle from './LangToggle.jsx'

/**
 * The export options: language, which numbered sections compile into the
 * kit, and the Role / Company the cover letter is addressed to.
 *
 * Everything writes straight to the URL query (lib/kitOptions.js, `?lang`):
 * the preview re-renders live, the Library's Open links carry the same query,
 * and the headless export reloads the very same URL, so what is set here is
 * exactly what compiles. `kit` = false (a layout treatment) shows language only.
 *
 * Two shells: `KitOptionsFields` is the bare form (ResumeFrame's rail
 * holds it); the default export is its button and popover, for a page of your own. Under 768 the button opens the phone's rail.
 *
 * ON THE SYSTEM'S PARTS (LayoutsAppPages, 2026-10-29, user: *"nothing here is DS, all inline"*): record had hand-built
 * the checkboxes, inputs and the floating panel; they are `Checkbox`, `Input`, `Button` and the `PopoverPanel` now.
 * The logic (everything in the URL) is record's, unchanged.
 */
export function KitOptionsFields({ kit = true }) {
  const [params, setParams] = useSearchParams()
  const { pages, role, company } = readKitOptions(params)

  const set = (next) => {
    const p = new URLSearchParams(params)
    const v = { pages, role, company, ...next }
    v.pages.length === KIT_PAGE_IDS.length ? p.delete('pages') : p.set('pages', v.pages.join(','))
    v.role ? p.set('role', v.role) : p.delete('role')
    v.company ? p.set('company', v.company) : p.delete('company')
    setParams(p, { replace: true })
  }

  const togglePage = (id) =>
    set({ pages: KIT_PAGE_IDS.filter((p) => (p === id ? !pages.includes(id) : pages.includes(p))) })

  return (
    <>
      <LabeledControlSection variant="editor" label="Language">
        <LangToggle className="max-w-[8rem]" />
      </LabeledControlSection>
      {kit && (
        <>
          <LabeledControlSection variant="editor" label="Pages in PDF">
            {KIT_PAGES.map((p, i) => (
              <Checkbox key={p.id} checked={pages.includes(p.id)} onChange={() => togglePage(p.id)} label={`${String(i + 1).padStart(2, '0')}  ${p.label}`} />
            ))}
          </LabeledControlSection>
          <LabeledControlSection variant="editor" label="Cover letter">
            <Input size="xs" placeholder="Role" value={role} onChange={(e) => set({ role: e.target.value })} />
            <Input size="xs" placeholder="Company" value={company} onChange={(e) => set({ company: e.target.value })} />
          </LabeledControlSection>
        </>
      )}
    </>
  )
}

export default function KitOptions({ kit = true }) {
  const [params] = useSearchParams()
  const { pages } = readKitOptions(params)
  const [open, setOpen] = useState(false)
  const phone = useMobile()
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-start', offset: 8 })

  if (phone) {
    return (
      <>
        <Button size="xs" variant="outline" aria-expanded={open} onClick={() => setOpen(true)}>
          {kit ? `Options · ${pages.length}/${KIT_PAGE_IDS.length}` : 'Options'}
        </Button>
        {open && <PhoneWindowRail title="Options" onClose={() => setOpen(false)}><KitOptionsFields kit={kit} /></PhoneWindowRail>}
      </>
    )
  }

  return (
    <>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex print:hidden">
        <Button size="xs" variant="outline" aria-expanded={open}>
          {kit ? `Options · ${pages.length}/${KIT_PAGE_IDS.length}` : 'Options'}
        </Button>
      </span>
      <PopoverPanel popover={popover} className="w-72 p-4">
        <KitOptionsFields kit={kit} />
      </PopoverPanel>
    </>
  )
}
