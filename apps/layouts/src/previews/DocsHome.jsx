import { DocsCopyPage, DocsHome } from '@kolkrabbi/kol-shell'

export const frame = 740

const items = [{ href: '#home', title: 'Home', line: 'Every file you make, in one library.', icon: 'home' }, { href: '#labs', title: 'Labs', line: 'One generator or effect.', icon: 'sparkles' }]

export default function DocsHomePreview() {
  return (
    <div className="flex flex-col gap-4">
      <DocsHome title="app" line="How the app works and how to use it." onSearch={() => {}} sections={[{ id: 'screens', label: 'Screens', items }]} />
      <DocsCopyPage markdown="# app" />
    </div>
  )
}
