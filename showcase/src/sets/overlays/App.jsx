import { PageHeader } from '@kolkrabbi/kol-component'
import { ThemeToggle } from '@kolkrabbi/kol-framework'
import { PageShell } from '@kolkrabbi/kol-shell'
import Overlays from './Overlays.jsx'

export default function App() {
  return (
    <PageShell className="gap-10 [--kol-page-header-mb:0]">
      <PageHeader title="OVERLAYS" actions={<ThemeToggle fill="none" label={false} size="sm" />} />
      <div className="mt-8"><Overlays /></div>
    </PageShell>
  )
}
