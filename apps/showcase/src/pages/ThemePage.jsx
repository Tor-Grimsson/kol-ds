import { CodeBlock, Swatch } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const GROUPS = [
  ['Surfaces', [
    ['--kol-surface-primary', 'The page, and most of what sits on it.'],
    ['--kol-surface-on-primary', 'Text and icons on the page. Every ink step is mixed from it.'],
    ['--kol-surface-secondary', 'Menus, windows and cards.'],
    ['--kol-surface-on-secondary', 'Text and icons on menus, windows and cards.'],
    ['--kol-surface-tertiary', 'A ground one step from the page.'],
    ['--kol-surface-sunken', 'A ground set below the page.'],
    ['--kol-surface-deep', 'The deepest ground.'],
    ['--kol-surface-inverse', 'The opposite of the page.'],
    ['--kol-surface-on-inverse', 'Text and icons on the opposite of the page.'],
  ]],
  ['Accent', [
    ['--kol-accent-primary', 'The one accent: the main button, what is on, what is chosen.'],
    ['--kol-accent-on-primary', 'Text and icons on the accent.'],
  ]],
  ['Controls', [
    ['--kol-ui-field', 'A field or a button at rest.'],
    ['--kol-ui-field-hover', 'A field or a button under the pointer.'],
    ['--kol-ui-field-strong', 'A button pressed, or a toggle that is on.'],
    ['--kol-ui-line', 'A line between two areas.'],
    ['--kol-ui-line-strong', 'A line that has to be seen.'],
    ['--kol-ui-icon', 'An icon at rest.'],
    ['--kol-ui-selected', 'The selected row. Worked out from the accent.'],
    ['--kol-ui-selected-ink', 'Text on the selected row. Worked out from the accent.'],
    ['--kol-focus-ring', 'The ring drawn when you move with Tab.'],
  ]],
  ['Status', [
    ['--ui-error', 'Something went wrong.'],
    ['--ui-warning', 'Something needs a look.'],
    ['--ui-success', 'Something went right.'],
    ['--ui-info', 'Something to know.'],
  ]],
]

const OWN = `:root[data-theme-variant="kolbox"] {
  --kol-accent-primary: oklch(0.55 0.12 160);
  --kol-accent-on-primary: oklch(1 0 0);
}

:root[data-theme-variant="kolbox"][data-theme="dark"] {
  --kol-accent-primary: oklch(0.75 0.1 160);
  --kol-accent-on-primary: oklch(0.2 0 0);
}

@media (prefers-color-scheme: dark) {
  :root[data-theme-variant="kolbox"]:not([data-theme]) {
    --kol-accent-primary: oklch(0.75 0.1 160);
    --kol-accent-on-primary: oklch(0.2 0 0);
  }
}`

/** One colour name: its line, and its swatch in light and in dark. */
const Row = ({ token, line }) => (
  <li className="flex items-center gap-4 py-3">
    <span data-theme="light" className="flex shrink-0"><Swatch frame hex={`var(${token})`} size={32} title={`${token}, light`} /></span>
    <span data-theme="dark" className="flex shrink-0"><Swatch frame hex={`var(${token})`} size={32} title={`${token}, dark`} /></span>
    <span className="flex min-w-0 flex-col gap-1">
      <code className="kol-doc-code-inline w-fit">{token}</code>
      <span className="kol-ui-body text-body">{line}</span>
    </span>
  </li>
)

/** The colours a consumer sets, live in light and dark. */
export default function ThemePage() {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title="Theme" lede="The colours you can set. Each is shown in light, then in dark." />
      {GROUPS.map(([group, rows]) => (
        <DocSection key={group} id={group.toLowerCase()} title={group}>
          <ul className="m-0 flex flex-col">{rows.map(([token, line]) => <Row key={token} token={token} line={line} />)}</ul>
        </DocSection>
      ))}
      <DocSection id="set-your-own" title="Set your own">
        <p className="kol-doc-body">Write your values after the theme import. Light goes on the root, dark on the root with <code className="kol-doc-code-inline">data-theme="dark"</code>, and the system's dark in the media query. Every step worked out from a colour follows it.</p>
        <div className="[&>*]:m-0"><CodeBlock language="css" filename="src/index.css" code={OWN} /></div>
      </DocSection>
    </div>
  )
}
