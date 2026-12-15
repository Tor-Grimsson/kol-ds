import { CatalogFile } from '@kolkrabbi/kol-shell'

export default function CatalogFilePreview() {
  return (
    <div className="flex h-[640px] flex-col overflow-hidden">
      <CatalogFile back={{ label: 'Back' }} title="Ring, three circles → Ring, bold" subtitle="Morph — Simple › Signal ring"
        sections={[
          { title: 'Description', text: 'A shipped Morph file. Open loads it in its chrome; Duplicate makes it yours.' },
          { title: 'Specifications', lines: ['Steps: 2', 'From: Ring, three circles', 'To: Ring, bold'] },
          { title: 'Steps', lines: ['Ring, three circles', 'Ring, bold'], numbered: true },
          { title: 'Tags', lines: ['simple, signal ring'] },
        ]}
        actions={[{ label: 'Open', primary: true }, { label: 'Duplicate' }]}
        preview={<div className="aspect-square w-full" />} />
    </div>
  )
}
