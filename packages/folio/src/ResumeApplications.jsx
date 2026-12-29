import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button, MenuDropdown, EmptyState, Input, LabeledControl, LabeledControlSection, Badge, SectionText, Table, Checkbox } from '@kolkrabbi/kol-component'
import { PhoneRow } from '@kolkrabbi/kol-shell'
import { useNarrow } from './Shell.jsx'
import { KIT_PAGES, KIT_PAGE_IDS, ResumeFrame, TREATMENTS } from './resume/index.js'
import ResumeKit from './ResumeKit.jsx'
import ResumePdf from './ResumePdf.jsx'
import { client } from './client.js'
import { STATUS, applications, canWrite, createApplication, letterOf, onApplications, pdfName, starts, updateApplication } from './resumeData.js'

const LANGS = [{ value: 'en', label: 'English' }, { value: 'is', label: 'Icelandic' }]
const SHEETS = TREATMENTS.map((t) => ({ value: t.slug, label: t.label.replace(' · ', ', ') }))
const sheetOf = (a) => SHEETS.find((s) => s.value === a.treatment)?.label
const STATES = Object.entries(STATUS).map(([value, label]) => ({ value, label }))
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

function New({ onMade, onCancel }) {
  const from = starts()
  const [f, setF] = useState({ company: '', role: '', ad: '', due: '', language: 'en', treatment: 'kit-a4', from: from[0]?.value })
  const [error, setError] = useState(null)
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v?.target ? v.target.value : v }))
  const save = async (e) => {
    e.preventDefault()
    const { from: start, ...fields } = f
    try { onMade(await createApplication({ from: start, set: fields })) } catch (err) { setError(err.message) }
  }
  return (
    <form onSubmit={save} className="mb-10 grid max-w-3xl grid-cols-1 gap-4 border-y border-fg-08 py-6 sm:grid-cols-2">
      <LabeledControl label="Company"><Input size="xs" required aria-label="Company" value={f.company} onChange={set('company')} /></LabeledControl>
      <LabeledControl label="Role"><Input size="xs" required aria-label="Role" value={f.role} onChange={set('role')} /></LabeledControl>
      <LabeledControl label="Link to the ad"><Input size="xs" type="url" aria-label="Link to the ad" value={f.ad} onChange={set('ad')} /></LabeledControl>
      <LabeledControl label="Due"><Input size="xs" type="date" aria-label="Due" value={f.due} onChange={set('due')} /></LabeledControl>
      <LabeledControl label="Language"><MenuDropdown ariaLabel="Language" value={f.language} options={LANGS} onChange={set('language')} /></LabeledControl>
      <LabeledControl label="Sheet"><MenuDropdown ariaLabel="Sheet" value={f.treatment} options={SHEETS} onChange={set('treatment')} /></LabeledControl>
      <LabeledControl label="Start from"><MenuDropdown ariaLabel="Start from" value={f.from} options={from.map(({ value, label }) => ({ value, label }))} onChange={set('from')} /></LabeledControl>
      <div className="flex items-end gap-2">
        <Button type="submit" size="xs">Create</Button>
        <Button type="button" size="xs" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
      {error && <p role="alert" className="kol-sans-body-03 text-emphasis sm:col-span-2">{error}</p>}
    </form>
  )
}

function List({ all, open }) {
  const [adding, setAdding] = useState(false)
  const narrow = useNarrow()
  return (
    <main className="max-w-5xl px-8 py-8 md:py-12 mobile:px-(--kol-phone-margin) mobile:pt-2 mobile:pb-0">
      {narrow ? <p className="kol-ui-body m-0 pb-4 text-oq-64">One file per job. Open one to see the kit that goes out.</p>
        : <SectionText variant="page" eyebrow="Resume" headline="Applications" body="One file per job. Open one to see the kit that goes out." />}
      {canWrite() && !adding && <div className="mb-8"><Button size="xs" onClick={() => setAdding(true)}>New application</Button></div>}
      {adding && <New onMade={open} onCancel={() => setAdding(false)} />}
      {all.length === 0 ? <EmptyState title="No applications yet" /> : narrow ? all.map((a) => (
        <PhoneRow key={a.key} title={a.company} sub={[a.role, sheetOf(a), a.due].filter(Boolean).join(', ')} end={STATUS[a.status]} onClick={() => open(a.key)} />
      )) : (
        <Table width="column" variant="simple" rows={all} onOpen={(a) => open(a.key)} columns={[
          { header: 'Company', accessor: 'company', sortable: true, render: (a) => <a href={`?open=${encodeURIComponent(a.key)}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); open(a.key) }} className="underline-offset-2 hover:underline">{a.company}</a> },
          { header: 'Role', accessor: 'role', sortable: true, wrap: true },
          { header: 'Layout', accessor: 'treatment', sortable: true, render: sheetOf },
          { header: 'Status', accessor: 'status', sortable: true, render: (a) => <Badge size="sm" variant="secondary">{STATUS[a.status]}</Badge> },
          { header: 'Due', accessor: 'due', sortable: true },
          { header: 'Sent', accessor: 'sent', sortable: true },
        ]} />
      )}
    </main>
  )
}

function One({ a, back }) {
  const navigate = useNavigate()
  const [made, setMade] = useState(null)
  const [error, setError] = useState(null)
  const write = canWrite()
  const kit = TREATMENTS.find((t) => t.slug === a.treatment).kind === 'kit'
  const run = async (what) => { setError(null); try { await what() } catch (e) { setError(e.message) } }
  const set = (fields) => { setMade(null); run(() => updateApplication(a, fields)) }
  const toggle = (id) => set({ parts: KIT_PAGE_IDS.filter((p) => (p === id) !== a.parts.includes(p)) })
  const sent = () => run(async () => {
    await client().sent?.({ key: a.key, name: made.name, blob: made.blob })
    await updateApplication(a, { status: 'sent', sent: today(), pdf: made.name })
    setMade(null)
  })
  return (
    <ResumeFrame title={a.company}
      controls={(
        <>
          <LabeledControlSection variant="editor" label="Application">
            <Button size="xs" variant="outline" onClick={back}>Applications</Button>
            {write ? (
              <>
                <LabeledControl label="Language"><MenuDropdown ariaLabel="Language" value={a.language} options={LANGS} onChange={(language) => set({ language })} /></LabeledControl>
                <LabeledControl label="Sheet"><MenuDropdown ariaLabel="Sheet" value={a.treatment} options={SHEETS} onChange={(treatment) => set({ treatment })} /></LabeledControl>
                <LabeledControl label="Status"><MenuDropdown ariaLabel="Status" value={a.status} options={STATES} onChange={(status) => set({ status })} /></LabeledControl>
                <LabeledControl label="Due"><Input size="xs" type="date" aria-label="Due" value={String(a.due ?? '')} onChange={(e) => set({ due: e.target.value })} /></LabeledControl>
                <Button size="xs" variant="outline" onClick={() => navigate(`/edit/${a.key}`)}>Edit letter</Button>
              </>
            ) : <Badge size="sm" variant="secondary">{STATUS[a.status]}</Badge>}
            {a.ad && <a href={a.ad} target="_blank" rel="noreferrer" className="kol-sans-body-03 text-body underline underline-offset-2">The ad</a>}
          </LabeledControlSection>
          {write && kit && (
            <LabeledControlSection variant="editor" label="Pages in PDF">
              {KIT_PAGES.map((p) => <Checkbox key={p.id} checked={a.parts.includes(p.id)} onChange={() => toggle(p.id)} label={p.label} />)}
            </LabeledControlSection>
          )}
        </>
      )}
      actions={(
        <>
          <ResumePdf key={a.source} sheet={`/sheet/a/${encodeURIComponent(a.key)}`} name={pdfName(a)} onMade={setMade} />
          {write && made && <Button size="xs" variant="outline" onClick={sent}>Mark sent</Button>}
          {error && <p role="alert" className="basis-full kol-sans-body-03 text-emphasis">{error}</p>}
        </>
      )}>
      <ResumeKit treatment={a.treatment} lang={a.language} parts={a.parts} role={a.role} company={a.company} letters={letterOf(a)} />
    </ResumeFrame>
  )
}

/** ResumeApplications: Resume's Applications: the list, a new one, and one open as the kit that goes out (`?open=<key>`). */
export default function ResumeApplications() {
  const [params, setParams] = useSearchParams()
  const [, hear] = useState(0)
  useEffect(() => onApplications(() => hear((n) => n + 1)), [])
  const all = applications()
  const a = all.find((x) => x.key === params.get('open'))
  return a ? <One key={a.key} a={a} back={() => setParams({})} /> : <List all={all} open={(key) => setParams({ open: key })} />
}
