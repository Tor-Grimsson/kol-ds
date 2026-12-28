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

const PROGRAMS = {
  Pulse: {
    text: 'A site\'s visitors and deploys, live in the terminal.',
    program: pulse({ ...kept('kol-showcase-pulse') }),
    code: 'npx @kolkrabbi/kol-pulse',
    keys: PULSE_KEYS,
    flags: PULSE_FLAGS,
    data: 'It reads the screen on show again every 30 seconds. This feed is the studio\'s own.',
  },
  Database: {
    text: 'The tables of a database, a query and its result, in the terminal.',
    program: database({ adapter, groups, store, storageKey: 'kol-showcase-database-cli' }),
    code: 'npx @kolkrabbi/kol-database-cli shop.db',
    keys: DATABASE_KEYS,
    flags: DATABASE_FLAGS,
    data: 'It opens SQLite, DuckDB, Parquet and CSV files, read only. DuckDB, Parquet and CSV need the duckdb command. This one is a small sample.',
  },
}

const KEY_COLUMNS = [
  { header: 'Key', accessor: 'label', render: (r) => <code>{r.label}</code> },
  { header: 'What it does', accessor: 'about', wrap: true },
]
const PLACE = { header: 'Where', accessor: 'scope', render: (r) => SCOPES[r.scope] }
const FLAG_COLUMNS = [
  { header: 'Flag', accessor: 'flag', render: (r) => <code>{r.flag}</code> },
  { header: 'What it does', accessor: 'about', wrap: true },
]

/** A program's page: its name and sentence, the program running, the line to run, its keys, its flags and its data. */
export default function CliPage({ name }) {
  const { text, program, code, keys, flags, data } = PROGRAMS[name]
  const setToc = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setToc?.(true)
    return () => setToc?.(false)
  }, [setToc])
  const listed = keys.filter((k) => k.about)
  return (
    <article className="flex w-full min-w-0 flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title={name} lede={text} />
      <TerminalWindow program={program} />
      <DocSection id="run" title="Run it">
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={code} /></div>
      </DocSection>
      <DocSection id="keys" title="Keys">
        <div className="overflow-x-auto"><Table variant="simple" width="column" columns={listed.some((k) => k.scope) ? [...KEY_COLUMNS, PLACE] : KEY_COLUMNS} rows={listed.map((k) => ({ id: k.label, ...k }))} /></div>
      </DocSection>
      <DocSection id="flags" title="Flags">
        <div className="overflow-x-auto"><Table variant="simple" width="column" columns={FLAG_COLUMNS} rows={flags.map((f) => ({ id: f.flag, ...f }))} /></div>
      </DocSection>
      <DocSection id="data" title="Data">
        <p className="kol-doc-body">{data}</p>
      </DocSection>
    </article>
  )
}
