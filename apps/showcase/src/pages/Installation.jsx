import { CodeBlock } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const INSTALL = 'pnpm add @kolkrabbi/kol-theme @kolkrabbi/kol-icons @kolkrabbi/kol-component'

const CSS = `@import "tailwindcss";

@source "../node_modules/@kolkrabbi/kol-component/src";
@source "../node_modules/@kolkrabbi/kol-icons/src";

@import "@kolkrabbi/kol-theme";`

const VITE = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ['react', 'react-dom'] },
})`

const HTML = `<html lang="en" data-theme-variant="kolbox">`

const USE = `import { Button } from '@kolkrabbi/kol-component'

export default function App() {
  return <Button size="md" variant="accent">Save</Button>
}`

/** How to add KOL to an app. */
export default function Installation() {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title="Installation" lede="Add KOL to a React app built with Vite and Tailwind 4." />
      <DocSection id="packages" title="Install the packages">
        <p className="kol-doc-body">The theme, the icons and the components. Every other package installs the same way, by its own name.</p>
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={INSTALL} /></div>
        <p className="kol-doc-body">npm, yarn and bun take the same names.</p>
      </DocSection>
      <DocSection id="css" title="Import the CSS">
        <p className="kol-doc-body">The packages ship their source, so Tailwind has to read it. Add one <code className="kol-doc-code-inline">@source</code> line for each KOL package you install, then the theme, in this order.</p>
        <div className="[&>*]:m-0"><CodeBlock language="css" filename="src/index.css" code={CSS} /></div>
      </DocSection>
      <DocSection id="react" title="One React">
        <p className="kol-doc-body">Two copies of React break hooks. Tell Vite to use one.</p>
        <div className="[&>*]:m-0"><CodeBlock language="js" filename="vite.config.js" code={VITE} /></div>
      </DocSection>
      <DocSection id="kolbox" title="Set the style">
        <p className="kol-doc-body">Kolbox is the style this site shows. Set it on the root.</p>
        <div className="[&>*]:m-0"><CodeBlock language="html" filename="index.html" code={HTML} /></div>
      </DocSection>
      <DocSection id="fonts" title="Serve the fonts">
        <p className="kol-doc-body">The theme asks for its fonts at <code className="kol-doc-code-inline">/fonts/</code>. The packages do not carry the files, so put them in your public folder. The Type page says which fonts each mode loads.</p>
      </DocSection>
      <DocSection id="use" title="Use a part">
        <div className="[&>*]:m-0"><CodeBlock language="jsx" filename="src/App.jsx" code={USE} /></div>
      </DocSection>
    </div>
  )
}
