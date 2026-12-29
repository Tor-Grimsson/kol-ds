import { useContext, useLayoutEffect } from 'react'
import { CodeBlock, Table } from '@kolkrabbi/kol-component'
import { KEYS as DATABASE_KEYS, FLAGS as DATABASE_FLAGS, database } from '@kolkrabbi/kol-database-cli/program'
import { SCOPES } from '@kolkrabbi/kol-database/core'
import { adapter, groups } from '@kolkrabbi/kol-database/sample'
import { KEYS as PULSE_KEYS, FLAGS as PULSE_FLAGS, pulse } from '@kolkrabbi/kol-pulse/program'
import { ShellTocCollapsedContext } from '@kolkrabbi/kol-shell'
import { TerminalWindow } from '@kolkrabbi/kol-terminal'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const kept = (key) => ({
  load: () => { try { return JSON.parse(localStorage.getItem(key) ?? '{}') } catch { return {} } },
  save: (settings) => { try { localStorage.setItem(key, JSON.stringify(settings)) } catch { return } },
})
const store = {
  getItem: (key) => { try { return localStorage.getItem(key) } catch { return null } },
  setItem: (key, value) => localStorage.setItem(key, value),
}

export const PROGRAMS = {
  Pulse: {
    text: 'A site\'s visitors and deploys, live in the terminal.',
    program: pulse({ ...kept('kol-showcase-pulse') }),
    code: 'npx @kolkrabbi/kol-pulse',
    keys: PULSE_KEYS,
    flags: PULSE_FLAGS,
    data: 'It reads the screen on show again every 30 seconds. This feed is the studio\'s own.',
  },
  'Database CLI': {
    text: 'The tables of a database, a query and its result, in the terminal.',
    program: database({ adapter, groups, store, storageKey: 'kol-showcase-database-cli' }),
    code: 'npx @kolkrabbi/kol-database-cli shop.db',
    keys: DATABASE_KEYS,
    flags: DATABASE_FLAGS,
    data: 'It opens SQLite, DuckDB, Parquet and CSV files, read only. DuckDB, Parquet and CSV need the duckdb command. This one is a small sample.',
  },
  vcap: {
    text: 'A Chrome extension that records one element of a tab as video, started from the console.',
    code: "vcap.start('.dialog', { margin: 20, duration: 5000 })",
    language: 'js',
    link: { href: 'https://vcap.kolkrabbi.io', label: 'vcap.kolkrabbi.io' },
    keys: [
      { label: '⌘⇧V', about: 'Begins the recording that vcap.start() prepared. Ctrl+Shift+V on Windows and Linux.' },
      { label: 'vcap.stop()', about: 'Ends the recording. The hotkey does too.' },
      { label: 'vcap.help()', about: 'Lists every command and option in the console.' },
    ],
    flagsTitle: 'Options',
    flags: [
      { flag: 'selector', about: 'The element to record. Without one, the whole tab.' },
      { flag: 'margin', about: 'Pixels kept around the element.' },
      { flag: 'scale', about: 'Video pixels for each pixel of the page: 0.5, 1 or 2.' },
      { flag: 'duration', about: 'Milliseconds until it stops by itself. Without one, it runs until it is stopped.' },
      { flag: 'format', about: 'mp4, webm or auto.' },
      { flag: 'scrollIntoView', about: 'Scrolls the element into view first.' },
      { flag: 'isolate', about: 'Hides everything but the element.' },
      { flag: 'background', about: 'The colour behind an isolated element, or transparent.' },
      { flag: 'filename', about: 'The name of the file. Without one, it is made from the time.' },
      { flag: 'stripEffects', about: 'Takes shadows and blurs off the page around it.' },
    ],
    data: 'The video is saved to Downloads. Nothing is sent off the device.',
  },
}

const KEY_COLUMNS = [
  { header: 'Key', accessor: 'label', render: (r) => <code>{r.label}</code> },
  { header: 'What it does', accessor: 'about', wrap: true },
]
const PLACE = { header: 'Where', accessor: 'scope', render: (r) => SCOPES[r.scope] }
const FLAG_COLUMNS = [
  { header: 'Name', accessor: 'flag', render: (r) => <code>{r.flag}</code> },
  { header: 'What it does', accessor: 'about', wrap: true },
]

/** A program's page: its name and sentence, the program running, the line to run, its keys, its flags and its data. */
export default function CliPage({ name }) {
  const { text, program, code, language = 'bash', link, keys, flags, flagsTitle = 'Flags', data } = PROGRAMS[name]
  const setToc = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setToc?.(true)
    return () => setToc?.(false)
  }, [setToc])
  const listed = keys.filter((k) => k.about)
  return (
    <article className="flex w-full min-w-0 flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title={name} lede={text} />
      {program && <TerminalWindow program={program} />}
      <DocSection id="run" title="Run it">
        <div className="[&>*]:m-0"><CodeBlock language={language} code={code} /></div>
        {link && <p className="kol-doc-body"><a href={link.href} target="_blank" rel="noreferrer">{link.label}</a></p>}
      </DocSection>
      <DocSection id="keys" title="Keys">
        <div className="overflow-x-auto"><Table variant="simple" width="column" columns={listed.some((k) => k.scope) ? [...KEY_COLUMNS, PLACE] : KEY_COLUMNS} rows={listed.map((k) => ({ id: k.label, ...k }))} /></div>
      </DocSection>
      <DocSection id="flags" title={flagsTitle}>
        <div className="overflow-x-auto"><Table variant="simple" width="column" columns={FLAG_COLUMNS} rows={flags.map((f) => ({ id: f.flag, ...f }))} /></div>
      </DocSection>
      <DocSection id="data" title="Data">
        <p className="kol-doc-body">{data}</p>
      </DocSection>
    </article>
  )
}
