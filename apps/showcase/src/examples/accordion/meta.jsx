import {
  Accordion,
  AccordionPanel,
} from '@kolkrabbi/kol-component'

export const title = 'Meta'
export const text = 'Use `meta` for a short note beside the title.'

export default function AccordionMeta() {
  return (
    <Accordion className="w-full max-w-md">
      <AccordionPanel title="Overview" meta="2 min">
        What the course covers.
      </AccordionPanel>
      <AccordionPanel title="Setup" meta="5 min">
        What to install before you start.
      </AccordionPanel>
    </Accordion>
  )
}
