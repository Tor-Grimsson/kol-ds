import { DashboardGrid, GridCard, DashChartCard } from '@kolkrabbi/kol-dashboards'
import { SectionText, Table } from '@kolkrabbi/kol-component'
import OpeningAutopsy from './OpeningAutopsy.jsx'
import Suggestions from './Suggestions.jsx'
import EngineSample from './EngineSample.jsx'

export const KIND = {
  weakness: { icon: 'alert-triangle', label: 'WEAKNESS' },
  strength: { icon: 'check', label: 'STRENGTH' },
  note: { icon: 'info', label: 'NOTE' }
}

const EVIDENCE_COLUMNS = [
  {
    header: 'MEASURE',
    accessor: 'k',
    className: 'kol-table-cell-text',
    render: (r) => <span className="text-fg-64">{r.k}</span>
  },
  {
    header: 'VALUE',
    accessor: 'v',
    className: 'kol-table-cell-text',
    render: (r) => <span>{r.v}</span>
  }
]

export const INSIGHT_PARTS = [
  ['ins-autopsy', 'Opening autopsy'],
  ['ins-works', 'What I already do that works'],
  ['ins-engine', 'Engine sample'],
]

export const InsightsBody = ({ result }) => (
  <>
    <p className="kol-mono-12 text-fg-64 mb-8 max-w-[var(--kol-content-measure)]">
      Every line below compares me to myself — this opening against my other openings, this
      rating band against my other bands, this colour against the other. There is no outside
      benchmark in here, because an invented one would make every number a guess. Openings are
      counted as classified at the end of the opening phase, so transpositions land in the
      bucket they arrived at, not the one they were aimed at.
    </p>

    <DashboardGrid layout="4-col">
      {result.findings.map((f) => (
        <GridCard key={f.id} id={`ins-${f.id}`} span="2x1">
          <DashChartCard
            icon={KIND[f.kind].icon}
            title={f.title}
            subtitle={f.line}
            footer={KIND[f.kind].label}
          >
            <Table columns={EVIDENCE_COLUMNS} rows={f.evidence.map(([k, v]) => ({ k, v }))} />
          </DashChartCard>
        </GridCard>
      ))}
    </DashboardGrid>

    <div id="ins-autopsy">
      <SectionText
        className="mt-16 mb-6"
        headline="Opening autopsy"
        headlineAs="h2"
        headlineSize="heading-04"
        body="The two pillars walked move by move. Unlike the cards above, this follows the actual move order rather than the opening's final label — which is the only way to see WHERE a line turns, as opposed to how it ended up classified."
        bodyClass="kol-mono-12 text-fg-64"
        gap="gap-2"
      />
      <OpeningAutopsy />
    </div>

    <div id="ins-works">
      <SectionText
        className="mt-16 mb-6"
        headline="What I already do that works"
        headlineAs="h2"
        headlineSize="heading-04"
        gap="gap-2"
      />
      <Suggestions />
    </div>

    <div id="ins-engine">
      <SectionText
        className="mt-16 mb-6"
        headline="Engine sample"
        headlineAs="h2"
        headlineSize="heading-04"
        gap="gap-2"
      />
      <EngineSample />
    </div>
  </>
)
