import {
  Accordion,
  AccordionPanel,
} from '@kolkrabbi/kol-component'

export default function AccordionBasic() {
  return (
    <Accordion className="w-full max-w-md">
      <AccordionPanel title="What paper are the prints made on?" defaultOpen>
        Every print is made on 310 g cotton rag with pigment
        inks. The paper is matte, acid free and made to last
        for decades.
      </AccordionPanel>
      <AccordionPanel title="Does the print come framed?">
        Prints are sent unframed, rolled in a hard tube. Each
        one has a white border, so it fits a standard frame
        without trimming.
      </AccordionPanel>
      <AccordionPanel title="How many copies are there?">
        Each edition is limited to fifty. Every copy is
        numbered and signed by hand, and comes with a
        certificate.
      </AccordionPanel>
    </Accordion>
  )
}
