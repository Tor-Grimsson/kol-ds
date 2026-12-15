import { SectionText, TabsRow } from '@kolkrabbi/kol-component'

const PageHeader = ({ title, meta = null, tabs = null, tab, onTabChange, action = null }) => (
  <header className="mb-6">
    <div className="flex items-center gap-3">
      <SectionText headline={title} headlineAs="h1" headlineSize="heading-05" />
      {meta}
    </div>
    {(tabs || action) && (
      <div className="mt-4 flex items-center justify-between gap-2 border-b border-fg-12">
        {tabs ? <TabsRow tabs={tabs} value={tab} onChange={onTabChange} /> : <span />}
        {action}
      </div>
    )}
  </header>
)

export default PageHeader
