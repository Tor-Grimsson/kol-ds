import { CodeBlock } from '@kolkrabbi/kol-component'
import { ThemeToggle, useTheme } from '@kolkrabbi/kol-framework'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const ROOT = `<html lang="en" data-theme-variant="kolbox" data-theme="dark">`

const BOOT = `<script>
  try {
    var t = localStorage.getItem('kol-theme')
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
  } catch (e) {}
</script>`

const HOOK = `import { ThemeToggle, useTheme } from '@kolkrabbi/kol-framework'

export function ModeButton() {
  const { theme, setTheme } = useTheme()
  return <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme}</button>
}

export function Toolbar() {
  return <ThemeToggle />
}`

/** Light and dark, and how a page picks one. */
export default function DarkMode() {
  const { theme, mode } = useTheme()
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title="Dark mode" lede="Every part is drawn in light and dark. The root of the page says which." />
      <DocSection id="root" title="Set it on the root">
        <p className="kol-doc-body"><code className="kol-doc-code-inline">data-theme="dark"</code> or <code className="kol-doc-code-inline">"light"</code> on the html element. With neither, the page follows the system.</p>
        <div className="[&>*]:m-0"><CodeBlock language="html" filename="index.html" code={ROOT} /></div>
      </DocSection>
      <DocSection id="boot" title="Before the first paint">
        <p className="kol-doc-body">A saved choice is kept in <code className="kol-doc-code-inline">localStorage</code> under <code className="kol-doc-code-inline">kol-theme</code>. Read it in the head, so the page never flashes the other mode.</p>
        <div className="[&>*]:m-0"><CodeBlock language="html" filename="index.html" code={BOOT} /></div>
      </DocSection>
      <DocSection id="react" title="In React">
        <p className="kol-doc-body"><code className="kol-doc-code-inline">useTheme</code> reads and sets the mode. <code className="kol-doc-code-inline">ThemeToggle</code> is the button for it. Both write the root and the saved choice.</p>
        <div className="[&>*]:m-0"><CodeBlock language="jsx" code={HOOK} /></div>
        <div className="flex items-center gap-4 rounded-[var(--kol-radius-12)] border border-fg-08 p-8">
          <ThemeToggle fill="subtle" size="md" />
          <p className="kol-ui-body text-meta">Now {theme}{mode === 'system' ? ', from the system' : ''}.</p>
        </div>
      </DocSection>
    </div>
  )
}
