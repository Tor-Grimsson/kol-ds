import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CodeBlock, ToggleGroup } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const PAGE = [
  ['kol-doc-heading', 'A page title'],
  ['kol-doc-section-title', 'A section heading'],
  ['kol-doc-subsection-title', 'A heading inside a section'],
  ['kol-doc-lede', 'The sentence under a page title'],
  ['kol-doc-body', 'Running text on a page'],
  ['kol-doc-caption', 'A line under a picture or a table'],
]

const APP = [
  ['kol-ui-title', 'The title of a window or a rail'],
  ['kol-ui-rail-title', 'The name of what is selected, in a rail'],
  ['kol-ui-document', 'The name of the open file'],
  ['kol-ui-body', 'Body text in an app'],
  ['kol-ui-section', 'The heading of a group of controls'],
  ['kol-ui-label', 'The label of a control'],
  ['kol-ui-row', 'A row in a list or a menu'],
  ['kol-ui-help', 'Help under a control'],
  ['kol-ui-value', 'A value in a field'],
  ['kol-ui-meta', 'Small facts, such as a size or a date'],
]

const SETS = [
  ['kol-sans-display-02', 'A display line'],
  ['kol-sans-heading-03', 'A heading'],
]

const MODES = [
  { value: 'default', label: 'Default' },
  { value: 'inter', label: 'Inter' },
  { value: 'special-gothic', label: 'Special Gothic' },
  { value: 'malromur', label: 'Malromur' },
]

const FONT = `<html lang="en" data-theme-variant="kolbox" data-font="inter">`

const OWN = `:root {
  --kol-font-family-sans: 'Your Sans', sans-serif;
  --kol-font-family-mono: 'Your Mono', monospace;
}`

/** One role: its use, set in the role, and the size, line height, weight and font it computes here. */
function Role({ name, use, font }) {
  const ref = useRef(null)
  const [read, setRead] = useState('')
  useLayoutEffect(() => {
    const s = getComputedStyle(ref.current)
    setRead(`${parseFloat(s.fontSize)} / ${parseFloat(s.lineHeight) || s.lineHeight}, ${s.fontWeight}, ${s.fontFamily.split(',')[0].replace(/['"]/g, '')}`)
  }, [font])
  return (
    <li className="flex flex-col gap-2 border-t border-fg-08 py-4 first:border-t-0 first:pt-0">
      <p ref={ref} className={`${name} m-0 text-emphasis`}>{use}</p>
      <p className="kol-ui-body m-0 flex flex-wrap gap-x-3 text-meta"><code className="kol-doc-code-inline">{name}</code><span>{read}</span></p>
    </li>
  )
}

/** The type roles and the font modes. The mode switch sets the page's own root while the page is open. */
export default function TypePage() {
  const [font, setFont] = useState(() => document.documentElement.dataset.font ?? 'default')
  useEffect(() => {
    const was = document.documentElement.dataset.font
    return () => { if (was) document.documentElement.dataset.font = was; else delete document.documentElement.dataset.font }
  }, [])
  const pick = (next) => {
    if (next !== 'default') document.documentElement.dataset.font = next
    else delete document.documentElement.dataset.font
    setFont(next)
  }
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title="Type" lede="Set text with a role class. The role holds the font, the size, the line height and the weight." />
      <DocSection id="fonts" title="Fonts">
        <p className="kol-doc-body"><code className="kol-doc-code-inline">data-font</code> on the root picks the font mode. With none, the display and heading sets are TG Rot and the roles below are Inter. Inter and Special Gothic change the display and heading sets; Malromur changes the roles too.</p>
        <ToggleGroup size="md" value={font} onChange={pick} options={MODES} ariaLabel="Font" />
        <ul className="m-0 flex flex-col">{SETS.map(([name, use]) => <Role key={name} name={name} use={use} font={font} />)}</ul>
        <div className="[&>*]:m-0"><CodeBlock language="html" filename="index.html" code={FONT} /></div>
        <p className="kol-doc-body">A mode loads its font from <code className="kol-doc-code-inline">/fonts/</code>, so serve the files from your public folder. To use a font of your own, set the families after the theme import.</p>
        <div className="[&>*]:m-0"><CodeBlock language="css" filename="src/index.css" code={OWN} /></div>
      </DocSection>
      <DocSection id="page-roles" title="Page roles">
        <p className="kol-doc-body">For documents and sites, like this page.</p>
        <ul className="m-0 flex flex-col">{PAGE.map(([name, use]) => <Role key={name} name={name} use={use} font={font} />)}</ul>
      </DocSection>
      <DocSection id="app-roles" title="App roles">
        <p className="kol-doc-body">For tools: windows, rails and controls.</p>
        <ul className="m-0 flex flex-col">{APP.map(([name, use]) => <Role key={name} name={name} use={use} font={font} />)}</ul>
      </DocSection>
    </div>
  )
}
