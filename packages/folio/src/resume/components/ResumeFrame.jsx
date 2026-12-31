import { useState } from 'react'
import { A4Canvas, Button, ChassisEditor, LabeledControlSection, Rail, RailHeader, ZoomBar, useMobile } from '@kolkrabbi/kol-component'
import { PhoneWindowRail } from '@kolkrabbi/kol-shell'

const UNFRAME = 'print:h-auto print:overflow-visible print:[&_main[data-canvas]]:overflow-visible print:[&_div:has(>main[data-canvas])]:block'

/**
 * ResumeFrame: a resume's pages on their canvas, with everything that changes them in the Chassis's right rail. Under 768
 * the pages stand on the page and Options opens the same controls in the phone's rail.
 *
 * @param {string}    title        the rail's title
 * @param {ReactNode} controls     the rail's body: LabeledControlSections
 * @param {ReactNode} actions      what makes the file, under the controls
 * @param {ReactNode} children     the pages
 * @param {string}    [className]  the frame's height, `min-h-0 flex-1` in a column when unset
 */
export default function ResumeFrame({ title, controls, actions, children, className = 'min-h-0 flex-1' }) {
  const mobile = useMobile()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [zoom, setZoom] = useState(null)
  if (mobile) {
    return (
      <>
        <div className="flex flex-wrap items-center gap-2 px-(--kol-phone-margin) py-3 print:hidden">
          <Button size="xs" variant="outline" aria-expanded={open} onClick={() => setOpen(true)}>Options</Button>
          {actions}
        </div>
        {open && <PhoneWindowRail title="Options" onClose={() => setOpen(false)}><div className="flex flex-col gap-4">{controls}</div></PhoneWindowRail>}
        <A4Canvas>{children}</A4Canvas>
      </>
    )
  }
  return (
    <div className={`print:h-auto ${className}`} data-resume-frame>
      <ChassisEditor docked className={UNFRAME} rightHidden={hidden} onRightHidden={setHidden}
        right={(
          <Rail mode="docked" side="right" aria-label={title} className="print:hidden" header={<RailHeader docked title={title} />}>
            {controls}
            <LabeledControlSection variant="editor" label="Export"><div className="flex flex-wrap items-center gap-2">{actions}</div></LabeledControlSection>
            <LabeledControlSection variant="editor" label="Zoom"><ZoomBar value={zoom ?? 1} max={4} onChange={setZoom} /></LabeledControlSection>
          </Rail>
        )}>
        <A4Canvas zoom={zoom} onZoom={setZoom}>{children}</A4Canvas>
      </ChassisEditor>
    </div>
  )
}
