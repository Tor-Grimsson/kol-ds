import { Button } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const FILE = 'https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH'

/** The KOL library in Figma. */
export default function Figma() {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10">
      <DocHeader title="Figma" lede="The same colours, type and parts as the code, in one Figma library." />
      <DocSection id="file" title="The file">
        <p className="kol-doc-body">The library is <Button variant="text" href={FILE} target="_blank" rel="noopener noreferrer" className="h-auto! border-0! p-0! [font:inherit]! tracking-[inherit]!">library--kol-ds-ui</Button>. Open it and duplicate it to your drafts, or publish it to your team.</p>
      </DocSection>
      <DocSection id="use" title="Use it in a file">
        <ol className="kol-doc-body m-0 flex list-decimal flex-col gap-2 pl-5">
          <li>Open the Assets panel and press the book icon for Libraries.</li>
          <li>Turn on library--kol-ds-ui.</li>
          <li>Drag parts from Assets. Pick colours and text styles from their own lists.</li>
        </ol>
      </DocSection>
      <DocSection id="names" title="The names">
        <p className="kol-doc-body">A variable has the CSS name without <code className="kol-doc-code-inline">--kol-</code>, with a slash for the first dash: <code className="kol-doc-code-inline">--kol-accent-tint</code> is <code className="kol-doc-code-inline">accent/tint</code>. Light, dark and kolbox are modes of the same variables, so a frame switches with the mode it is set to.</p>
        <p className="kol-doc-body">Parts have the names they have in code: a Button in Figma is the <code className="kol-doc-code-inline">Button</code> you import.</p>
      </DocSection>
    </div>
  )
}
