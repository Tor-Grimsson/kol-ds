import { CodeBlock } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const SKILL = 'https://raw.githubusercontent.com/Tor-Grimsson/kol-ds/main/skills/kol/SKILL.md'

const PROJECT = `mkdir -p .claude/skills/kol
curl -fsSL ${SKILL} -o .claude/skills/kol/SKILL.md`

const USER = `mkdir -p ~/.claude/skills/kol
curl -fsSL ${SKILL} -o ~/.claude/skills/kol/SKILL.md`

const PROMPTS = [
  'Set up KOL in this Vite app, in kolbox, with dark mode.',
  'Build a settings page with a name field, an email field and a Save button, using KOL parts.',
  'Make the accent green in light and dark.',
  'Add a sidebar that collapses to icons, with Home, Files and Settings.',
]

/** The KOL skill for Claude Code: how to get it and what to ask. */
export default function Skills() {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title="Skills" lede="The KOL skill teaches Claude Code the parts, the tokens and how to install them." />
      <DocSection id="install" title="Install the skill">
        <p className="kol-doc-body">For one project, from its root:</p>
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={PROJECT} /></div>
        <p className="kol-doc-body">For every project on your machine:</p>
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={USER} /></div>
        <p className="kol-doc-body">Claude Code finds it the next time it starts. Type <code className="kol-doc-code-inline">/kol</code> to load it by hand.</p>
      </DocSection>
      <DocSection id="knows" title="What it knows">
        <ul className="kol-doc-body m-0 flex list-disc flex-col gap-2 pl-5">
          <li>Which package holds which parts, and to use only what a package exports.</li>
          <li>The install lines, the CSS order and the Vite setting.</li>
          <li>Kolbox, dark mode and the colour and type tokens.</li>
        </ul>
      </DocSection>
      <DocSection id="prompts" title="Try it">
        <ul className="m-0 flex flex-col gap-3">
          {PROMPTS.map((p) => <li key={p} className="kol-doc-body rounded-[var(--kol-radius-12)] bg-[var(--kol-ui-field)] px-4 py-3">{p}</li>)}
        </ul>
      </DocSection>
    </div>
  )
}
