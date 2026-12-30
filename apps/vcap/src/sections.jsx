import { useMemo, useState } from 'react'
import { Table, TabsRow } from '@kolkrabbi/kol-component'
import { TerminalWindow } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'
import { consoleProgram } from './console.js'
import { C, Code, K, Muted, Section, Steps } from './Page.jsx'

const MODES = [{ value: 'still', label: 'still' }, { value: 'typed', label: 'typed' }, { value: 'live', label: 'live' }]

/** Console: vcap in Chrome's console, in a terminal window: all of it at once, typed out, or a prompt to type vcap's calls into. */
export function Console() {
  const [mode, setMode] = useState('still')
  const program = useMemo(() => consoleProgram(mode), [mode])
  return (
    <figure className="m-0 mb-14 flex flex-col gap-3" data-vcap-console>
      <TabsRow variant="chip" ariaLabel="console" tabs={MODES} value={mode} onChange={setMode} />
      <TerminalWindow key={mode} program={program} size="m" />
    </figure>
  )
}

export const Quickstart = ({ mark }) => (
  <Section id="quickstart" mark={mark}>
    <Steps>
      <li>open devtools on any page <K>⌘⌥I</K> <span className="mx-1 text-oq-32">/</span> <K>F12</K> → console tab</li>
      <li>type a command and press enter<Code>{`vcap.start('.dialog', { margin: 20, duration: 5000 })`}</Code></li>
      <li>press the hotkey to begin. recording auto-stops after the duration (or press the hotkey again to stop manually). file downloads.</li>
    </Steps>
  </Section>
)

const name = (text) => <code className="bg-transparent p-0 font-medium text-surface-on-primary">{text}</code>

const CALLS = [
  ['vcap.start(selector?, options?)', <>arm a capture. validates the selector and options, applies isolation/scroll, and stores the pending config. press the hotkey to actually begin recording.<br />accepts either <C>{`vcap.start('.selector', {…})`}</C> or <C>{`vcap.start({ selector: '.x', … })`}</C>.<br />omit <C>selector</C> (or pass no args) to record the entire viewport.</>],
  ['vcap.stop()', <>stop the current recording. equivalent to pressing the hotkey while recording. if auto-stop (<C>duration</C>) is set, this isn't needed.</>],
  ['vcap.config(options)', <>set per-session defaults in the current page. later calls to <C>vcap.start()</C> inherit these unless overridden. returns the merged config.</>],
  ['vcap.status()', <>returns <C>{`{ mode: 'idle' | 'armed' | 'recording' }`}</C>.</>],
  ['vcap.capabilities()', <>returns the current browser's encoder support: <C>{'{ mp4H264, webmVp9, webmVp8, webmAlpha }'}</C>.</>],
  ['vcap.help()', 'print a compact reference to the console.'],
].map(([id, notes]) => ({ id, notes }))

const CALL_COLUMNS = [
  { header: 'call', accessor: 'id', render: (r) => name(r.id) },
  { header: 'notes', accessor: 'notes', wrap: true },
]

export const Api = ({ mark }) => (
  <Section id="api" mark={mark}><Table variant="simple" width="column" caption="api" columns={CALL_COLUMNS} rows={CALLS} /></Section>
)

const OPTIONS = [
  ['selector', 'string | null', 'null', 'css selector. must match exactly one element. null = full viewport.'],
  ['margin', 'number', '0', 'css px of surrounding context added to the crop rect.'],
  ['scale', '0.5 | 1 | 2', '2', <>output px per css px. capped at device dpr (retina = 2). use <C>1</C> or <C>0.5</C> for smaller files.</>],
  ['duration', 'number | null', 'null', <>milliseconds. null = manual stop via hotkey or <C>vcap.stop()</C>.</>],
  ['format', "'auto' | 'mp4' | 'webm'", "'auto'", 'auto picks mp4/h264 when opaque, webm/vp9 when transparent. mp4 has no alpha — transparent recording forces webm.'],
  ['isolate', "false | 'hide' | 'clone'", 'false', "false = record in-context. 'hide' hides other elements via visibility. 'clone' is reserved (falls back to 'hide' in v0.1)."],
  ['background', 'string | null', 'null', <>only valid with <C>isolate</C>. <C>'transparent'</C> forces webm. otherwise a css color string.</>],
  ['stripEffects', 'boolean', 'false', <>removes <C>filter</C>, <C>backdrop-filter</C>, <C>box-shadow</C>, <C>mix-blend-mode</C> on ancestors of the target. recompose in post.</>],
  ['scrollIntoView', 'boolean', 'true', 'scrolls the target into the viewport before arming.'],
  ['filename', 'string | null', 'null', 'output filename without extension. null = timestamped.'],
].map(([id, type, fallback, notes]) => ({ id, type, fallback, notes }))

const COLUMNS = [
  { header: 'name', accessor: 'id', render: (r) => name(r.id) },
  { header: 'type', accessor: 'type' },
  { header: 'default', accessor: 'fallback' },
  { header: 'notes', accessor: 'notes', wrap: true },
]

export const Options = ({ mark }) => (
  <Section id="options" mark={mark}>
    <Table variant="simple" width="column" caption="options" columns={COLUMNS} rows={OPTIONS} />
  </Section>
)

const RECIPES = [
  ['record a dialog with context', `vcap.start('.dialog', { margin: 20, duration: 5000 })`],
  ['transparent capture of an isolated element', `vcap.start('button.primary', {\n  isolate: 'hide',\n  background: 'transparent',\n  stripEffects: true,\n  margin: 12\n})`],
  ['quarter-size quick test', `vcap.start('.hero', { scale: 0.5, duration: 2000 })`],
  ['full viewport, manual stop', `vcap.start()`],
  ['pin session defaults (this page only)', `vcap.config({ scale: 1, format: 'webm', margin: 16 })`],
  ['transcode webm → prores 4444 for editing', `ffmpeg -i vcap.webm -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le out.mov`, 'bash'],
]

export const Recipes = ({ mark }) => (
  <Section id="recipes" mark={mark}>
    {RECIPES.map(([title, code, language]) => (
      <div key={title}>
        <h3 className="mt-5 mb-1.5 text-[12px] font-medium tracking-[0.02em] lowercase">{title}</h3>
        <Code language={language}>{code}</Code>
      </div>
    ))}
  </Section>
)

/** Lines: lines of text as a KOL table, one a row. */
export const Lines = ({ title, rows }) => (
  <Table variant="simple" width="column" caption={title} columns={[{ header: title, accessor: 'text', wrap: true }]} rows={rows.map((text, id) => ({ id, text }))} />
)

const NOTES = [
  <>vcap needs <C>{'<all_urls>'}</C> content scripts so <C>window.vcap</C> is present in every page's console. no network access, no page data is transmitted.</>,
  <>starting a recording requires a user gesture (the hotkey). console calls to <C>vcap.start()</C> can't start tabCapture directly — chrome blocks that for security.</>,
  'mp4 in-browser (h264) does not support alpha. transparent output is always webm; transcode to prores 4444 if you need a davinci-friendly alpha file.',
  <><C>scale</C> above device dpr (supersampling via the chrome debugger api) is not in v0.1. retina gives you 2x for free.</>,
  'built for chromium browsers. not compatible with firefox or safari.',
]
const SITE_NOTE = "the extension's own options page (chrome extensions → vcap → details → extension options) adds live panels the static site can't: defaults form, capabilities probe, recording history."

export const NotesSection = ({ mark, site = true }) => (
  <Section id="notes" mark={mark}><Lines title="note" rows={site ? [...NOTES, SITE_NOTE] : NOTES} /></Section>
)

export { Muted }
