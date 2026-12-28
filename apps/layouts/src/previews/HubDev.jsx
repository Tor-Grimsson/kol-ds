import { HubDev } from '@kolkrabbi/kol-shell'

export const stage = 'full'

export default function HubDevPreview() {
  return (
    <HubDev
      storageKey="kol-dev-tab:preview"
      tabs={[
        { value: 'bench', label: 'BENCH', content: <p className="kol-mono-12 text-meta">The bench content.</p> },
      ]}
    />
  )
}
